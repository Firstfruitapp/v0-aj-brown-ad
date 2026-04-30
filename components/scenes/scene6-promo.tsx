"use client"

import { useEffect, useState } from "react"
import Image from "next/image"

export default function Scene6Promo() {
  const [imageVisible, setImageVisible] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setImageVisible(true), 200)
    return () => clearTimeout(t)
  }, [])

  return (
    <div className="relative w-full h-full bg-gradient-to-b from-[#0a0a0a] to-[#1a1a1a] flex items-center justify-center overflow-hidden">
      {/* Background accent */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#b5121b]/20 blur-3xl rounded-full" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#004c54]/20 blur-3xl rounded-full" />
      </div>

      {/* Promo poster with scale-up animation */}
      <div
        className="relative z-10 max-w-5xl w-full mx-auto px-6 transition-all duration-700"
        style={{
          opacity: imageVisible ? 1 : 0,
          transform: imageVisible ? "scale(1)" : "scale(0.9)",
        }}
      >
        <Image
          src="/images/scene6-promo.png"
          alt="AJ Brown x Raising Cane's - Phila-Cane Chicken Cheesesteak Meal Promotional Poster"
          width={1200}
          height={480}
          priority
          className="w-full h-auto rounded-xl shadow-2xl shadow-[#b5121b]/30"
        />
      </div>

      {/* CTA overlay text */}
      <div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-center transition-all duration-700 delay-300 z-20"
        style={{
          opacity: imageVisible ? 1 : 0,
          transform: imageVisible ? "translateY(0)" : "translateY(20px)",
        }}
      >
        <p className="text-white/70 text-sm font-mono tracking-widest uppercase mb-2">
          Available Now · Order Online or In Store
        </p>
        <a
          href="https://www.raisingcanes.com"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block px-6 py-2.5 bg-[#b5121b] hover:bg-[#d4161f] text-white font-black uppercase tracking-wider rounded-full transition-all duration-200 hover:scale-105 active:scale-95 border-2 border-[#e8c84a]"
        >
          Order Now
        </a>
      </div>
    </div>
  )
}
