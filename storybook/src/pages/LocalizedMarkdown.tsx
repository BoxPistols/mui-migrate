// 入口とAboutのページの本文。ツールバーの言語に合わせて、日本語か英語のMarkdownを描く
import * as React from "react";
import { CodeOrSourceMdx, HeadersMdx, Markdown } from "@storybook/addon-docs/blocks";
import { Link } from "../docs/Link";
import { useRefGlobals, type Locale } from "../globals";
import "../docs/ref-page.css";

const OPTIONS = { overrides: { code: CodeOrSourceMdx, a: Link, ...HeadersMdx } };

export function LocalizedMarkdown({ text }: { text: (locale: Locale) => string }) {
  const { locale, scheme } = useRefGlobals();
  React.useEffect(() => {
    document.documentElement.dataset.refScheme = scheme;
  }, [scheme]);
  return (
    <div className="mui-ref" lang={locale}>
      <Markdown options={OPTIONS}>{text(locale)}</Markdown>
    </div>
  );
}
