"use client";

import React from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { MessageCircleHeart, Zap } from "lucide-react";

export default function TestimonialSection() {
  return (
    <section className="w-full py-20 px-4 lg:px-20 bg-white">
      <div className="max-w-[1280px] mx-auto flex flex-col items-center gap-14">
        {/* Header */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end w-full gap-8 lg:gap-0">
          <div className="flex flex-col items-start gap-3 max-w-[672px]">
            {/* Badge */}
            <div className="flex h-9 px-4 items-center gap-1.5 rounded-[32px] border border-[#E3EAF1] bg-white">
              <MessageCircleHeart className="w-[18px] h-[18px] text-[#EB6DF7]" />
              <div className="text-[#636977] font-space-grotesk text-sm font-medium leading-[120%] tracking-[0.14px] uppercase">
                TESTIMONIALS
              </div>
            </div>

            {/* Heading */}
            <h2 className="text-[#05011C] font-instrument-sans text-[40px] sm:text-[48px] font-medium leading-[120%] tracking-[-0.96px]">
              Real Success Stories With{" "}
              <span className="italic font-playfair text-transparent bg-gradient-to-r from-[#6459E7] via-[#F44DE1] to-[#F16D6F] bg-clip-text">
                Orbit AI
              </span>
            </h2>
          </div>

          {/* Description */}
          <div className="w-full lg:w-[413px] text-[#636977] font-instrument-sans text-lg font-normal leading-[160%]">
            From finding the right school to securing scholarships, Orbit helps
            students, parents, and counselors achieve more—smarter and faster.
          </div>
        </div>

        {/* Cards Container */}
        <div className="flex flex-col items-start gap-4 w-full">
          {/* First Row */}
          <div className="flex flex-col lg:flex-row items-center gap-6 w-full">
            {/* 91% Stats Card */}
            <div className="flex h-auto lg:h-[390px] p-8 flex-col justify-between items-start flex-1 rounded-[32px] bg-gradient-to-b from-[#F2FBFF] to-[#FEF7F1] w-full gap-8">
              <div className="flex flex-col items-start gap-3 w-full">
                <div className="text-[#05011C] font-instrument-sans font-medium leading-[100%] tracking-[-0.8px]">
                  <span className="text-[68px]">91</span>
                  <span className="text-[40px]">%</span>
                </div>
                <p className="text-[#636977] font-instrument-sans text-lg font-normal leading-[160%] max-w-[469px]">
                  of students say Orbit AI made their college application
                  journey simpler, less stressful, and more successful.
                </p>
              </div>

              {/* CTA Button */}
              <div className="relative">
                <Button
                  size="lg"
                  className="h-[52px] px-6 gap-2 rounded-2xl border-[1.5px] border-white/12 bg-gradient-to-b from-white/16 to-white/0 bg-[#632EE5] shadow-[0_9px_12px_0_rgba(14,18,27,0.02)] hover:scale-105 relative overflow-visible"
                >
                  <Zap className="w-5 h-5 fill-white text-white" />
                  <span className="text-white text-center font-instrument-sans text-lg font-medium leading-[100%] tracking-[-0.36px]">
                    Start Your Journey with Orbit AI
                  </span>
                </Button>
                {/* Glow effect */}
                <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 w-[257px] h-[46px] rounded-full bg-white opacity-80 blur-[36px] pointer-events-none" />
              </div>
            </div>

            {/* Image Testimonial Card */}
            <div className="flex w-full lg:w-[632px] h-auto lg:h-[390px] py-8 px-5 flex-col justify-end items-start gap-20 rounded-[32px] bg-gradient-to-b from-[#e5f1ff] to-[#ffe5f1] relative overflow-hidden">
              {/* Background Image */}
              <div className="absolute inset-0 w-full h-full">
                <Image
                  src="/images/scholarship-card-1.png"
                  alt="Student with books"
                  fill
                  className="object-cover object-right"
                />
              </div>

              {/* Content */}
              <div className="flex flex-col items-start gap-2 w-full max-w-[244px] relative z-10">
                <p className="text-[#100E0E] font-instrument-sans text-2xl font-medium leading-[160%]">
                  &ldquo;Orbit AI helped me apply and gave me confidence. I
                  matched with colleges I never thought I could and won a
                  scholarship!&rdquo;
                </p>
                <p className="text-[#100E0E] font-instrument-sans text-sm font-medium leading-[160%]">
                  — Sophia Martinez, Student
                </p>
              </div>
            </div>
          </div>

          {/* Second Row - Review Cards */}
          <div className="flex flex-col lg:flex-row items-stretch gap-6 w-full">
            {/* Review Card 1 */}
            <div className="flex flex-col justify-between items-start p-6 rounded-3xl border border-[#E3EAF1] bg-white flex-1 min-h-[280px]">
              <p className="text-[#100E0E] font-instrument-sans text-base italic font-medium leading-[160%]">
                &ldquo;Orbit made college applications so much easier. The
                essay editor helped me tell my story authentically, and the
                scholarship matcher found funding I didn&apos;t know
                existed.&rdquo;
              </p>

              {/* Avatar Group */}
              <div className="flex items-center gap-3 mt-6">
                <div className="w-11 h-11 rounded-[10px] bg-gradient-to-br from-[#6C5CFF] to-[#F868B1] relative overflow-hidden">
                  <Image
                    src="/images/scholarship-card-2.svg"
                    alt="Daniel Kim"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-col items-start gap-1">
                  <div className="text-[#100E0E] font-instrument-sans text-base font-semibold leading-5">
                    Daniel Kim
                  </div>
                  <div className="text-[#636977] font-instrument-sans text-sm font-normal leading-5">
                    High School Senior
                  </div>
                </div>
              </div>
            </div>

            {/* Review Card 2 */}
            <div className="flex flex-col justify-between items-start p-6 rounded-3xl border border-[#E3EAF1] bg-white flex-1 min-h-[280px]">
              <p className="text-[#100E0E] font-instrument-sans text-base italic font-medium leading-[160%]">
                &ldquo;As a parent, the process always felt overwhelming. Orbit
                kept everything organized—deadlines, applications,
                scholarships. It made supporting my daughter
                stress-free.&rdquo;
              </p>

              {/* Avatar Group */}
              <div className="flex items-center gap-3 mt-6">
                <div className="w-11 h-11 rounded-[10px] bg-gradient-to-br from-[#3B82F6] to-[#7B5BFF] relative overflow-hidden">
                  <Image
                    src="/images/scholarship-card-2.svg"
                    alt="Karen Patel"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-col items-start gap-1">
                  <div className="text-[#100E0E] font-instrument-sans text-base font-semibold leading-5">
                    Karen Patel
                  </div>
                  <div className="text-[#636977] font-instrument-sans text-sm font-normal leading-5">
                    Parent
                  </div>
                </div>
              </div>
            </div>

            {/* Review Card 3 */}
            <div className="flex flex-col justify-between items-start p-6 rounded-3xl border border-[#E3EAF1] bg-white flex-1 min-h-[280px]">
              <p className="text-[#100E0E] font-instrument-sans text-base italic font-medium leading-[160%]">
                &ldquo;Orbit has become a game-changer in my work with
                students. It personalizes matches, surfaces opportunities
                quickly, and frees me up to mentor instead of chasing admin
                tasks.&rdquo;
              </p>

              {/* Avatar Group */}
              <div className="flex items-center gap-3 mt-6">
                <div className="w-11 h-11 rounded-[10px] bg-gradient-to-br from-[#FC679A] to-[#7B5BFF] relative overflow-hidden">
                  <Image
                    src="/images/scholarship-card-2.svg"
                    alt="Mr. Johnson"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-col items-start gap-1">
                  <div className="text-[#100E0E] font-instrument-sans text-base font-semibold leading-5">
                    Mr. Johnson
                  </div>
                  <div className="text-[#636977] font-instrument-sans text-sm font-normal leading-5">
                    Guidance Counselor
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
