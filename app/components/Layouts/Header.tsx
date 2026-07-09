"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import Logo from "@/public/Logo/paw.svg";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const sections = [
    { name: "Features", href: "#features" },
    { name: "Testimonials", href: "#testimonials" },
    { name: "Guides", href: "#guide" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      const testimonials = document.getElementById("testimonials");
      if (testimonials) {
        const rect = testimonials.getBoundingClientRect();
        setScrolled(rect.top <= 96); // 96px = header height
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="flex items-center justify-center w-full h-full px-4 transition-all duration-300">
      <header
        className={`flex items-center justify-between w-full h-full transition-all duration-300 ${
          scrolled
            ? "bg-white shadow-lg rounded-full px-6 mx-2 my-2 h-14"
            : "bg-transparent px-10 text-white"
        }`}
      >
        <Image
          src={Logo}
          alt="Logo"
          className="w-10 h-auto"
          style={{
            filter: scrolled
              ? "invert(40%) sepia(80%) saturate(500%) hue-rotate(330deg)"
              : "brightness(0) invert(1)",
          }}
        />

        <nav className="flex items-center justify-center gap-x-6 lg:gap-x-8">
          {sections.map((section) => (
            <a
              key={section.name}
              href="#"
              onClick={(e) => e.preventDefault()}
              className={`text-sm lg:text-base font-medium hover:opacity-70 transition-opacity ${
                scrolled ? "text-[#FF6254]" : "text-white"
              }`}
            >
              {section.name}
            </a>
          ))}
          <button
            className={`hidden sm:flex px-5 py-2 rounded-full font-semibold text-sm lg:text-base transition-colors ${
              scrolled
                ? "bg-[#FF6254] text-white hover:bg-[#e5554d]"
                : "bg-white text-[#FF6254] hover:bg-gray-100"
            }`}
          >
            Get the app
          </button>
        </nav>
      </header>
    </div>
  );
}
