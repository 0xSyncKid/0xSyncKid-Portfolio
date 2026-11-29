import React from "react";
import { DATA, type SocialItem } from "@/app/data";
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
    items?: (SocialLinkItem | SocialItem)[];
    className?: string;
}

const SOCIAL_ICON_MAP: Record<string, React.ReactNode> = {
    resume: <ResumeIcon className="w-5 h-5" />,
    github: <GithubLogoIcon className="w-5 h-5" />,
    linkedin: <LinkedinIcon className="w-5 h-5" />,
    x: <XTwitterIcon className="w-5 h-5" />,
    email: <MailIcon className="w-5 h-5" />,
};

export const DEFAULT_SOCIAL_ITEMS: SocialLinkItem[] = DATA.social.map((item) => ({
    ...item,
    icon: SOCIAL_ICON_MAP[item.id] || <MailIcon className="w-5 h-5" />,
}));

export const Social: React.FC<SocialProps> = ({
    items,
    className = "",
}) => {
    const rawItems = items || DEFAULT_SOCIAL_ITEMS;
    const resolvedItems: SocialLinkItem[] = rawItems.map((item) => ({
        ...item,
        icon:
            "icon" in item && item.icon
                ? (item.icon as React.ReactNode)
                : SOCIAL_ICON_MAP[item.id] || <MailIcon className="w-5 h-5" />,
    }));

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

            {resolvedItems.map((item) => (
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
