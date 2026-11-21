
import Image from "next/image";

const LOGOS = [
  {
    name: "Believers Vision",
    src: "/site-material/PNG/Believers-Vision-Logo-joynal-bin-tofajjal.png",
    alt: "Believers Vision Logo",
    width: 1024,
    height: 222,
  },
  {
    name: "Pagifye",
    src: "/site-material/PNG/pagifye-joynal-bin-tofajjal.png",
    alt: "Pagifye Logo",
    width: 256,
    height: 68,
  },
  {
    name: "Reestify",
    src: "/site-material/PNG/reestify-logo-joynal-bin-tofajjal.png",
    alt: "Reestify Logo",
    width: 344,
    height: 104,
  },
  {
    name: "SCO",
    src: "/site-material/PNG/sco-joynal-bin-tofajjal.png",
    alt: "SCO Logo",
    width: 260,
    height: 93,
  },
  {
    name: "Siftr",
    src: "/site-material/PNG/siftr-joynal-bin-tofajjal.png",
    alt: "Siftr Logo",
    width: 2048,
    height: 936,
  },
];

// Duplicate 4x to ensure smooth seamless infinite loop on any screen resolution up to ultra-wide
const MARQUEE_ITEMS = [...LOGOS, ...LOGOS, ...LOGOS, ...LOGOS];

export const LogoMarquee = () => {
  return (
    <div className="content-container border-t border-l border-r border-black/20 overflow-hidden bg-transparent select-none relative group">
      {/* Soft gradient edge fade masks */}
      <div className="absolute inset-y-0 left-0 w-12 sm:w-24 bg-gradient-to-r from-[var(--primary,#f8f7f3)] to-transparent z-10 pointer-events-none" />
      <div className="absolute inset-y-0 right-0 w-12 sm:w-24 bg-gradient-to-l from-[var(--primary,#f8f7f3)] to-transparent z-10 pointer-events-none" />

      {/* Infinite Horizontal Sliding Track */}
      <div className="animate-marquee flex items-center gap-12 sm:gap-16 md:gap-20 py-6 motion-reduce:animate-none">
        {MARQUEE_ITEMS.map((logo, index) => (
          <div
            key={index}
            className="flex items-center justify-center shrink-0"
            data-cursor-text={logo.name}
          >
            <Image
              src={logo.src}
              alt={logo.alt}
              width={logo.width}
              height={logo.height}
              className="h-6 sm:h-8 grayscale md:h-9 w-auto max-w-[130px] sm:max-w-[160px] md:max-w-[190px] object-contain opacity-50 hover:opacity-100 transition-opacity duration-300 hover:grayscale-0"
              priority={index < 5}
            />
          </div>
        ))}
      </div>
    </div>
  );
};
