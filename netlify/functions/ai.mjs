// 公開サイトの変換ページから、AIの変換案・名前の提案・差分の確認を使えるようにする窓口。
// 指示文はここで組み立て、ページからは作業の種類と入力の値だけを受け取る（任意の文の中継にしないため）。
// 費用の上限は2重にする。ここで1日の回数を数え、Claude Consoleのワークスペースの月の上限で止める。
import Anthropic from "@anthropic-ai/sdk";
import { getStore } from "@netlify/blobs";
import { AI_SCHEMAS, AI_STREAM_END, aiInputTooLarge, buildAiPrompt } from "../../web/src/ai-prompts.mjs";

const MODEL = process.env.AI_MODEL || "claude-opus-5-5";
const DAILY_LIMIT = Number(process.env.AI_DAILY_LIMIT || 200);
const IP_DAILY_LIMIT = Number(process.env.AI_IP_DAILY_LIMIT || 20);
// 作業ごとの考える量と出力の上限。公開の窓口なので、1回の費用に上限を置く
const TASKS = {
  convert: { effort: "medium", max_tokens: 8000, schema: AI_SCHEMAS.convert },
  names: { effort: "low", max_tokens: 4000, schema: AI_SCHEMAS.names },
  review: { effort: "medium", max_tokens: 8000, stream: true },
};

const json = (status, body) => new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" } });
const today = () => new Date().toISOString().slice(0, 10);

async function hashIp(ip) {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(`${today()}:${ip || "unknown"}`));
  return [...new Uint8Array(buf)].slice(0, 12).map((b) => b.toString(16).padStart(2, "0")).join("");
}

// 回数は日ごとのキーで数える。同時の呼び出しで数え漏れることはあるが、上限の目安としては足りる（確実な上限はConsoleの側）
async function usage(store, ip) {
  const day = today();
  const ipKey = `ip/${day}/${await hashIp(ip)}`;
  const [all, mine] = await Promise.all([store.get(`all/${day}`, { type: "json" }), store.get(ipKey, { type: "json" })]);
  return { day, ipKey, all: (all && all.n) || 0, mine: (mine && mine.n) || 0 };
}

const remaining = (u) => Math.max(0, Math.min(DAILY_LIMIT - u.all, IP_DAILY_LIMIT - u.mine));

// 別のサイトのページから呼ばせない。ブラウザの外からは偽れるが、他人のページへの埋め込みは止まる
function sameOrigin(req) {
  const origin = req.headers.get("origin");
  if (!origin) return false;
  const allowed = [process.env.URL, process.env.DEPLOY_PRIME_URL, process.env.DEPLOY_URL, new URL(req.url).origin].filter(Boolean);
  return allowed.some((a) => { try { return new URL(a).origin === origin; } catch { return false; } });
}

export default async (req, context) => {
  const available = !!process.env.ANTHROPIC_API_KEY && DAILY_LIMIT > 0;
  if (req.method === "GET") {
    if (!available) return json(200, { available: false });
    const store = getStore({ name: "ai-usage", consistency: "strong" });
    const u = await usage(store, context.ip);
    return json(200, { available: true, remaining: remaining(u) });
  }
  if (req.method !== "POST") return json(405, { code: "method" });
  if (!available) return json(503, { code: "unavailable" });
  if (!sameOrigin(req)) return json(403, { code: "origin" });

  let body;
  try { body = await req.json(); } catch { return json(400, { code: "bad_request" }); }
  const task = body && body.task;
  const spec = TASKS[task];
  if (spec && aiInputTooLarge(task, body.input)) return json(413, { code: "too_large" });
  const prompt = spec && buildAiPrompt(task, body.input);
  if (!prompt) return json(400, { code: "bad_request" });

  const store = getStore({ name: "ai-usage", consistency: "strong" });
  const u = await usage(store, context.ip);
  if (remaining(u) <= 0) return json(429, { code: "daily_limit" });
  await Promise.all([store.setJSON(`all/${u.day}`, { n: u.all + 1 }), store.setJSON(u.ipKey, { n: u.mine + 1 })]);

  const client = new Anthropic();
  // 安全の判定で断られたときに、別のモデルで続けてもらう
  const params = {
    model: MODEL,
    max_tokens: spec.max_tokens,
    betas: ["server-side-fallback-2026-07-01"],
    fallbacks: "default",
    output_config: spec.schema ? { effort: spec.effort, format: { type: "json_schema", schema: spec.schema } } : { effort: spec.effort },
    messages: [{ role: "user", content: prompt }],
  };

  if (spec.stream) {
    const stream = client.beta.messages.stream(params, { signal: req.signal });
    const encoder = new TextEncoder();
    const out = new ReadableStream({
      async start(controller) {
        let end = "done";
        try {
          for await (const event of stream) {
            if (event.type === "content_block_delta" && event.delta.type === "text_delta") controller.enqueue(encoder.encode(event.delta.text));
          }
          const final = await stream.finalMessage();
          if (final.stop_reason === "refusal" || final.stop_reason === "max_tokens") end = final.stop_reason;
        } catch (e) {
          end = "error";
          console.error("review failed", e && e.status, e && e.message);
        }
        if (!req.signal.aborted) controller.enqueue(encoder.encode(AI_STREAM_END + end));
        controller.close();
      },
      cancel() { stream.abort(); },
    });
    return new Response(out, { headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "no-store" } });
  }

  try {
    const msg = await client.beta.messages.create(params, { signal: req.signal });
    if (msg.stop_reason === "refusal") return json(422, { code: "refusal" });
    if (msg.stop_reason === "max_tokens") return json(502, { code: "truncated" });
    const text = msg.content.filter((b) => b.type === "text").map((b) => b.text).join("");
    return json(200, { result: JSON.parse(text) });
  } catch (e) {
    if (e instanceof Anthropic.RateLimitError) return json(429, { code: "rate_limited" });
    if (e instanceof SyntaxError) return json(502, { code: "bad_output" });
    console.error("ai failed", e && e.status, e && e.message);
    return json(502, { code: "upstream" });
  }
};

export const config = { path: "/api/ai" };
