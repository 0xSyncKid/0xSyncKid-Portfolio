import { Header } from "./components/home/header";
import Image from "next/image";

export default function Home() {
  return (
    <main>
      <div className="relative">
        <span className="absolute left-1/2 -translate-x-1/2 w-[900px] max-w-none shrink-0">
          <Image
            src="/site-material/PNG/header-green-board-joynal-bin-tofajjal.png"
            alt="Bowl illustration"
            width={900}
            height={333}
            className="w-full h-auto object-contain"
            priority
          />
        </span>

        {/* EARPHONES */}
        <Image
          src="/site-material/PNG/earphones-joynal-bin-tofajjal.png"
          alt="Bowl illustration"
          width={200}
          height={200}
          className="object-contain absolute top-25 -right-5 md:-top-20 md:right-70 md:w-[350px] hover:drop-shadow-[8px_8px_8px_rgba(0,0,0,0.5)]"
          priority
        />

        {/* FLAMES */}
        <Image
          src="/site-material/PNG/flame-joynal-bin-tofajjal.png"
          alt="Bowl illustration"
          width={70}
          height={70}
          className="object-contain absolute top-20 left-60 md:top-40 md:left-180 md:w-[120px] hover:drop-shadow-[8px_8px_8px_rgba(0,0,0,0.5)]"
          priority
        />

        {/* J: EMBROIDERY LOGO */}
        <Image
          src="/site-material/PNG/j-joynal-bin-tofajjal.png"
          alt="Bowl illustration"
          width={120}
          height={120}
          className="object-contain absolute rotate-10 top-15 left-0 md:top-20 md:left-90 md:w-[150px] hover:drop-shadow-[8px_8px_8px_rgba(0,0,0,0.5)]"
          priority
        />


        {/* RIMLESS GLASSES */}
        <Image
          src="/site-material/PNG/rimless-glasses-joynal-bin-tofajjal.png"
          alt="Bowl illustration"
          width={300}
          height={300}
          className="object-contain absolute -rotate-20 top-50 left-0 md:top-40 md:left-70 md:w-[450px] hover:drop-shadow-[8px_8px_8px_rgba(0,0,0,0.5)]"
          priority
        />
      </div>

      <Header />
    </main>
  );
}
