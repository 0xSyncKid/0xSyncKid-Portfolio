import { Suspense } from "react";
import type { Metadata } from "next";
import { About } from "./components/home/about";
import { Contact } from "./components/home/contact";
import { Footer } from "./components/layout/footer";
import { Header } from "./components/home/header";
import { LogoMarquee } from "./components/home/logo-marquee";
import { Projects } from "./components/home/projects";
import { Skills } from "./components/home/skills";
import { GithubContributions } from "./components/home/github-contributions";
import { Social } from "./components/home/social";
import Image from "next/image";
import { SectionHeader } from "./components/ui/section-header";
import { getPortfolioData } from "@/app/data";

export async function generateMetadata(): Promise<Metadata> {
  const data = await getPortfolioData();
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || data.personal.url;

  return {
    title: `${data.personal.name} — ${data.personal.title}`,
    description: `${data.personal.title} ${data.personal.punchline} Crafting high-performance web applications, delightful user experiences, and scalable backend architecture.`,
    openGraph: {
      title: `${data.personal.name} — ${data.personal.title}`,
      description: `${data.personal.title} ${data.personal.punchline}`,
      url: siteUrl,
    },
    twitter: {
      title: `${data.personal.name} — ${data.personal.title}`,
      description: `${data.personal.title} ${data.personal.punchline}`,
    },
  };
}

