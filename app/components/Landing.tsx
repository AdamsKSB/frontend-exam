"use client";
import Image from "next/image";
import Dog from "@/public/landing/doggypng.png";
import Google from "@/public/Google.png";
import Apple from "@/public/Apple.png";
import Venue1 from "@/public/landing/paws.png";
import Venue2 from "@/public/landing/animal-industry.png";
import Venue3 from "@/public/landing/websitelogo3.png";
import Venue4 from "@/public/landing/animalhouse-removebg-preview.png";
import { Nanum_Pen_Script, Poppins } from "next/font/google";

const nanumPen = Nanum_Pen_Script({ subsets: ["latin"], weight: "400" });
const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const venues = [
  { src: Venue1, alt: "PAWS" },
  { src: Venue2, alt: "Bureau of Animal Industry" },
  { src: Venue3, alt: "Pawssion Project" },
  { src: Venue4, alt: "Animal House" },
];

export default function Landing() {
  return (
    <section className="relative min-h-screen w-full overflow-hidden bg-gradient-to-br from-[#f8a260] via-[#ff775f] to-[#ff4f4f]">
      <div className="relative z-10 mx-auto flex min-h-[78vh] max-w-7xl items-center px-6 py-8 lg:px-12">
        <div className="grid w-full grid-cols-1 items-center gap-8 lg:grid-cols-2">
          <div className="text-center text-white lg:text-left">
            <p className={`${nanumPen.className} text-3xl md:text-[40px]`}>
              Don&apos;t make your dog lonely
            </p>

            <h1
              className={`${poppins.className} mt-4 text-4xl font-semibold leading-tight md:text-6xl`}
            >
              Get your dog a <br /> partner in life
            </h1>

            <p className="mt-6 max-w-md text-base leading-7 md:text-lg">
              Tindog assists dog owners whose pets are lonely. Tindog also
              collaborated with veterinarians and a dog adoption project. Be a
              part of this change
            </p>

            <p
              className={`${nanumPen.className} mt-10 text-3xl md:text-[40px]`}
            >
              Download the app now
            </p>

            <div className="mt-4 flex justify-center gap-3 lg:justify-start">
              <Image src={Google} alt="Google Play" className="h-11 w-auto" />
              <Image src={Apple} alt="App Store" className="h-11 w-auto" />
            </div>
          </div>

          <div className="hidden justify-center lg:flex">
            <Image
              src={Dog}
              alt="Dog"
              priority
              className="max-h-[620px] w-auto"
            />
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-1/2 z-0 h-[260px] w-[140%] -translate-x-1/2 rounded-t-[50%] bg-white" />

      <div className="relative z-10 mx-auto flex max-w-6xl flex-col items-center px-6 pb-12">
        <button
          onClick={() =>
            document
              .getElementById("testimonials")
              ?.scrollIntoView({ behavior: "smooth" })
          }
          className="flex flex-col items-center group cursor-pointer"
        >
          <p
            className={`${nanumPen.className} text-3xl text-black group-hover:opacity-70 transition-opacity`}
          >
            Find out more
          </p>
          <span className="mt-1 text-3xl leading-none text-black group-hover:opacity-70 transition-opacity animate-bounce">
            ⌄
          </span>
        </button>

        <div className="mt-8 grid w-full grid-cols-2 items-center justify-items-center gap-8 md:grid-cols-4">
          {venues.map((venue) => (
            <Image
              key={venue.alt}
              src={venue.src}
              alt={venue.alt}
              className="max-h-20 w-auto max-w-[180px] grayscale opacity-70"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
