"use client";
import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";

export default function Home() {
  const destinations = [
    { name: "Mueang Chiang Mai", image: "/Maps/CNX2.png", description: "The cultural and historic center of Northern Thailand." },
    { name: "Hang Dong", image: "/Maps/CNX3.png", description: "Peaceful countryside known for crafts and mountain views." },
    { name: "Mae Rim", image: "/Maps/CNX.png", description: "Scenic district of waterfalls, nature, and adventure spots." },
    { name: "Chiang Dao", image: "/Maps/CNX2.png", description: "Mountain paradise with caves and serene natural beauty." },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => setCurrentIndex((prev) => (prev + 1) % destinations.length);
  const prevSlide = () => setCurrentIndex((prev) => (prev - 1 + destinations.length) % destinations.length);

  useEffect(() => {
    const timer = setInterval(() => nextSlide(), 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative w-full min-h-screen overflow-hidden text-white flex flex-col">
      {/* Background Image (fixed to cover full screen, even beyond layout) */}
      <div className="fixed inset-0 -z-10">
        <Image
          src="/img/shutterstock_249672346.jpg"
          alt="Hero Background"
          fill
          className="object-cover object-center opacity-70"
          priority
          quality={100}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent"></div>
      </div>

      {/* Content */}
      <div className="relative z-20 flex flex-col min-h-screen flex-grow justify-center items-center px-6 sm:px-10 py-10 md:py-16">
        {/* Hero Section */}
        <div className="flex flex-col justify-center flex-grow max-w-3xl space-y-6 animate-fadeIn">
          <h1 className="text-5xl sm:text-6xl md:text-8xl font-extrabold drop-shadow-2xl leading-tight tracking-tight">
            {destinations[currentIndex].name.toUpperCase()}
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-gray-200 max-w-2xl leading-relaxed">
            {destinations[currentIndex].description}
          </p>
          <Link href="/maps" passHref>
            <button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-8 rounded-full shadow-lg flex items-center space-x-2 transition-transform duration-300 hover:scale-105 w-fit">
              <span>Explore</span>
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </button>
          </Link>
        </div>

        {/* Carousel */}
        <div className="flex items-end justify-between w-full mt-8 md:mt-0">
          <div className="hidden md:flex flex-col items-center space-y-3">
            {destinations.map((_, i) => (
              <div
                key={i}
                className={`w-3 h-3 rounded-full border border-white transition-all ${
                  i === currentIndex ? "bg-white opacity-100 scale-110" : "bg-white/30"
                }`}
              ></div>
            ))}
          </div>

          <div className="flex items-center w-full md:w-auto justify-between md:space-x-4">
            <div className="hidden md:flex space-x-2">
              <button
                onClick={prevSlide}
                className="p-3 rounded-full bg-white/20 hover:bg-white/40 transition-all duration-300 hover:scale-110"
              >
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <button
                onClick={nextSlide}
                className="p-3 rounded-full bg-white/20 hover:bg-white/40 transition-all duration-300 hover:scale-110"
              >
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>

            <div className="flex space-x-4 overflow-x-auto md:overflow-hidden scrollbar-hide snap-x snap-mandatory">
              {destinations.map((dest, i) => (
                <div
                  key={i}
                  className={`relative min-w-[10rem] sm:min-w-[12rem] md:w-48 md:h-64 lg:w-56 lg:h-72 rounded-xl overflow-hidden shadow-lg group transition-all duration-500 snap-center ${
                    i === currentIndex ? "scale-105 opacity-100" : "scale-95 opacity-70"
                  }`}
                >
                  <Image
                    src={dest.image}
                    alt={dest.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent"></div>
                  <p className="absolute bottom-4 left-4 text-white font-semibold text-sm drop-shadow-md">
                    {dest.name}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
