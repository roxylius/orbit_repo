"use client";

import React from "react";
import { Button } from "@/components/ui/button";

const PricingSection: React.FC = () => {
  const pricingPlans = [
    {
      id: "free",
      name: "Free",
      price: "Free",
      period: "/month",
      description: "Use Orbit for free and get a taste of its power",
      buttonText: "Get Started For Free",
      buttonVariant: "outline",
      features: [
        { text: "Factors AI match upto 8 results", highlighted: false },
        { text: "Advanced University Profiles", highlighted: false },
        { text: "3 AI Essay Edits", highlighted: false },
        { text: "Unlimited LOR Writing ★", highlighted: true },
        { text: "Unlimited AI Resume Edits ★", highlighted: true },
        { text: "Unlimited access to Planner ★", highlighted: true },
        { text: "Mentor DM", highlighted: false },
        { text: "Factors AI match upto 8 results", highlighted: false },
      ],
      popular: false,
      solidCheckmarks: false,
    },
    {
      id: "growth",
      name: "Growth",
      price: "9.00",
      period: "/month",
      description: "Use Orbit for free and get a taste of its power",
      buttonText: "Get Started For Free",
      buttonVariant: "outline",
      features: [
        { text: "Factors AI match upto 8 results", highlighted: false },
        { text: "Advanced University Profiles", highlighted: false },
        { text: "3 AI Essay Edits", highlighted: false },
        { text: "Unlimited LOR Writing ★", highlighted: true },
        { text: "Unlimited AI Resume Edits ★", highlighted: true },
        { text: "Unlimited access to Planner ★", highlighted: true },
        { text: "Mentor DM", highlighted: false },
        { text: "Factors AI match upto 8 results", highlighted: false },
      ],
      popular: false,
      solidCheckmarks: false,
    },
    {
      id: "pro",
      name: "Pro Business",
      price: "$99.00",
      period: "/month",
      description: "Your complete college admissions toolkit - No limit for 1 year",
      buttonText: "Get Started For Free",
      buttonVariant: "primary",
      features: [
        { text: "Factors AI match upto 8 results", highlighted: false },
        { text: "Advanced University Profiles", highlighted: false },
        { text: "3 AI Essay Edits", highlighted: false },
        { text: "Unlimited LOR Writing ★", highlighted: false },
        { text: "Unlimited AI Resume Edits ★", highlighted: false },
        { text: "Unlimited access to Planner ★", highlighted: false },
        { text: "Mentor DM", highlighted: false },
        { text: "Factors AI match upto 8 results", highlighted: false },
      ],
      popular: true,
      solidCheckmarks: true,
    },
    {
      id: "enterprise",
      name: "Enterprise",
      price: "Custom",
      period: "/month",
      description: "Get all factors unlocked once and explore key features before Premium",
      buttonText: "Contact Sales",
      buttonVariant: "outline",
      features: [
        { text: "Factors AI match upto 8 results", highlighted: false },
        { text: "Advanced University Profiles", highlighted: false },
        { text: "3 AI Essay Edits", highlighted: false },
        { text: "Unlimited LOR Writing ★", highlighted: true },
        { text: "Unlimited AI Resume Edits ★", highlighted: true },
        { text: "Unlimited access to Planner ★", highlighted: true },
        { text: "Mentor DM", highlighted: false },
        { text: "Factors AI match upto 8 results", highlighted: false },
      ],
      popular: false,
      solidCheckmarks: false,
    },
  ];

  return (
    <section 
      id="pricing"
      className="w-full px-4 py-20 sm:px-20 sm:py-[140px]"
      style={{
        background: "linear-gradient(180deg, #F0F6FF 0%, #F0FFFD 100%)"
      }}
    >
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-[60px] flex flex-col items-center gap-4">
          {/* Badge */}
          <div className="flex items-center gap-1.5 rounded-[32px] border border-[#E3EAF1] bg-white px-3 py-1 sm:px-4">
            <div className="relative flex h-[18px] w-[18px] items-center justify-center">
              <svg width="14" height="16" viewBox="0 0 14 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path fillRule="evenodd" clipRule="evenodd" d="M0.75 0C1.16421 0 1.5 0.335786 1.5 0.75L1.5 2.25C1.5 2.66421 1.16421 3 0.75 3C0.335786 3 0 2.66421 0 2.25L0 0.75C0 0.335786 0.335786 0 0.75 0ZM4.5 0C4.91421 0 5.25 0.335786 5.25 0.75L5.25 2.25C5.25 2.66421 4.91421 3 4.5 3C4.08579 3 3.75 2.66421 3.75 2.25L3.75 0.75C3.75 0.335786 4.08579 0 4.5 0ZM8.25 0C8.66421 0 9 0.335786 9 0.75V2.25C9 2.66421 8.66421 3 8.25 3C7.83579 3 7.5 2.66421 7.5 2.25L7.5 0.75C7.5 0.335786 7.83579 0 8.25 0Z" fill="#EB6DF7"/>
                <path d="M8.10449 0C9.30627 -1.32307e-05 10.2653 0.000441892 11.0176 0.101563C11.7948 0.206054 12.4351 0.427239 12.9414 0.933594C13.4478 1.43995 13.6689 2.08022 13.7734 2.85742C13.8746 3.60968 13.875 4.56873 13.875 5.77051V9.60449C13.875 10.8063 13.8746 11.7653 13.7734 12.5176C13.6689 13.2948 13.4478 13.9351 12.9414 14.4414C12.4351 14.9478 11.7948 15.1689 11.0176 15.2734C10.2653 15.3746 9.30627 15.375 8.10449 15.375H5.77051C4.56873 15.375 3.60968 15.3746 2.85742 15.2734C2.08022 15.1689 1.43995 14.9478 0.933594 14.4414C0.42724 13.9351 0.206054 13.2948 0.101562 12.5176C0.000441887 11.7653 -1.32307e-05 10.8063 0 9.60449L0 5.77051C-1.32308e-05 4.56873 0.000441664 3.60968 0.101562 2.85742C0.206054 2.08022 0.427239 1.43995 0.933594 0.933594C1.43995 0.427239 2.08022 0.206054 2.85742 0.101563C3.60968 0.00044164 4.56873 -1.32308e-05 5.77051 0L8.10449 0ZM6.71777 9.375C6.61409 9.08225 6.29276 8.9287 6 9.03223C5.63844 9.16028 5.30261 9.40031 5.01855 9.64941C4.72865 9.90365 4.45959 10.1966 4.2334 10.4678C4.1238 10.5992 4.02313 10.7278 3.93262 10.8467C3.86662 10.7849 3.80001 10.7323 3.73437 10.6885C3.61518 10.609 3.50267 10.5608 3.40625 10.5332C3.35849 10.5195 3.30009 10.4952 3.1875 10.5C2.87684 10.5 2.625 10.7518 2.625 11.0625C2.625 11.3435 2.83128 11.5763 3.10059 11.6182C3.10314 11.6197 3.10598 11.6218 3.10937 11.624C3.15115 11.6519 3.28044 11.7562 3.43457 12.0645C3.5253 12.2456 3.70686 12.3637 3.90918 12.374C4.11129 12.3842 4.30342 12.285 4.41211 12.1143C4.44428 12.066 4.53876 11.9241 4.59961 11.8379C4.72171 11.6649 4.89481 11.4316 5.09766 11.1885C5.30153 10.9441 5.52863 10.6978 5.75977 10.4951C5.9967 10.2873 6.20723 10.1523 6.375 10.0928C6.66775 9.98909 6.8213 9.66776 6.71777 9.375ZM8.0625 9.75C7.75184 9.75 7.5 10.0018 7.5 10.3125C7.5 10.6232 7.75184 10.875 8.0625 10.875H10.6875C10.9982 10.875 11.25 10.6232 11.25 10.3125C11.25 10.0018 10.9982 9.75 10.6875 9.75H8.0625ZM6.71777 4.125C6.61409 3.83225 6.29276 3.6787 6 3.78223C5.63844 3.91028 5.30261 4.15031 5.01855 4.39941C4.72865 4.65365 4.45959 4.94663 4.2334 5.21777C4.1238 5.34915 4.02313 5.47781 3.93262 5.59668C3.86661 5.53489 3.80001 5.48227 3.73437 5.43848C3.61518 5.35901 3.50267 5.31075 3.40625 5.2832C3.35849 5.26953 3.30009 5.24518 3.1875 5.25C2.87684 5.25 2.625 5.50184 2.625 5.8125C2.625 6.09354 2.83128 6.32631 3.10059 6.36816C3.10314 6.36969 3.10598 6.37177 3.10937 6.37402C3.15115 6.40187 3.28044 6.50618 3.43457 6.81445C3.5253 6.99556 3.70686 7.11366 3.90918 7.12402C4.1113 7.13422 4.30342 7.03496 4.41211 6.86426C4.44428 6.81597 4.53876 6.6741 4.59961 6.58789C4.72171 6.41491 4.89481 6.18164 5.09766 5.93848C5.30153 5.6941 5.52863 5.44784 5.75977 5.24512C5.9967 5.03733 6.20723 4.90226 6.375 4.84277C6.66775 4.73909 6.8213 4.41776 6.71777 4.125ZM8.0625 4.5C7.75184 4.5 7.5 4.75184 7.5 5.0625C7.5 5.37316 7.75184 5.625 8.0625 5.625L10.6875 5.625C10.9982 5.625 11.25 5.37316 11.25 5.0625C11.25 4.75184 10.9982 4.5 10.6875 4.5L8.0625 4.5Z" fill="#EB6DF7"/>
              </svg>
            </div>
            <div className="font-space-grotesk text-sm font-medium uppercase leading-[120%] tracking-[0.14px] text-[#636977]">
              PRICING PLANS
            </div>
          </div>

          {/* Heading */}
          <div className="flex flex-col items-center gap-4">
            <h2 className="text-center font-instrument-sans text-[40px] font-medium leading-[120%] tracking-[-0.96px] text-[#05011C] sm:text-[48px]">
              Choose the Perfect Plan{" "}
              <span 
                className="font-playfair text-[40px] font-normal italic leading-[120%] tracking-[-0.96px] sm:text-[48px]"
                style={{
                  background: "linear-gradient(94deg, #6459E7 0%, #F44DE1 50.22%, #F16D6F 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                for Your College Journey
              </span>
            </h2>
            <p className="max-w-[622px] text-center font-instrument-sans text-lg font-normal leading-[160%] text-[#636977]">
              Pick the plan that fits your goals—start free, explore all features, and upgrade anytime for unlimited access.
            </p>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="flex flex-col items-start gap-5 lg:flex-row">
          {pricingPlans.map((plan) => (
            <div
              key={plan.id}
              className={`flex flex-1 flex-col gap-6 self-stretch rounded-[24px] bg-white p-6 pb-8 ${
                plan.popular ? "border-[1.5px] border-[#6459E7]" : ""
              }`}
            >
              {/* Title */}
              <div className={`flex items-center ${plan.popular ? "justify-between" : "h-7"}`}>
                <h3 className="font-instrument-sans text-xl font-medium leading-[120%] tracking-[-0.4px] text-[#100E0E]">
                  {plan.name}
                </h3>
                {plan.popular && (
                  <div 
                    className="flex items-center justify-center gap-1.5 rounded-full border border-white/12 px-2 py-1 pr-2.5"
                    style={{
                      background: "linear-gradient(180deg, rgba(255, 255, 255, 0.16) 0%, rgba(255, 255, 255, 0.00) 100%), #FF7733"
                    }}
                  >
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <g clipPath="url(#clip0_crown)">
                        <path d="M2.49472 9.3748C2.49472 9.3748 3.75003 8.6248 6.00003 8.6248C8.25003 8.6248 9.50534 9.3748 9.50534 9.3748L11.2397 4.05965C11.2524 4.02354 11.2539 3.98447 11.2442 3.94747C11.2345 3.91047 11.2139 3.87723 11.1851 3.85202C11.1563 3.82682 11.1206 3.8108 11.0827 3.80603C11.0447 3.80127 11.0062 3.80797 10.9721 3.82527L8.46753 5.07402C8.42416 5.09546 8.37434 5.09983 8.3279 5.08629C8.28146 5.07275 8.24179 5.04228 8.21675 5.0009L6.16503 1.59355C6.14787 1.56543 6.12377 1.54219 6.09504 1.52606C6.06631 1.50993 6.03391 1.50146 6.00097 1.50146C5.96802 1.50146 5.93562 1.50993 5.90689 1.52606C5.87816 1.54219 5.85406 1.56543 5.8369 1.59355L3.78331 5.0023C3.75833 5.04389 3.71858 5.07451 3.672 5.08807C3.62543 5.10162 3.57545 5.09711 3.53206 5.07543L1.03128 3.82762C0.997129 3.81041 0.958625 3.80379 0.920691 3.80859C0.882757 3.81339 0.847116 3.82939 0.818327 3.85456C0.789539 3.87972 0.768911 3.9129 0.759082 3.94985C0.749254 3.98681 0.750671 4.02585 0.763153 4.06199L2.49472 9.3748Z" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      </g>
                      <defs>
                        <clipPath id="clip0_crown">
                          <rect width="12" height="12" fill="white"/>
                        </clipPath>
                      </defs>
                    </svg>
                    <span className="font-instrument-sans text-sm font-medium leading-[20px] text-white">
                      Popular
                    </span>
                  </div>
                )}
              </div>

              {/* Price and Description */}
              <div className="flex flex-col gap-2">
                <div className="font-instrument-sans leading-[120%] tracking-[-0.4px]">
                  <span className="text-4xl font-semibold text-[#632EE5]">{plan.price}</span>
                  <span className="text-xl font-medium text-[#636977]">{plan.period}</span>
                </div>
                <p className="font-instrument-sans text-base font-normal leading-[160%] text-[#636977]">
                  {plan.description}
                </p>
              </div>

              {/* Button */}
              {plan.popular ? (
                <button
                  className="relative flex items-center justify-center gap-2 self-stretch overflow-hidden rounded-2xl border-[1.5px] border-white/12 px-6 py-4 shadow-[0_9px_12px_0_rgba(14,18,27,0.02)]"
                  style={{
                    background: "linear-gradient(180deg, rgba(255, 255, 255, 0.16) 0%, rgba(255, 255, 255, 0.00) 100%), #632EE5"
                  }}
                >
                  <span className="relative z-10 font-instrument-sans text-base font-medium leading-[100%] tracking-[-0.16px] text-white">
                    {plan.buttonText}
                  </span>
                </button>
              ) : (
                <button className="flex items-center justify-center gap-1 self-stretch rounded-2xl border border-[#DCE5ED] bg-white px-6 py-4 shadow-[0_0_0_1px_rgba(225,228,234,0.6)]">
                  <span className="font-instrument-sans text-base font-medium leading-[100%] tracking-[-0.16px] text-[#636977]">
                    {plan.buttonText}
                  </span>
                </button>
              )}

              {/* Features */}
              <div className="flex flex-col gap-3">
                {plan.features.map((feature, index) => (
                  <div key={index} className="flex items-center gap-2">
                    {plan.solidCheckmarks ? (
                      <div className="relative flex h-5 w-5 items-center justify-center">
                        <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M8.95801 0C9.42561 1.00331e-07 9.8066 0.19641 10.1533 0.460938C10.478 0.708677 10.8359 1.06727 11.2549 1.48633L11.2852 1.51562C11.7139 1.94428 12.0879 2.11328 12.665 2.11328C12.7371 2.11327 12.8285 2.11034 12.9316 2.10742C13.1938 2.1 13.5329 2.09025 13.8291 2.11523C14.2637 2.15193 14.8085 2.269 15.2236 2.68066C15.642 3.09555 15.762 3.6427 15.7998 4.08008C15.8256 4.37902 15.816 4.72125 15.8086 4.98535C15.8057 5.08798 15.8027 5.17887 15.8027 5.25098C15.8027 5.62667 15.8446 5.83721 15.917 6.00293C15.9913 6.173 16.1226 6.35307 16.4004 6.63086L16.4297 6.66113C16.8487 7.08015 17.2073 7.438 17.4551 7.7627C17.7196 8.10941 17.916 8.49039 17.916 8.95801C17.916 9.4256 17.7196 9.8066 17.4551 10.1533C17.2073 10.4781 16.8489 10.8367 16.4297 11.2559L16.4004 11.2852C16.1226 11.5629 15.9913 11.743 15.917 11.9131C15.8446 12.0788 15.8027 12.2894 15.8027 12.665C15.8027 12.7372 15.8057 12.8289 15.8086 12.9316C15.816 13.1957 15.8256 13.5371 15.7998 13.8359C15.762 14.2733 15.642 14.8205 15.2236 15.2354C14.8085 15.647 14.2637 15.7641 13.8291 15.8008C13.5329 15.8258 13.1938 15.816 12.9316 15.8086C12.8285 15.8057 12.7371 15.8027 12.665 15.8027C12.2974 15.8027 12.0904 15.8401 11.9277 15.9072C11.7652 15.9743 11.5909 16.0937 11.3291 16.3555C11.2732 16.4114 11.2002 16.491 11.1152 16.582C10.9236 16.7874 10.6741 17.0544 10.4414 17.2578C10.0883 17.5665 9.58169 17.916 8.95801 17.916C8.33433 17.916 7.82776 17.5665 7.47461 17.2578C7.2419 17.0544 6.99241 16.7874 6.80078 16.582C6.71582 16.491 6.64282 16.4114 6.58691 16.3555C6.32511 16.0937 6.15079 15.9743 5.98828 15.9072C5.82562 15.8401 5.61865 15.8027 5.25098 15.8027C5.1789 15.8027 5.08752 15.8057 4.98438 15.8086C4.72217 15.816 4.38309 15.8258 4.08691 15.8008C3.6523 15.7641 3.10755 15.647 2.69238 15.2354C2.274 14.8205 2.15404 14.2733 2.11621 13.8359C2.0904 13.5371 2.09999 13.1957 2.10742 12.9316C2.11032 12.8288 2.11327 12.7373 2.11328 12.665C2.11328 12.2894 2.07141 12.0788 1.99902 11.9131C1.92468 11.743 1.79339 11.5629 1.51562 11.2852L1.48633 11.2559C1.06713 10.8367 0.708741 10.4781 0.460938 10.1533C0.19641 9.8066 1.24778e-05 9.4256 0 8.95801C6.50642e-06 8.49041 0.196415 8.10941 0.460938 7.7627C0.708676 7.438 1.06727 7.08015 1.48633 6.66113L1.51562 6.63086C1.94437 6.20205 2.11328 5.8279 2.11328 5.25098C2.11327 5.1789 2.11034 5.08752 2.10742 4.98438C2.1 4.72217 2.09025 4.3831 2.11523 4.08691C2.15193 3.6523 2.26901 3.10755 2.68066 2.69238C3.09555 2.27401 3.64269 2.15404 4.08008 2.11621C4.37887 2.0904 4.72033 2.09999 4.98438 2.10742C5.08723 2.11032 5.17873 2.11327 5.25098 2.11328C5.82789 2.11328 6.20206 1.94435 6.63086 1.51562L6.66113 1.48633C7.08015 1.06727 7.43799 0.708677 7.7627 0.460938C8.10942 0.19641 8.4904 0 8.95801 0ZM11.9941 6.23633C11.6418 5.94039 11.1163 5.98656 10.8203 6.33887L7.87207 9.84766L7.0127 9.08008C6.66938 8.77391 6.14235 8.80428 5.83594 9.14746C5.52986 9.49076 5.56021 10.0168 5.90332 10.3232L7.40332 11.6631C7.5714 11.813 7.7929 11.8882 8.01758 11.8721C8.24234 11.8559 8.45075 11.7497 8.5957 11.5771L12.0957 7.41113C12.3917 7.05873 12.3465 6.53235 11.9941 6.23633Z" fill="#636977"/>
                        </svg>
                      </div>
                    ) : (
                      <div className="relative flex h-5 w-5 items-center justify-center">
                        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M15.8254 15.8332H15.8333M15.8254 15.8332C15.3065 16.3477 14.3661 16.2196 13.7066 16.2196C12.8971 16.2196 12.5073 16.3779 11.9295 16.9557C11.4376 17.4476 10.7781 18.3332 10 18.3332C9.22192 18.3332 8.56244 17.4477 8.07048 16.9557C7.49274 16.3779 7.10291 16.2196 6.29339 16.2196C5.6339 16.2196 4.69349 16.3477 4.17458 15.8332C3.65151 15.3145 3.78024 14.3702 3.78024 13.7064C3.78024 12.8677 3.5968 12.482 2.99949 11.8847C2.11095 10.9962 1.66669 10.5519 1.66667 9.99982C1.66668 9.44776 2.11094 9.0035 2.99947 8.11498C3.53267 7.58177 3.78024 7.0534 3.78024 6.29322C3.78024 5.63372 3.65208 4.69329 4.16667 4.17437C4.68536 3.65132 5.62967 3.78005 6.2934 3.78005C7.05357 3.78005 7.58194 3.53251 8.11513 2.99931C9.00367 2.11077 9.44794 1.6665 10 1.6665C10.5521 1.6665 10.9963 2.11077 11.8849 2.99931C12.418 3.53239 12.9462 3.78005 13.7066 3.78005C14.3661 3.78005 15.3066 3.65189 15.8255 4.1665C16.3485 4.6852 16.2198 5.6295 16.2198 6.29322C16.2198 7.13199 16.4032 7.51765 17.0005 8.11498C17.8891 9.0035 18.3333 9.44776 18.3333 9.99982C18.3333 10.5519 17.8891 10.9962 17.0005 11.8847C16.4032 12.482 16.2198 12.8677 16.2198 13.7064C16.2198 14.3702 16.3485 15.3145 15.8254 15.8332Z" stroke="#636977" strokeWidth="1.3"/>
                          <path d="M7.5 10.7439L9 12.0832L12.5 7.9165" stroke="#636977" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                      </div>
                    )}
                    <div 
                      className={`flex-1 font-instrument-sans text-base font-normal leading-[160%] ${
                        feature.highlighted && !plan.solidCheckmarks
                          ? "bg-gradient-to-r from-[#6459E7] via-[#F44DE1] to-[#F16D6F] bg-clip-text text-transparent"
                          : "text-[#636977]"
                      }`}
                    >
                      {feature.text}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
