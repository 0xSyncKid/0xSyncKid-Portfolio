import React from "react";

interface FormattedTextProps {
  text: string;
  className?: string;
  boldClassName?: string;
}

/**
 * Parses markdown `**bold**` or HTML `<b>...</b>` / `<strong>...</strong>`
 * into highlighted semibold text.
 */
export const FormattedText: React.FC<FormattedTextProps> = ({
  text,
  className,
  boldClassName = "font-semibold text-[var(--color-text-1,#18181b)] dark:text-white",
}) => {
  if (!text) return null;

  // Split by **markdown** or <b>/<strong> tags
  const tokens = text.split(/(\*\*.*?\*\*|<b>.*?<\/b>|<strong>.*?<\/strong>)/g);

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
