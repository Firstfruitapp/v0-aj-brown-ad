"use client"

import { useEffect, useState } from "react"
import Image from "next/image"

export default function Scene5Logo() {
  const [bgVisible, setBgVisible] = useState(false)
  const [logoVisible, setLogoVisible] = useState(false)
  const [taglineVisible, setTaglineVisible] = useState(false)
  const [finalVisible, setFinalVisible] = useState(false)

  useEffect(() => {
    const t1 = setTimeout(() => setBgVisible(true), 100)
    const t2 = setTimeout(() => setLogoVisible(true), 600)
    const t3 = setTimeout(() => setTaglineVisible(true), 1400)
    const t4 = setTimeout(() => setFinalVisible(true), 2400)
    return () => {
      clearTimeout(t1)
      clearTimeout(t2)
      clearTimeout(t3)
      clearTimeout(t4)
    }
  }, [])

  return (
    <div className="relative w-full h-full overflow-hidden bg-[#b5121b] flex items-center justify-center">
      {/* Animated bg */}
      <div className={`absolute inset-0 transition-all duration-700 ${bgVisible ? "opacity-100" : "opacity-0"}`}>
        <Image
          src="/images/scene5-logo.jpg"
          alt="Raising Cane's logo"
          fill
          className="object-cover object-center"
          priority
        />
        <div className="absolute inset-0 bg-[#b5121b]/80" />
      </div>

      {/* Pulsing background circles */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[600px] h-[600px] rounded-full border border-[#e8c84a]/10 animate-ping" style={{ animationDuration: "3s" }} />
        <div className="absolute w-[400px] h-[400px] rounded-full border border-[#e8c84a]/15 animate-ping" style={{ animationDuration: "2s", animationDelay: "0.5s" }} />
        <div className="absolute w-[200px] h-[200px] rounded-full bg-[#e8c84a]/10 animate-ping" style={{ animationDuration: "1.5s", animationDelay: "1s" }} />
      </div>

      {/* Center content */}
      <div className="relative z-10 flex flex-col items-center gap-6 px-6 text-center">
        {/* Cane's dog logo placeholder */}
        <div
          className={`transition-all duration-700 ${logoVisible ? "opacity-100 scale-100" : "opacity-0 scale-50"}`}
        >
          {/* Cane's logo SVG illustration */}
          <div className="flex flex-col items-center gap-2">
            <div className="w-28 h-28 rounded-full bg-[#e8c84a] flex items-center justify-center shadow-2xl border-4 border-white">
              <svg viewBox="0 0 100 100" className="w-20 h-20" aria-label="Raising Cane's dog mascot">
                {/* Simple cartoon dog face */}
                <circle cx="50" cy="50" r="42" fill="#c8860a" />
                <circle cx="50" cy="56" r="28" fill="#e8c84a" />
                {/* Ears */}
                <ellipse cx="24" cy="34" rx="13" ry="18" fill="#c8860a" transform="rotate(-20 24 34)" />
                <ellipse cx="76" cy="34" rx="13" ry="18" fill="#c8860a" transform="rotate(20 76 34)" />
                {/* Eyes */}
                <circle cx="38" cy="46" r="6" fill="white" />
                <circle cx="62" cy="46" r="6" fill="white" />
                <circle cx="39" cy="47" r="3.5" fill="#1a0a0a" />
                <circle cx="63" cy="47" r="3.5" fill="#1a0a0a" />
                <circle cx="40" cy="45.5" r="1" fill="white" />
                <circle cx="64" cy="45.5" r="1" fill="white" />
                {/* Nose */}
                <ellipse cx="50" cy="60" rx="8" ry="5" fill="#1a0a0a" />
                <ellipse cx="50" cy="58.5" rx="3" ry="1.5" fill="#c8860a" />
                {/* Smile */}
                <path d="M38 68 Q50 78 62 68" stroke="#1a0a0a" strokeWidth="2.5" fill="none" strokeLinecap="round" />
                {/* Tongue */}
                <ellipse cx="50" cy="74" rx="8" ry="6" fill="#b5121b" />
                <line x1="50" y1="70" x2="50" y2="80" stroke="#8a0d14" strokeWidth="1.5" />
              </svg>
            </div>
          </div>
        </div>

        {/* Brand name */}
        <div className={`transition-all duration-700 ${logoVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
          <div className="flex flex-col items-center gap-1">
            <span className="text-white/60 text-sm font-bold uppercase tracking-[0.3em] font-sans">Raising</span>
            <h1 className="text-[#e8c84a] text-6xl md:text-8xl font-black uppercase tracking-tighter leading-none" style={{ fontFamily: "Impact, sans-serif", textShadow: "3px 3px 0px #8a0d14" }}>
              CANE&apos;S
            </h1>
            <span className="text-white/60 text-sm font-bold uppercase tracking-[0.3em] font-sans">Chicken Fingers</span>
          </div>
        </div>

        {/* Tagline */}
        <div className={`transition-all duration-700 delay-100 ${taglineVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}>
          <div className="bg-[#e8c84a] px-6 py-3 rounded-full">
            <p className="text-[#b5121b] font-black text-lg uppercase tracking-wide">
              The Phil-Cane Chicken Cheesesteak Meal
            </p>
          </div>
          <p className="text-white/70 text-sm mt-2 font-sans">Only in Philly. Only from Cane&apos;s.</p>
        </div>

        {/* AJ Quote */}
        <div className={`transition-all duration-700 delay-200 ${finalVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}>
          <div className="border border-[#e8c84a]/40 rounded-xl px-6 py-3 max-w-sm">
            <p className="text-white/80 text-base font-sans italic text-center">
              &quot;One grape ain&apos;t gonna cut it. But this? This cuts different.&quot;
            </p>
            <p className="text-[#e8c84a] text-sm font-black mt-1 text-center">— AJ Brown, #11 WR Philadelphia Eagles</p>
          </div>
        </div>
      </div>
    </div>
  )
}
