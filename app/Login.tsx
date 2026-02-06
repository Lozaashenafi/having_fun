"use client";

import React, { useState, useEffect, CSSProperties } from "react";
import { Eye, EyeOff } from "lucide-react";

type Mood = "neutral" | "happy" | "sad";

export default function LoginPage() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [showPassword, setShowPassword] = useState(false);
  const [mood, setMood] = useState<Mood>("happy");

  useEffect(() => {
    const handleMouseMove = (event: MouseEvent) => {
      const x = event.clientX / window.innerWidth - 0.5;
      const y = event.clientY / window.innerHeight - 0.5;
      setMousePos({ x, y });
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const effectiveMood = showPassword ? "sad" : mood;

  const getMoveStyle = (
    factor: number,
    rotation: number = 0,
    isPupil: boolean = false,
  ): CSSProperties => {
    const direction = effectiveMood === "sad" ? -1.2 : 1;
    const moodY =
      effectiveMood === "happy" ? -10 : effectiveMood === "sad" ? 15 : 0;
    const finalY = mousePos.y * factor * direction + (isPupil ? 0 : moodY);

    return {
      transform: `translate(${mousePos.x * factor * direction}px, ${finalY}px) rotate(${mousePos.x * rotation * direction}deg)`,
      transition: "transform 0.1s cubic-bezier(0.1, 0.9, 0.2, 1)",
      willChange: "transform",
    };
  };

  return (
    // min-h-[100dvh] handles mobile browsers better than h-screen
    <div className="min-h-[100dvh] w-full flex flex-col lg:flex-row bg-[#F9F5F2] overflow-x-hidden">
      {/* Character Section: Hidden on very small screens, 40% height on mobile/tablet, 60% width on desktop */}
      <div className="flex w-full h-[40vh] lg:h-auto lg:w-[60%] items-center justify-center p-4 sm:p-12 relative border-b lg:border-b-0 lg:border-r border-gray-100 overflow-hidden">
        {/* Scaling Wrapper: Shrinks the whole character group to fit any screen size */}
        <div className="relative w-full max-w-[500px] lg:max-w-[800px] aspect-square lg:aspect-auto h-full lg:h-[80%] max-h-[600px] scale-[0.7] sm:scale-[0.85] lg:scale-100 transition-transform">
          {/* Blue Tall Character */}
          <div
            style={getMoveStyle(15, 2)}
            className="absolute bottom-10 left-[25%] w-28 sm:w-40 h-[60%] lg:h-[70%] bg-[#583DFF] rounded-sm flex flex-col items-center pt-8 sm:pt-12 shadow-lg"
          >
            <div className="flex gap-2 sm:gap-4">
              {[1, 2].map((i) => (
                <div
                  key={i}
                  className="w-6 h-6 sm:w-8 sm:h-8 bg-white rounded-full flex items-center justify-center overflow-hidden"
                >
                  <div
                    style={getMoveStyle(14, 0, true)}
                    className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5 bg-black rounded-full"
                  />
                </div>
              ))}
            </div>
            <div className="h-10 sm:h-12 flex items-center">
              <div
                className={`transition-all duration-200 bg-[#2D1B9E] ${effectiveMood === "sad" ? "w-6 sm:w-8 h-1 sm:h-1.5 rounded-full" : "w-8 sm:w-10 h-4 sm:h-5 rounded-b-full"}`}
              />
            </div>
          </div>

          {/* Black Square Character */}
          <div
            style={getMoveStyle(10, -2)}
            className="absolute bottom-10 left-[43%] w-16 sm:w-24 h-[40%] lg:h-[45%] bg-[#1A1A1A] rounded-sm z-10 flex flex-col items-center pt-8 sm:pt-10 shadow-md"
          >
            <div className="flex gap-2 sm:gap-3">
              {[1, 2].map((i) => (
                <div
                  key={i}
                  className="w-4 h-4 sm:w-5 sm:h-5 bg-white rounded-full flex items-center justify-center overflow-hidden"
                >
                  <div
                    style={getMoveStyle(10, 0, true)}
                    className="w-2 h-2 sm:w-2.5 sm:h-2.5 bg-black rounded-full"
                  />
                </div>
              ))}
            </div>
            <div className="h-6 sm:h-8 flex items-center">
              <div
                className={`transition-all duration-200 bg-gray-500 ${effectiveMood === "sad" ? "w-3 h-0.5 sm:w-4 sm:h-1 rounded-full" : "w-5 h-2.5 sm:w-6 sm:h-3 rounded-b-full"}`}
              />
            </div>
          </div>

          {/* Orange Semi-circle Character */}
          <div
            style={getMoveStyle(25, 4)}
            className="absolute bottom-10 left-[5%] w-[45%] h-[30%] lg:h-[35%] bg-[#FF7D33] rounded-t-full z-20 flex flex-col items-center pt-8 shadow-xl"
          >
            <div className="flex gap-6 sm:gap-12 mb-2">
              {[1, 2].map((i) => (
                <div
                  key={i}
                  className="w-10 h-10 sm:w-14 sm:h-14 bg-white rounded-full flex items-center justify-center overflow-hidden"
                >
                  <div
                    style={getMoveStyle(28, 0, true)}
                    className="w-5 h-5 sm:w-7 sm:h-7 bg-[#1A1A1A] rounded-full"
                  />
                </div>
              ))}
            </div>
            <div className="h-10 sm:h-12 flex items-center">
              <div
                className={`transition-all duration-200 bg-[#1A1A1A] ${effectiveMood === "sad" ? "w-10 sm:w-14 h-1.5 sm:h-2 rounded-full" : "w-14 sm:w-18 h-7 sm:h-9 rounded-b-full"}`}
              />
            </div>
          </div>

          {/* Yellow Arch Character */}
          <div
            style={getMoveStyle(18, -1)}
            className="absolute bottom-10 left-[58%] w-24 sm:w-32 h-[50%] lg:h-[55%] bg-[#FFD52E] rounded-t-full z-10 flex flex-col items-center pt-16 sm:pt-20 shadow-md"
          >
            <div className="w-8 h-8 sm:w-12 sm:h-12 bg-white rounded-full flex items-center justify-center overflow-hidden mb-4">
              <div
                style={getMoveStyle(22, 0, true)}
                className="w-4 h-4 sm:w-6 sm:h-6 bg-[#1A1A1A] rounded-full"
              />
            </div>
            <div className="h-8 sm:h-10 flex items-center">
              <div
                className={`transition-all duration-200 bg-[#1A1A1A] ${effectiveMood === "sad" ? "w-8 h-1.5 sm:w-10 sm:h-2 rounded-full" : "w-10 h-4 sm:w-12 sm:h-6 rounded-b-full"}`}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Form Section */}
      <div className="w-full lg:w-[40%] flex items-center justify-center p-6 sm:p-12 lg:p-8 bg-white lg:bg-transparent">
        <div className="w-full max-w-md space-y-6 sm:space-y-8 bg-white p-6 sm:p-10 rounded-[30px] sm:rounded-[40px] shadow-sm lg:shadow-none border border-gray-50 lg:border-0">
          <div className="flex flex-col items-center text-center">
            <div className="mb-4 sm:mb-6">
              <svg width="42" height="42" viewBox="0 0 24 24" fill="black">
                <path d="M12 2L14.5 9.5H22L16 14L18.5 21.5L12 17L5.5 21.5L8 14L2 9.5H9.5L12 2Z" />
              </svg>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-gray-900">
              Welcome back!
            </h2>
            <p className="mt-2 text-sm text-gray-500">
              Please enter your details
            </p>
          </div>

          <form
            className="mt-6 sm:mt-8 space-y-5 sm:space-y-6"
            onSubmit={(e) => e.preventDefault()}
          >
            <div className="space-y-4 sm:space-y-5">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Email
                </label>
                <input
                  type="email"
                  className="w-full border-b border-gray-300 py-3 focus:border-black outline-none transition-colors bg-transparent"
                  placeholder="Enter your email"
                />
              </div>
              <div className="relative">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Password
                </label>
                <input
                  type={showPassword ? "text" : "password"}
                  className="w-full border-b border-gray-800 py-3 focus:border-black outline-none transition-colors bg-transparent"
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-0 bottom-3 text-gray-400 hover:text-black p-1"
                >
                  {showPassword ? (
                    <EyeOff className="w-5 h-5" />
                  ) : (
                    <Eye className="w-5 h-5" />
                  )}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between text-[11px] sm:text-xs">
              <div className="flex items-center">
                <input
                  type="checkbox"
                  className="h-4 w-4 rounded border-gray-300 accent-black cursor-pointer"
                />
                <label className="ml-2 text-gray-600">
                  Remember for 30 days
                </label>
              </div>
              <button
                type="button"
                className="font-semibold text-gray-900 hover:underline"
                onMouseEnter={() => setMood("sad")}
                onMouseLeave={() => setMood("happy")}
              >
                Forgot password?
              </button>
            </div>

            <div className="pt-2">
              <button
                className="w-full py-3 sm:py-4 bg-[#1A1A1A] text-white rounded-full font-semibold hover:bg-black transition-all shadow-lg active:scale-[0.98]"
                onMouseEnter={() => setMood("happy")}
                onMouseLeave={() => setMood("happy")}
              >
                Log in
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
