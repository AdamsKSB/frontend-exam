"use client";

import Image from "next/image";
import Logo from "@/public/Logo/paw.svg";
import Google from "@/public/Google.png";
import Apple from "@/public/Apple.png";
import DogFooter from "@/public/doggyFooter.png";
import { Nanum_Pen_Script, Poppins } from "next/font/google";
import PathFooter from "@/public/pathfooter.svg";

const nanumPen = Nanum_Pen_Script({ subsets: ["latin"], weight: "400" });
const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export default function Footer() {
  return (
    <footer className={`${poppins.className} w-full bg-white relative`}>
      {/* CTA TOP */}
      <section className="relative overflow-hidden bg-white">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-10 px-8 pt-20 pb-10 lg:flex-row lg:px-16">
          <div className="z-10 text-center lg:text-left">
            <p className={`${nanumPen.className} text-3xl text-[#ff5f50]`}>
              Don&apos;t make your dog lonely
            </p>

            <h2 className="mt-2 text-4xl font-bold leading-tight text-black md:text-5xl">
              Get your dog a <br /> partner in life
            </h2>

            <button className="mt-8 rounded-full bg-[#ff5f50] px-9 py-3 text-sm font-semibold text-white">
              Get the app
            </button>
          </div>

          <div className="hidden flex-1 items-end justify-center lg:flex">
            <Image
              src={DogFooter}
              alt="Dog"
              priority
              className="h-[500px] w-auto object-contain"
            />
          </div>
        </div>
      </section>

      {/* FOOTER CONTENT */}
      <section className="relative lg:-mt-50  px-8 pb-12 pt-40 text-white lg:px-16 bg-[url('/pathfooter.svg')] bg-no-repeat bg-cover">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="mb-6 flex items-center gap-3">
              <Image
                src={Logo}
                alt="Tindog"
                width={38}
                height={38}
                className="brightness-0 invert"
              />
              <h3 className="text-3xl font-bold">Tindog</h3>
            </div>

            <p className="max-w-xs text-sm leading-7">
              Tindog assists dog owners whose pets are lonely. Tindog also
              collaborated with veterinarians and a dog adoption project. Be a
              part of this change
            </p>

            <div className="mt-8 flex gap-5 text-sm">
              <span>●</span>
              <span>●</span>
              <span>●</span>
              <span>●</span>
            </div>
          </div>

          <div>
            <h4 className="mb-5 font-semibold">Quick Links</h4>
            <div className="flex flex-col gap-4 text-sm">
              <a href="#">Guides</a>
              <a href="#">Terms and Conditions</a>
              <a href="#">Privacy Policy</a>
            </div>
          </div>

          <div>
            <h4 className="mb-5 font-semibold">Contact Us</h4>
            <div className="flex flex-col gap-4 text-sm leading-6">
              <p>
                Local Sales:
                <br />
                (632) 5324.8888
              </p>
              <p>
                Local Sales:
                <br />
                (632) 5324.8888
              </p>
              <p>
                Local Sales:
                <br />
                (632) 5324.8888
              </p>
            </div>
          </div>

          <div>
            <h4 className={`${nanumPen.className} mb-5 text-3xl`}>
              Download the app now
            </h4>

            <div className="flex flex-wrap gap-3">
              <Image src={Google} alt="Google Play" className="h-11 w-auto" />
              <Image src={Apple} alt="App Store" className="h-11 w-auto" />
            </div>
          </div>
        </div>
        <div className="mx-auto mt-16 max-w-7xl text-sm">
          Tindog © 2026 All Rights Reserved.
        </div>
      </section>
    </footer>
  );
}
