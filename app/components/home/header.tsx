import Image from "next/image";
import { Button } from "../ui/button";

export const Header = () => {
  return (
    <div className="content-container border-l-black/20 border-r-black/20 border-b-0 border">
      <header className="w-full pt-44 sm:pt-64 md:pt-80 pb-10">
        <h1 className="text-4xl sm:text-5xl md:text-[56px] lg:text-5xl font-bold  text-[var(--secondary,#222222)] leading-[1.18] sm:leading-[1.40]">
          <span>
            Hello{" "}
            <span className="inline-block align-middle mx-1 -mt-1 sm:-mt-2">
              <Image
                src="/site-material/PNG/hero-head-1.png"
                alt="Bowl illustration"
                width={64}
                height={64}
                className="w-[1.15em] h-[1.15em] object-contain inline-block"
                priority
              />
            </span>{" "}
            I&apos;m Joynal, a
          </span>{" "}
          <br className="hidden sm:inline" />
          <span>
            Software Engineer{" "}
            <span className="inline-block align-middle mx-1 -mt-1 sm:-mt-2">
              <Image
                src="/site-material/PNG/hero-head-2.png"
                alt="Star illustration"
                width={64}
                height={64}
                className="w-[1.15em] h-[1.15em] object-contain inline-block"
                priority
              />
            </span>{" "}
          </span>{" "}

          <span className="text-[var(--claude-color,#DE7356)]">
            turning complexity into clarity.

            {/* RIMLESS GLASSES */}
            <Image
              src="/site-material/PNG/rimless-glasses-joynal-bin-tofajjal.png"
              alt="Rimless glasses"
              width={450}
              height={450}
              className="sm:hidden object-contain absolute w-[100px]"
              priority />
          </span>
        </h1>

        <p className="mt-5 sm:mt-6 text-base sm:text-lg text-[#555555] leading-relaxed max-w-2xl font-normal">
          From figuring out what&apos;s worth solving to obsessing over the tiniest
          details. Previously a Founding Software at a Real Estate
          startup.
        </p>

        <div className="mt-8 sm:mt-10 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Button href="#projects" cursorId="hero-work" cursorText="View" variant="primary">
              View my Work
            </Button>
            <Button href="#resume" cursorId="hero-resume" cursorText="Resume" variant="secondary">
              View Resume
            </Button>
          </div>

        </div>
      </header>
    </div>
  );
};
