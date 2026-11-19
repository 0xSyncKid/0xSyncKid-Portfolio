import React from "react";
import { SectionHeader } from "../ui/section-header";

const profileData = {
    about: `I'm Joynal, a software engineer who enjoys building things with code. I work across frontend, backend, and cloud infrastructure, turning ideas into software that people can actually use.

    Over the past 4+ years, I've worked on different projects, explored new technologies, and learned that good software isn't just about making things work — it's also about how they're built.I enjoy solving problems, experimenting with ideas, and paying attention to the little details.

    Outside of work, I like working on personal projects, exploring different approaches to engineering, and learning something new along the way.`
}

export const About = () => {
    return (
        <div className="content-container border-l border-r border-black/20 !py-6">

            <div className="flex flex-col gap-4">
                {profileData.about.split('\n\n').map((paragraph, index) => (
                    <p key={index} className="text-gray-700 leading-relaxed">{paragraph}</p>
                ))}
            </div>
        </div>

    );
};