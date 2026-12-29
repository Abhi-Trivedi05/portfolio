import { readableTables, wantsTable } from "../chatFormat";
import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeHighlight from "rehype-highlight";
import { useRef } from "react";
import { CopyButton } from "./CopyButton";
import "highlight.js/styles/github-dark.css";

function CodeBlock({ children }) {
  const ref = useRef(null);
  return <div className="codebox">
    <CopyButton getText={() => ref.current.innerText} label="Copy code"/>
    <pre ref={ref}>{children}</pre>
  </div>;
}

const components = {
  pre: CodeBlock,
  table: ({ children }) => <div className="overflow-x-auto"><table>{children}</table></div>,
  img: () => null,
  a: ({ href, children }) => /^https?:\/\//.test(href || "")
    ? <a href={href} target="_blank" rel="noopener noreferrer">{children}</a> : children
};
export default function ChatMarkdown({ text, question }) {
  return <div className="chat-prose">
    <Markdown remarkPlugins={wantsTable(question) ? [remarkGfm] : [remarkGfm, readableTables]} rehypePlugins={[rehypeHighlight]} components={components} skipHtml>
      {text.replace(/\\[ \t]*(?=\r?\n)/g, "").replace(/^\\([-*]) /gm, "$1 ")}
    </Markdown>
  </div>;
}
