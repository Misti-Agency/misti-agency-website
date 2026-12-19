import React from "react";

/**
 * XSS-safe structured Markdown renderer (no dangerouslySetInnerHTML).
 * Supports headings (##, ###), bullet lists (- / *), blockquotes (>), and paragraphs.
 */
export function MarkdownContent({ content }: { content: string }) {
  const blocks = content
    .replace(/\r\n?/g, "\n")
    .split(/\n\s*\n+/)
    .map((b) => b.trim())
    .filter(Boolean);

  if (blocks.length === 0) {
    return null;
  }

  return (
    <div className="space-y-5 text-base leading-8 text-[#4B5563]">
      {blocks.map((block, index) => {
        if (block.startsWith("### ")) {
          return (
            <h3
              key={index}
              className="pt-2 font-heading text-xl font-bold text-[#111111]"
            >
              {block.slice(4)}
            </h3>
          );
        }

        if (block.startsWith("## ")) {
          return (
            <h2
              key={index}
              className="pt-4 font-heading text-2xl font-bold text-[#111111]"
            >
              {block.slice(3)}
            </h2>
          );
        }

        if (block.startsWith("> ")) {
          return (
            <blockquote
              key={index}
              className="border-l-4 border-[#009DFF] bg-[#F5F7FA] px-5 py-3 text-sm italic text-[#111111]"
            >
              {block.slice(2)}
            </blockquote>
          );
        }

        const lines = block.split("\n");
        const isBulletList = lines.every(
          (line) => line.trim().startsWith("- ") || line.trim().startsWith("* ")
        );

        if (isBulletList) {
          return (
            <ul key={index} className="list-disc space-y-2 pl-6">
              {lines.map((line, i) => (
                <li key={i}>{line.trim().slice(2)}</li>
              ))}
            </ul>
          );
        }

        return <p key={index}>{block}</p>;
      })}
    </div>
  );
}
