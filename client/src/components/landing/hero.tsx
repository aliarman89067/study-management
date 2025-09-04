"use client";
import React from "react";
import LottiFiles from "react-lottie-player";
import typingAnimation from "../../../public/animations/Typing Animation.json";
import { useRouter } from "next/navigation";
import { getAuth } from "@/lib/utils";

const Hero = () => {
  const router = useRouter();
  const { isAuthorized } = getAuth();
  return (
    <div className="relative w-full  text-center mx-auto h-full flex flex-col items-center overflow-hidden justify-center gap-3 bg-gray-100 rounded-2xl p-4 mt-6">
      <div className="bg-primary/50 w-32 h-32 rounded-full blur-3xl absolute -top-2 -left-2"></div>
      <div className="relative bg-white w-full min-h-[calc(100vh-130px)] h-full flex flex-col items-center justify-center px-6 py-4 rounded-2xl">
        <div className="w-full h-full flex flex-col items-center justify-center max-w-3xl">
          <LottiFiles
            animationData={typingAnimation}
            loop
            play
            className="w-28 mb-2"
          />
          <h1 className="font-extrabold text-5xl text-dark-text">
            One Platform. All Your Study Needs.
          </h1>
          <p className="text-light-text text-lg tracking-wide mt-2">
            No more switching between alarms, YouTube, WhatsApp, and messy
            notes. Stay focused with built-in timers, music, and smart study
            sessions in a single web app.
          </p>
          {/*  */}
          <button
            onClick={() => router.push(isAuthorized ? "/dashboard" : "/login")}
            className="
    relative z-0 flex items-center gap-2 overflow-hidden rounded-lg border-[1px]
    border-secondary px-32 py-4 cursor-pointer font-semibold uppercase text-secondary
    transition-all bg-primary duration-500 mt-5

    before:absolute before:inset-0 before:-z-10 before:translate-x-[150%]
    before:translate-y-[150%] before:scale-[2.5] before:rounded-[100%]
    before:bg-dark-text before:transition-transform before:duration-1000
    before:content-['']

    hover:scale-105
    hover:before:translate-x-[0%] hover:before:translate-y-[0%]
    active:scale-95
  "
          >
            <span className="text-lg">Get Started</span>
          </button>
          {/*  */}
        </div>
      </div>
    </div>
  );
};

export default Hero;
