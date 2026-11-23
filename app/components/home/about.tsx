import React from "react";
import { AboutBento } from "./about-bento";
import { DATA } from "@/app/data";
import { FormattedText } from "../ui/formatted-text";

interface AboutProps {
  paragraphs?: string[];
}

export const About: React.FC<AboutProps> = ({
  paragraphs = DATA.about.paragraphs,
}) => {
  return (
    <div className="content-container border-l border-r border-black/20 !py-6">
      <div className="flex flex-col gap-4">
        {paragraphs.map((paragraph, index) => (
          <p
            key={index}
            className="text-gray-700 dark:text-gray-300 leading-relaxed"
          >
            <FormattedText text={paragraph} />
          </p>
        ))}
      </div>

      <div className="mt-8">
        <AboutBento />
      </div>
    </div>
  );
};
