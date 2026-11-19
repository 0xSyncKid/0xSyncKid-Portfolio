import React from "react";
import Image from "next/image";

export interface SectionHeaderIconProps {
  src: string;
  alt?: string;
  className?: string;
  size?: number;
}

export const SectionHeaderIcon: React.FC<SectionHeaderIconProps> = ({
  src,
  alt = "",
  className = "",
  size = 48,
}) => {
  // Normalize `/images/...` to `/site-material/PNG/...` if needed
  const normalizedSrc = src.startsWith("/images/")
    ? src.replace("/images/", "/site-material/PNG/")
    : src;

  return (
    <span
      className="inline-flex items-center justify-center select-none"
      aria-hidden="true"
    >
      <span className="inline-block animate-float-idle will-change-transform">
        <Image
          src={normalizedSrc}
          alt={alt}
          width={size}
          height={size}
          className={`w-[1.2em] h-[1.2em] -mx-[1.5px] object-contain inline-block align-middle ${className}`.trim()}
        />
      </span>
    </span>
  );
};

export interface SectionHeaderProps {
  eyebrow?: string;
  titlePrefix?: string;
  icon?: string | React.ReactNode;
  iconAlt?: string;
  titleSuffix?: string;
  children?: React.ReactNode;
  className?: string;
  id?: string;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  eyebrow,
  titlePrefix,
  icon,
  iconAlt = "",
  titleSuffix,
  children,
  className = "",
  id,
}) => {
  return (
    <div
      id={id}
      className={`transition-all duration-500 py-6 select-none ${className}`.trim()}
    >
      {/* Eyebrow / Category Label */}
      {eyebrow && (
        <div className="text-[12px] font-bold tracking-[0.08em] text-[var(--color-text-3,#737373)] mb-1.5 uppercase">
          <span>{eyebrow}</span>
        </div>
      )}

      {/* Main Heading */}
      <h2 className="text-[clamp(28px,4vw,40px)] font-[650] tracking-[-0.02em] leading-[1.15] text-[var(--color-text-1,var(--secondary,#222222))] m-0  flex flex-wrap items-center gap-2">
        {children ? (
          children
        ) : (
          <>
            {titlePrefix && <span>{titlePrefix}</span>}

            {icon && (
              typeof icon === "string" ? (
                <SectionHeaderIcon src={icon} alt={iconAlt} />
              ) : (
                <span
                  className="inline-flex items-center justify-center select-none"
                  aria-hidden="true"
                >
                  <span className="inline-block animate-float-idle will-change-transform">
                    {icon}
                  </span>
                </span>
              )
            )}

            {titleSuffix && <span>{titleSuffix}</span>}
          </>
        )}
      </h2>
    </div>
  );
};