export default async function Home() {
  const data = await getPortfolioData();

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${data.personal.url}/#person`,
        name: data.personal.name,
        givenName: data.personal.shortName,
        url: data.personal.url,
        image: `${data.personal.url}${data.personal.avatar}`,
        jobTitle: data.personal.title,
        description: `${data.personal.title} ${data.personal.punchline}`,
        email: data.personal.email,
        sameAs: data.social.map((s) => s.href).filter(Boolean),
        address: {
          "@type": "PostalAddress",
          addressLocality: "Dhaka",
          addressCountry: "BD",
        },
      },
      {
        "@type": "ItemList",
        "@id": `${data.personal.url}/#projects`,
        name: "Featured Projects & Selected Work",
        itemListElement: data.projects.items.map((project, index) => ({
          "@type": "ListItem",
          position: index + 1,
          item: {
            "@type": "CreativeWork",
            name: project.name,
            description: project.description,
            url: project.liveUrl || data.personal.url,
            keywords: project.tags.join(", "),
          },
        })),
      },
    ],
  };

  return (
    <main
      className="relative px-4"
      data-source={data._meta?.source || "local"}
      data-source-url={data._meta?.url || "local:app/data/portfolio.ts"}
    >
      {/* Data Source Verification Tag */}
      <meta
        name="portfolio-data-source"
        content={`${data._meta?.source || "local"} (${data._meta?.url || "local:app/data/portfolio.ts"})`}
      />
      {/* Schema.org Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {/* HERO STICKER BOARD */}
      <div className="absolute inset-x-0 top-0 pointer-events-none overflow-x-clip z-10">
        <div className="relative mx-auto w-full max-w-[900px] aspect-[2592/960]">
          {/* GREEN BOARD */}
          <Image
            src="/site-material/PNG/header-green-board-joynal-bin-tofajjal.png"
            alt="Green cutting board"
            fill
            className="object-contain select-none pointer-events-none inline-block animate-float-idle will-change-transform"
            priority
          />

          {/* EARPHONES */}
          <Image
            src="/site-material/PNG/earphones-joynal-bin-tofajjal.png"
            alt="Earphones"
            width={350}
            height={350}
            className="max-sm:hidden object-contain absolute -top-8 right-1 w-[150px] sm:-top-14 sm:right-4 sm:w-[240px] md:-top-20 md:right-[10px] md:w-[350px] hover:drop-shadow-[8px_8px_8px_rgba(0,0,0,0.5)] transition-all pointer-events-auto"
            priority
          />

          {/* FLAMES */}
          <Image
            src="/site-material/PNG/flame-joynal-bin-tofajjal.png"
            alt="Flame sticker"
            width={120}
            height={120}
            className="max-sm:hidden object-contain absolute top-14 left-1/2 -translate-x-1/2 w-[50px] sm:top-28 sm:w-[80px] md:top-40 md:w-[120px] hover:drop-shadow-[8px_8px_8px_rgba(0,0,0,0.5)] transition-all pointer-events-auto"
            priority
          />

          {/* J: EMBROIDERY LOGO */}
          <Image
            src="/site-material/PNG/j-joynal-bin-tofajjal.png"
            alt="J embroidery logo"
            width={150}
            height={150}
            className="max-sm:hidden object-contain absolute rotate-10 top-4 left-3 w-[65px] sm:top-12 sm:left-8 sm:w-[100px] md:top-20 md:left-[40px] md:w-[150px] hover:drop-shadow-[8px_8px_8px_rgba(0,0,0,0.5)] transition-all pointer-events-auto"
            priority
          />

          {/* RIMLESS GLASSES */}
          <Image
            src="/site-material/PNG/rimless-glasses-joynal-bin-tofajjal.png"
            alt="Rimless glasses"
            width={450}
            height={450}
            className="max-sm:hidden object-contain absolute -rotate-20 top-16 -left-2 w-[200px] sm:top-28 sm:left-1 sm:w-[320px] md:top-40 md:-left-10 md:w-[450px] hover:drop-shadow-[8px_8px_8px_rgba(0,0,0,0.5)] transition-all pointer-events-auto"
            priority
          />
        </div>
      </div>

      {/* BASIC INTRO */}
      <Header data={data} />

      {/* ABOUT */}
      <div className="border-t border-b border-black/20 ">
        <section id="about" className="content-container border-l border-r border-black/20">
          <SectionHeader
            eyebrow="OBLIGATORY INTRODUCTION"
            titlePrefix="A Bit About"
            icon="/site-material/PNG/About-me.png"
            iconAlt="About me"
            titleSuffix="Me"
          />
        </section>
      </div>

      <About paragraphs={data.about.paragraphs} />

      {/* WORKED WITH */}
      <div className="border-black/20" id="experience">
        <LogoMarquee companies={data.companies} />
      </div>

      {/* PROJECTS */}
      <div className="border-t border-b border-black/20">
        <section
          id="projects"
          className="content-container border-l border-r border-black/20"
        >
          <div className="flex items-center justify-between">
            <SectionHeader
              eyebrow="SELECTED WORK"
              titlePrefix="Selected"
              icon="/site-material/PNG/selected-project.png"
              iconAlt="Featured project"
              titleSuffix="Projects"
            />
            <span className="font-mono text-[13px] sm:text-[14px] font-semibold text-[var(--claude-color,#f4430c)] select-none">
              {data.projects.label}
            </span>
          </div>
        </section>
      </div>

      <Projects items={data.projects.items} />

      {/* TOOLKIT */}
      <div className="border-t border-b border-black/20">
        <section
          id="skills"
          className="content-container border-l border-r border-black/20"
        >
          <SectionHeader
            eyebrow="STACK & STRENGTHS"
            titlePrefix="My"
            icon="/site-material/PNG/How-i-work-1.png"
            iconAlt="My Toolkit"
            titleSuffix="Toolkit"
          />
        </section>
      </div>

      <Skills toolkit={data.toolkit} />

      {/* GITHUB ACTIVITY & SKYLINE */}
      <div className="border-t border-b border-black/20">
        <section
          id="activity"
          className="content-container border-l border-r border-black/20"
        >
          <div className="flex items-center justify-between">
            <SectionHeader
              eyebrow="CONSISTENCY & ACTIVITY"
              titlePrefix="Code"
              icon="/site-material/PNG/grass-1.png"
              iconAlt="GitHub Skyline Activity"
              titleSuffix="Activity"
            />
          </div>
        </section>
      </div>

      <Suspense
        fallback={
          <div className="content-container border-l border-r border-black/20 py-8">
            <div className="h-[280px] w-full animate-pulse rounded-[22px] bg-black/5 dark:bg-white/5" />
          </div>
        }
      >
        <GithubContributions />
      </Suspense>



      {/* CONTACT ME */}
      <div className="border-t border-b border-black/20 ">
        <section id="contact" className="content-container border-l border-r border-black/20">
          <SectionHeader
            eyebrow="MIGHT AS WELL SAY HI"
            titlePrefix="Let's Build"
            icon="/site-material/PNG/work-together.png"
            iconAlt="contact me"
            titleSuffix="Together"
          />
        </section>
      </div>

      <Contact />

      {/* FIND ME ON SOCIAL */}
      <div className="border-t border-black/20 border-b">
        <section id="social" className="content-container border-l border-r border-black/20">
          <SectionHeader
            eyebrow="ELSEWHERE ON THE INTERNET"
            titlePrefix="Find Me"
            icon="/site-material/PNG/Globe.png"
            iconAlt="contact me"
            titleSuffix="Online"
          />
        </section>
      </div>

      <Social items={data.social} />

      {/* FOOTER */}
      <Footer />
    </main>
  );
}
