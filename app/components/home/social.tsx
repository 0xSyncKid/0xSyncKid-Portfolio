import React from "react";
import { ResumeIcon } from "../icons/resume";
import { GithubLogoIcon } from "../icons/github";
import { LinkedinIcon } from "../icons/linkedin";
import { XTwitterIcon } from "../icons/x";
import { MailIcon } from "../icons/mail";

export interface SocialLinkItem {
    id: string;
    name: string;
    handle: string;
    href: string;
    icon: React.ReactNode;
    cursorText?: string;
    isExternal?: boolean;
}

export interface SocialProps {
    items?: SocialLinkItem[];
    className?: string;
}

export const DEFAULT_SOCIAL_ITEMS: SocialLinkItem[] = [
    {
        id: "resume",
        name: "Resume",
        handle: "View Resume",
        href: "#resume",
        icon: <ResumeIcon className="w-5 h-5" />,
        cursorText: "Resume",
        isExternal: false,
    },
    {
        id: "github",
        name: "GitHub",
        handle: "github.com/ibntofajjal",
        href: "https://github.com/ibntofajjal",
        icon: <GithubLogoIcon className="w-5 h-5" />,
        cursorText: "GitHub",
        isExternal: true,
    },
    {
        id: "linkedin",
        name: "LinkedIn",
        handle: "in/ibntofajjal",
        href: "https://linkedin.com/in/ibntofajjal",
        icon: <LinkedinIcon className="w-5 h-5" />,
        cursorText: "LinkedIn",
        isExternal: true,
    },
    {
        id: "x",
        name: "X / Twitter",
        handle: "@ibntofajjal",
        href: "https://x.com/ibntofajjal",
        icon: <XTwitterIcon className="w-5 h-5" />,
        cursorText: "X",
        isExternal: true,
    },
    {
        id: "email",
        name: "Email",
        handle: "joynal.tsx@gmail.com",
        href: "mailto:joynal.tsx@gmail.com",
        icon: <MailIcon className="w-5 h-5" />,
        cursorText: "Email",
        isExternal: false,
    },
];

export const Social: React.FC<SocialProps> = ({
    items = DEFAULT_SOCIAL_ITEMS,
    className = "",
}) => {
    return (
        <div
            className={`content-container relative divide-y divide-black/8 pb-0 ${className}`.trim()}
        >
            {/* Fading Left Border */}
            <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-0 w-px !border-t-0 bg-gradient-to-b from-black/20 from-65% to-transparent"
            />
            {/* Fading Right Border */}
            <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 right-0 w-px !border-t-0 bg-gradient-to-b from-black/20 from-65% to-transparent"
            />

            {items.map((item) => (
                <a
                    key={item.id}
                    href={item.href}
                    target={item.isExternal ? "_blank" : undefined}
                    rel={item.isExternal ? "noopener noreferrer" : undefined}
                    data-cursor-text={item.cursorText || item.name}
                    className="group flex items-center justify-between gap-4 h-[58px] first:!border-t-0"
                >
                    <div className="flex items-center gap-3">
                        <span className="text-[var(--secondary,#222222)] shrink-0 transition-transform duration-200 group-hover:scale-110">
                            {item.icon}
                        </span>
                        <span className="text-[15px] sm:text-[16px] font-medium text-[var(--color-text-1,var(--secondary,#222222))]">
                            {item.name}
                        </span>
                    </div>

                    <span className="text-[14px] sm:text-[16px] font-medium text-[var(--color-text-3,#737373)] transition-colors duration-250 group-hover:text-[var(--claude-color,#f4430c)] text-right break-all">
                        {item.handle}
                    </span>
                </a>
            ))}
        </div>
    );
};

// Also export as lowercase for flexibility if imported as `social`
export const social = Social;
