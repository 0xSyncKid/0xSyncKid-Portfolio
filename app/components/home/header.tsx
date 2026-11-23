import Image from "next/image";
import { Button } from "../ui/button";
import { DATA, type PortfolioData } from "@/app/data";
import { FormattedText } from "../ui/formatted-text";

interface HeaderProps {
  data?: PortfolioData;
}

export const Header: React.FC<HeaderProps> = ({ data = DATA }) => {
  return (
    <div className="content-container border-l-black/20 border-r-black/20 border-b-0 border">
      <header className="w-full pt-44 sm:pt-64 md:pt-80 pb-10">
        <h1 className="text-4xl sm:text-5xl md:text-[56px] lg:text-5xl font-bold  text-[var(--secondary,#222222)] leading-[1.18] sm:leading-[1.40]">
          <span>
            {data.hero.greeting}{" "}
            <span className="inline-block align-middle mx-1 -mt-1 sm:-mt-2">
              <Image
                src="/site-material/PNG/hero-head-1.png"
                alt="Bowl illustration"
                width={64}
                height={64}
                className="w-[1.15em] h-[1.15em] object-contain inline-block animate-float-idle will-change-transform"
                priority
              />
            </span>{" "}
            I&apos;m {data.personal.shortName}, a
          </span>{" "}
          <br className="hidden sm:inline" />
          <span>
            {data.hero.role}{" "}
            <span className="inline-block align-middle mx-1 -mt-1 sm:-mt-2">
              <Image
                src="/site-material/PNG/hero-head-2.png"
                alt="Star illustration"
                width={64}
                height={64}
                className="w-[1.15em] h-[1.15em] object-contain inline-block animate-float-idle will-change-transform"
                priority
              />
            </span>{" "}
          </span>{" "}
          <span className="text-[var(--claude-color,#f4430c)]">
            {data.hero.punchline}
          </span>
        </h1>

        <p className="mt-5 sm:mt-6 text-base sm:text-lg text-[#555555] dark:text-[#a1a1aa] leading-relaxed max-w-2xl font-normal">
          <FormattedText text={data.hero.description} />
        </p>

        <div className="mt-8 sm:mt-10 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Button
              href={data.hero.cta.work.href}
              cursorId="hero-work"
              cursorText="View"
              variant="primary"
            >
              {data.hero.cta.work.label}
            </Button>
            <Button
              href={data.hero.cta.resume.href}
              cursorId="hero-resume"
              cursorText="Resume"
              variant="secondary"
              target="_blank"
              rel="noopener noreferrer"
            >
              {data.hero.cta.resume.label}
            </Button>
          </div>
        </div>
      </header>
    </div>
  );
};
