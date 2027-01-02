// process.exitは、パイプへの書き込みが終わる前にプロセスを止めることがある（大きい出力が途中で切れる）。書き終えてから終わる
export function finish(code, text, stream = process.stdout) {
  return new Promise(() => stream.write(`${text}\n`, () => process.exit(code)));
}
