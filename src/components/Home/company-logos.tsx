"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";

export default function CompanyLogos() {
  const logos = [
    { src: "https://api.builder.io/api/v1/image/assets/TEMP/852cff7f45700aa07a36eed6c5db49e4b7471ea2?width=334", alt: "Client Logo 1" },
    { src: "https://api.builder.io/api/v1/image/assets/TEMP/d030887356bc5010e266ef3d6d1c338c6082a29c?width=332", alt: "Client Logo 2" },
    { src: "https://api.builder.io/api/v1/image/assets/TEMP/22f3948188df1d31d1ca11f38b5db8df16ea8e8b?width=334", alt: "Client Logo 3" },
    { src: "https://api.builder.io/api/v1/image/assets/TEMP/da2d52ab9e304cab49270800b1d859c0bd3d172c?width=332", alt: "Client Logo 4" },
    { src: "https://api.builder.io/api/v1/image/assets/TEMP/22f92a3a2a86155efb7af75476820276271c75e4?width=334", alt: "Client Logo 5" },
    { src: "https://api.builder.io/api/v1/image/assets/TEMP/852cff7f45700aa07a36eed6c5db49e4b7471ea2?width=334", alt: "Client Logo 6" },
  ];

  return (
    <section className="w-full py-20 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-center text-[20px] font-medium leading-[130%] text-[#100E0E] font-instrument-sans mb-12 capitalize">
          A trusted partner for customer-led product companies
        </h2>
        
        <div className="relative flex overflow-hidden before:absolute before:left-0 before:top-0 before:z-10 before:h-full before:w-20 before:bg-gradient-to-r before:from-white before:to-transparent before:content-[''] after:absolute after:right-0 after:top-0 after:z-10 after:h-full after:w-20 after:bg-gradient-to-l after:from-white after:to-transparent after:content-['']">
          <motion.div
            transition={{
              duration: 20,
              ease: "linear",
              repeat: Infinity,
            }}
            initial={{ translateX: 0 }}
            animate={{ translateX: "-50%" }}
            className="flex flex-none gap-16 pr-16"
          >
            {[...new Array(2)].fill(0).map((_, index) => (
              <React.Fragment key={index}>
                {logos.map((logo, logoIndex) => (
                  <div
                    key={`${index}-${logoIndex}`}
                    className="relative h-16 w-40 flex-none opacity-60 grayscale hover:opacity-100 hover:grayscale-0 transition-all duration-300"
                  >
                    <Image
                      src={logo.src}
                      alt={logo.alt}
                      fill
                      className="object-contain"
                    />
                  </div>
                ))}
              </React.Fragment>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
