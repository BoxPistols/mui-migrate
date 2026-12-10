// 公式ドキュメントの1ページを描く。本文はMarkdownの文字列のままMarkdownブロックに渡し、
// デモの印の位置にはそのデモのストーリーのCanvasを置く。言語はツールバーの「言語 / Language」で切り替わる
import * as React from "react";
import { Canvas, CodeOrSourceMdx, HeadersMdx, Markdown } from "@storybook/addon-docs/blocks";
import { Link } from "./Link";
import { useRefGlobals, type Locale } from "../globals";
import { MESSAGES } from "../messages";
import type { CalloutKind, PageContent, Reason, Segment } from "./types";
import "./ref-page.css";

type MarkdownOptions = NonNullable<React.ComponentProps<typeof Markdown>["options"]>;
type StoryModule = Record<string, unknown>;

function useMarkdownOptions(headings: [string, string][]): MarkdownOptions {
  return React.useMemo(() => {
    const ids = new Map(headings);
    return {
      slugify: (text: string, fallback: (input: string) => string) => ids.get(text.trim()) ?? fallback(text),
      overrides: { code: CodeOrSourceMdx, a: Link, ...HeadersMdx },
    };
  }, [headings]);
}

function Callout({ kind, locale, children }: { kind: CalloutKind; locale: Locale; children: React.ReactNode }) {
  return (
    <aside className={`mui-ref-callout mui-ref-callout--${kind}`} aria-label={MESSAGES[locale].callout[kind]}>
      <p className="mui-ref-callout__label">{MESSAGES[locale].callout[kind]}</p>
      {children}
    </aside>
  );
}

function ExcludedDemo({ name, reason, locale }: { name: string; reason: Reason | null; locale: Locale }) {
  const m = MESSAGES[locale];
  const text = reason ? reason[locale] : "";
  return (
    <div className="mui-ref-excluded" role="note">
      <p>
        {m.demoExcluded}: <code>{name}</code>
      </p>
      {text ? (
        <p>
          {m.demoReason}: {text}
        </p>
      ) : null}
    </div>
  );
}

function Segments({ segments, stories, options, locale }: { segments: Segment[]; stories?: StoryModule; options: MarkdownOptions; locale: Locale }) {
  return (
    <>
      {segments.map((segment, i) => {
        if (segment.t === "md") {
          return (
            <Markdown key={i} options={options}>
              {segment.text}
            </Markdown>
          );
        }
        if (segment.t === "callout") {
          return (
            <Callout key={i} kind={segment.kind} locale={locale}>
              <Segments segments={segment.children} stories={stories} options={options} locale={locale} />
            </Callout>
          );
        }
        const story = segment.story && stories ? stories[segment.story] : undefined;
        if (!story) return <ExcludedDemo key={i} name={segment.key.split("/").pop() ?? segment.key} reason={segment.reason} locale={locale} />;
        return <Canvas key={i} of={story} sourceState={segment.codeOpen ? "shown" : "hidden"} />;
      })}
    </>
  );
}

export function RefPage({ content, stories }: { content: PageContent; stories?: StoryModule }) {
  const { locale, scheme } = useRefGlobals();
  const localized = content[locale];
  const options = useMarkdownOptions(localized.headings);
  const m = MESSAGES[locale];

  // Docsの地の部分（Storybookが描く枠）の配色を、ツールバーの配色に合わせる（ref-page.cssが読む）
  React.useEffect(() => {
    document.documentElement.dataset.refScheme = scheme;
  }, [scheme]);

  return (
    <div className="mui-ref" lang={locale}>
      <p className="mui-ref-bar sb-unstyled">
        <span>{locale === "ja" ? m.showingJa : m.showingEn}</span>
        <span>
          {m.officialPage}:{" "}
          <a href={content.url} target="_blank" rel="noopener noreferrer">
            {content.url}
          </a>
          {" ・ "}
          {m.version}: Material UI v{content.version}
        </span>
      </p>
      <Segments segments={localized.segments} stories={stories} options={options} locale={locale} />
    </div>
  );
}
