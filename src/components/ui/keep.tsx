import type { ReactNode } from "react";

const HYPHENATED = /(\S*[\p{L}\p{N}]-[\p{L}\p{N}]\S*)/u;

/** Keeps words such as “2-bedroom” on one line: browsers break them after the hyphen. Anything but plain text passes through. */
export function keep(text: ReactNode): ReactNode {
  if (typeof text !== "string" || !text.includes("-")) return text;
  return text.split(HYPHENATED).map((part, i) =>
    i % 2 ? (
      <span key={i} className="whitespace-nowrap">
        {part}
      </span>
    ) : (
      part
    ),
  );
}
