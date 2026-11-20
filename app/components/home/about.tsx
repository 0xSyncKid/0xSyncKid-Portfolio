import React from "react";
import { AboutBento } from "./about-bento";

const profileData = {
    about: [
        <>
            I&apos;m <strong>Joynal Bin Tofajjal</strong>, a <strong>software engineer</strong> who enjoys building things with code. I work across <strong>frontend, backend, and cloud infrastructure</strong>, turning ideas into software that people can actually use.
        </>,
        <>
            Over the past <strong>4+ years</strong>, I&apos;ve worked on different projects, explored new technologies, and learned that good software isn&apos;t just about making things work — it&apos;s also about <strong>how they&apos;re built</strong>. I enjoy solving problems, experimenting with ideas, and <strong>paying attention to the little details</strong>.
        </>,
        <>
            Outside of work, I like working on <strong>personal projects</strong>, exploring different approaches to engineering, and <strong>learning something new</strong> along the way.
        </>
    ]
};

export const About = () => {
    return (
        <div className="content-container border-l border-r border-black/20 !py-6">
            <div className="flex flex-col gap-4">
                {profileData.about.map((paragraph, index) => (
                    <p key={index} className="text-gray-700 dark:text-gray-300 leading-relaxed">
                        {paragraph}
                    </p>
                ))}
            </div>

            <div className="mt-8">
                <AboutBento />
            </div>
        </div>
    );
};
