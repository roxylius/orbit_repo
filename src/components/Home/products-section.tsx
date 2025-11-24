"use client";
import React from "react";
import Image from "next/image";
const ProductsSection: React.FC = () => {
  const products = [
    {
      title: "Right Fit Matcher",
      description:
        "Uncover colleges that align with your academic strengths, career goals, and personal preferences—no more guesswork.",
      preview: "matcher",
    },
    {
      title: "AI College Counselor - Solvi",
      description:
        "Build a polished, professional resume designed to impress admissions officers and showcase your achievements.",
      preview: "counselor",
    },
    {
      title: "Scholarship Matcher",
      description:
        "Instantly find scholarships tailored to your background and qualifications, making education more affordable.",
      preview: "scholarship",
    },
    {
      title: "AI Essay Editor",
      description:
        "Transform drafts into compelling personal statements with AI-powered editing that highlights your unique voice.",
      preview: "essay",
    },
  ];

  const renderPreview = (type: string) => {
    switch (type) {
      case "matcher":
        return (
          <div className="flex flex-col gap-4 w-full">
            <div className="flex items-center gap-3 rounded-2xl bg-white/80 px-4 py-2 shadow-sm">
              <div className="w-[2.5rem] h-[2.5rem] rounded-full bg-[#F0ECFE] flex items-center justify-center text-[#A15BFF] font-semibold">
                AI
              </div>
              <div className="flex flex-col gap-1">
                <div className="w-[10rem] h-[0.75rem] rounded-full bg-gradient-to-r from-[#6459E7] to-[#F44DE1]" />
                <div className="w-[8rem] h-[0.5rem] rounded-full bg-gray-200" />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {["Stanford Graduate Bu...", "University Of Pennsyl..."]?.map((label) => (
                <div
                  key={label}
                  className="rounded-2xl border border-gray-200 bg-white/90 px-4 py-3"
                >
                  <div className="w-[2rem] h-[2rem] rounded-full bg-gray-100 mb-2" />
                  <div className="h-[0.75rem] w-[8rem] rounded-full bg-gray-200 mb-1" />
                  <div className="h-[0.5rem] w-[6rem] rounded-full bg-gray-100" />
                </div>
              ))}
            </div>
          </div>
        );
      case "scholarship":
        return (
          <div className="flex flex-col gap-4 w-full">
            <button className="flex items-center justify-center gap-2 bg-gradient-to-r from-[#5546FF] to-[#F44DE1] px-5 py-2 rounded-full text-white text-sm font-medium shadow-lg">
              ⚡ Instantly find scholarships with Orbit AI
            </button>
            <div className="grid grid-cols-2 gap-3">
              {[1, 2].map((item) => (
                <div key={item} className="rounded-2xl bg-white/90 p-4 border border-gray-200">
                  <div className="h-3 w-28 rounded-full bg-gray-200 mb-2" />
                  <div className="space-y-2">
                    <div className="h-2 w-full rounded-full bg-gray-100" />
                    <div className="h-2 w-3/4 rounded-full bg-gray-100" />
                    <div className="h-2 w-1/2 rounded-full bg-gray-100" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      case "essay":
        return (
          <div className="flex flex-col gap-3 w-full">
            <div className="rounded-2xl bg-white/70 p-4 border border-gray-200">
              <div className="flex gap-2 mb-3">
                <div className="w-[4rem] h-[0.5rem] rounded-full bg-blue-200" />
                <div className="w-[2rem] h-[0.5rem] rounded-full bg-blue-200" />
              </div>
              <div className="w-[6rem] h-[0.5rem] rounded-full bg-gray-300" />
            </div>
            <div className="rounded-2xl bg-gradient-to-r from-[#6459E7] to-[#F44DE1] p-4 text-white">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-[2rem] h-[2rem] rounded-xl bg-white/20 flex items-center justify-center font-semibold">
                  O
                </div>
                <div className="w-[6rem] h-[0.5rem] rounded-full bg-white/50" />
              </div>
              <div className="flex gap-2">
                <div className="w-[5rem] h-[0.5rem] rounded-full bg-white/60" />
                <div className="w-[4rem] h-[0.5rem] rounded-full bg-white/40" />
              </div>
            </div>
            <div className="rounded-2xl bg-white/70 p-4 border border-gray-200">
              <div className="flex items-center gap-2">
                <div className="w-[1.5rem] h-[1.5rem] rounded bg-blue-100" />
                <div className="w-[7rem] h-[0.5rem] rounded-full bg-gray-200" />
              </div>
            </div>
          </div>
        );
      case "counselor":
      default:
        return (
          <div className="rounded-3xl bg-white/80 p-4 border border-gray-200 w-full">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-[2.5rem] h-[2.5rem] rounded-full bg-white shadow flex items-center justify-center">
                <Image src="/images/logo-452ca2.png" alt="Orbit" width={28} height={28} />
              </div>
              <div>
                <p className="text-xs text-gray-500">Find my Orbit - Solvi</p>
                <p className="text-sm font-semibold">What can I help with?</p>
              </div>
            </div>
            <div className="rounded-2xl bg-gray-50 p-4">
              <div className="h-[0.75rem] w-3/4 rounded-full bg-gray-200 mb-2" />
              <div className="grid grid-cols-3 gap-2">
                {[...Array(6)].map((_, idx) => (
                  <div key={idx} className="h-[0.5rem] rounded-full bg-gray-100" />
                ))}
              </div>
            </div>
          </div>
        );
    }
  };

  return (
    <section id="products" className="w-full py-10 pt-24 sm:pt-32 lg:pt-40 relative overflow-visible" style={{background: 'linear-gradient(180deg, #1B1B1F 0%, #1B1B1F 20%, #2A2A35 40%, #3C3C3C 60%, #F3FBFF 100%)'}}>
      {/* Gradient Blur Decorative Element */}

      <div className="relative bottom-[160px] h-[387px] -mt-48 mb-12 overflow-x-hidden">
        <div
          className="absolute top-0 right-0 w-[120%] h-full"
          style={{
            background: 'linear-gradient(180deg,#1B1A1D 100%, #3C3C3C 100%)',
            filter: 'blur(2.5rem)'
          }}
        />
      </div>
      
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col gap-4 items-start w-full mb-16">
          <div className="flex gap-1.5 items-center py-1 pr-4 pl-3 h-9 bg-white border border-solid border-slate-200 rounded-[32px]">
            <Image 
              src="/images/sparkle.svg" 
              alt="Sparkle" 
              width={16}
              height={16}
              className="w-[1rem] h-[1rem]"
            />
            <div className="text-sm font-medium tracking-normal leading-4 text-gray-500 uppercase font-instrument-sans">
              our Products
            </div>
          </div>
          
          <div className="flex justify-between items-end w-full max-md:flex-col max-md:gap-6 max-md:items-start">
            <h2 className="text-5xl tracking-tighter leading-[57.6px] text-neutral-100 w-[640px] max-md:w-full max-md:text-4xl max-sm:text-3xl font-instrument-sans">
              <span className="font-medium">Discover the Smarter Way to Apply with </span>
              <span className="italic font-playfair bg-gradient-to-r from-[#6459E7] via-[#F44DE1] to-[#F16D6F] bg-clip-text text-transparent">AI-Powered Tools</span>
            </h2>
            
            <div className="flex flex-col gap-5 items-start w-[415px] max-md:w-full">
              <div className="text-lg leading-7 text-neutral-100 max-sm:text-base font-instrument-sans">
                Get everything you need to find your best-fit college, secure
                scholarships, and stand out in applications—all in one place.
              </div>
              <button className="flex gap-1 justify-center items-center px-6 py-3.5 bg-white rounded-2xl border border-solid shadow-sm border-slate-200 h-[52px] max-sm:w-full">
                <div className="text-lg font-medium leading-5 text-center text-gray-500 font-instrument-sans">
                  View more products
                </div>
              </button>
            </div>
          </div>
        </div>

        {/* Product Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-20 gap-8">
          {products.map((product, index) => (
            <div
              key={product.title}
              className={`bg-white rounded-[32px] p-8 shadow-lg hover:shadow-xl transition-shadow flex flex-col gap-6 h-full ${
                index === 0 ? 'md:col-span-11' : 
                index === 1 ? 'md:col-span-9' : 
                index === 2 ? 'md:col-span-9' : 
                'md:col-span-11'
              }`}
            >
              <div className="rounded-[28px] bg-gray-50/80 border border-gray-100 p-6 min-h-[220px] flex">
                {renderPreview(product.preview)}
              </div>
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">{product.title}</h3>
                <p className="text-gray-600">{product.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductsSection;
