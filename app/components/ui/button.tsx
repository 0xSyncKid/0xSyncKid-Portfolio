import React from "react";
import Link from "next/link";

export type ButtonVariant = "primary" | "secondary";

export interface ButtonBaseProps {
  variant?: ButtonVariant;
  cursorKind?: string;
  cursorId?: string;
  cursorText?: string;
  className?: string;
  style?: React.CSSProperties;
  children: React.ReactNode;
}

export type ButtonAsButton = ButtonBaseProps &
  Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, keyof ButtonBaseProps> & {
    href?: undefined;
  };

export type ButtonAsLink = ButtonBaseProps &
  Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, keyof ButtonBaseProps> & {
    href: string;
  };

export type ButtonProps = ButtonAsButton | ButtonAsLink;

export const Button = React.forwardRef<
  HTMLButtonElement | HTMLAnchorElement,
  ButtonProps
>(function Button(
  {
    variant = "primary",
    cursorKind = "cta",
    cursorId,
    cursorText,
    className = "",
    style,
    children,
    ...props
  },
  ref
) {
  const baseClasses =
    "inline-flex items-center justify-center gap-[10px] px-[22px] py-[11px] rounded-full text-[14px] font-semibold no-underline transition-all duration-200 select-none hover:opacity-90 active:scale-[0.98]";

  const variantClasses: Record<ButtonVariant, string> = {
    primary:
      "hm-hero-cta hm-hero-cta-primary bg-[var(--color-text-1,var(--secondary,#222222))] text-[var(--color-bg,#ffffff)] shadow-sm hover:bg-[var(--claude-color,#f4430c)]",
    secondary:
      "hm-hero-cta hm-hero-cta-secondary bg-[#E5E5E5] text-[var(--secondary,#222222)] hover:bg-[var(--claude-color,#f4430c)] hover:text-[#f8f7f3]",
  };

  const combinedClassName = `${baseClasses} ${variantClasses[variant]} ${className}`.trim();

  const dataAttributes = {
    "data-cursor-kind": cursorKind,
    ...(cursorId ? { "data-cursor-id": cursorId } : {}),
    ...(cursorText ? { "data-cursor-text": cursorText } : {}),
  };

  if ("href" in props && typeof props.href === "string") {
    const { href, ...anchorProps } = props as ButtonAsLink;
    return (
      <Link
        href={href}
        ref={ref as React.Ref<HTMLAnchorElement>}
        className={combinedClassName}
        style={style}
        {...dataAttributes}
        {...anchorProps}
      >
        {children}
      </Link>
    );
  }

  return (
    <button
      type="button"
      ref={ref as React.Ref<HTMLButtonElement>}
      className={combinedClassName}
      style={style}
      {...dataAttributes}
      {...(props as ButtonAsButton)}
    >
      {children}
    </button>
  );
});
