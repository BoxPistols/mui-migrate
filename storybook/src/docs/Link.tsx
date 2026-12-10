// 本文のリンク。外のサイトへのリンクは新しいタブで開く（Docsはiframeの中にあり、そのまま開くとiframeの中に読み込もうとするため）。
// このStorybookの中のリンク（?path=…）とページの中のリンク（#…）は、StorybookのAnchorMdxに任せる
import * as React from "react";
import { AnchorMdx } from "@storybook/addon-docs/blocks";

export function Link({ href, children, ...rest }: React.AnchorHTMLAttributes<HTMLAnchorElement>) {
  if (!href || /^https?:\/\//.test(href)) {
    return (
      <a {...rest} href={href} target="_blank" rel="noopener noreferrer">
        {children}
      </a>
    );
  }
  return (
    <AnchorMdx href={href} target={rest.target ?? "_self"}>
      {children}
    </AnchorMdx>
  );
}
