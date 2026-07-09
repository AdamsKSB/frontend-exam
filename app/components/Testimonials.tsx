import Image from "next/image";
import { Nanum_Pen_Script, Poppins } from "next/font/google";
import UserImg from "@/public/user.png";
import DogImg from "@/public/husky.png";

const nanumPen = Nanum_Pen_Script({
  subsets: ["latin"],
  weight: "400",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const testimonials = [1, 2, 3];

export default function Testimonials() {
  return (
    <section id="testimonials" className="bg-[#f7f7f7] px-6 py-20 text-black">
      <div className="mx-auto max-w-7xl text-center">
        <p className={`${nanumPen.className} text-2xl text-[#ff5f50]`}>
          Superb testimonials
        </p>

        <h2 className={`${poppins.className}  mb-16 text-3xl font-semibold`}>
          See what they say about us
        </h2>

        <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
          {testimonials.map((item) => (
            <div
              key={item}
              className="relative rounded-3xl border border-black bg-white px-10 pb-12 pt-20 shadow-[0_6px_0_#f28b56]"
            >
              <div className="absolute -top-10 left-1/2 flex -translate-x-1/2">
                <Image
                  src={UserImg}
                  alt="Jane Doe"
                  className="h-20 w-20 rounded-full border-4 border-white object-cover"
                />
                <Image
                  src={DogImg}
                  alt="Husky"
                  className="-ml-5 h-20 w-20 rounded-full border-4 border-white object-cover"
                />
              </div>

              <p className={`${nanumPen.className} text-2xl text-gray-500`}>
                Jane Doe
              </p>

              <h3 className={`${nanumPen.className} mt-2 text-4xl`}>
                Pet: Husky
              </h3>

              <div className="my-6 text-3xl text-yellow-400">★★★★★</div>

              <div className="flex items-start gap-5">
                <span className="text-7xl leading-none text-purple-400">“</span>

                <p className={`${poppins.className} text-base leading-8`}>
                  I really like Tindog for my pet Huskier. Tindog really gave me
                  an accurate and safe results. Will recommend this one!
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-14 flex justify-center gap-3">
          <span className="h-4 w-4 rounded-full bg-[#ff5f50]" />
          <span className="h-4 w-4 rounded-full bg-gray-400" />
          <span className="h-4 w-4 rounded-full bg-gray-400" />
        </div>
      </div>
    </section>
  );
}
