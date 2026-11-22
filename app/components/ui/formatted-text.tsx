import React from "react";

interface FormattedTextProps {
  text: string;
  className?: string;
  boldClassName?: string;
  codeClassName?: string;
}

/**
 * Parses markdown `**bold**`, `code`, or HTML `<b>...</b>` / `<strong>...</strong>`
 * into highlighted semibold text.
 */
export const FormattedText: React.FC<FormattedTextProps> = ({
  text,
  className,
  boldClassName = "font-semibold text-[var(--color-text-1,#18181b)] dark:text-white",
  codeClassName = "font-mono text-[0.88em] bg-black/6 dark:bg-white/10 px-1.5 py-0.5 rounded text-neutral-900 dark:text-neutral-100",
}) => {
  if (!text) return null;

  // Split by **markdown**, `code`, or <b>/<strong> tags
  const tokens = text.split(
    /(\*\*.*?\*\*|`[^`]+`|<b>.*?<\/b>|<strong>.*?<\/strong>)/g
  );

  return (
    <span className={className}>
      {tokens.map((token, index) => {
        if (token.startsWith("**") && token.endsWith("**")) {
          return (
            <strong key={index} className={boldClassName}>
              {token.slice(2, -2)}
            </strong>
          );
        }
        if (token.startsWith("`") && token.endsWith("`")) {
          return (
            <code key={index} className={codeClassName}>
              {token.slice(1, -1)}
            </code>
          );
        }
        if (token.startsWith("<b>") && token.endsWith("</b>")) {
          return (
            <strong key={index} className={boldClassName}>
              {token.slice(3, -4)}
            </strong>
          );
        }
        if (token.startsWith("<strong>") && token.endsWith("</strong>")) {
          return (
            <strong key={index} className={boldClassName}>
              {token.slice(8, -9)}
            </strong>
          );
        }
        return <React.Fragment key={index}>{token}</React.Fragment>;
      })}
    </span>
  );
};
