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
      {/* Animated bg with AJ Brown */}
      <div className={`absolute inset-0 transition-all duration-700 ${bgVisible ? "opacity-100" : "opacity-0"}`}>
        <Image
          src="/images/scene5-aj-brown-real.png"
          alt="AJ Brown with Phil-Cane Chicken Cheesesteak Meal at Raising Cane's Philadelphia"
          fill
          className="object-cover object-center"
          priority
        />
        <div className="absolute inset-0 bg-black/40" />
      </div>

      {/* Pulsing background circles */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[600px] h-[600px] rounded-full border border-[#e8c84a]/10 animate-ping" style={{ animationDuration: "3s" }} />
        <div className="absolute w-[400px] h-[400px] rounded-full border border-[#e8c84a]/15 animate-ping" style={{ animationDuration: "2s", animationDelay: "0.5s" }} />
        <div className="absolute w-[200px] h-[200px] rounded-full bg-[#e8c84a]/10 animate-ping" style={{ animationDuration: "1.5s", animationDelay: "1s" }} />
      </div>

      {/* Center content */}
      <div className="relative z-10 flex flex-col items-center gap-6 px-6 text-center justify-end h-full pb-12">
        {/* Cane's logo - hidden */}
        <div className="hidden"></div>

        {/* Brand name */}
        <div className={`transition-all duration-700 ${logoVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
          <div className="flex flex-col items-center gap-2">
            <span className="text-[#e8c84a] text-sm font-bold uppercase tracking-[0.3em] font-sans">Raising</span>
            <h1 className="text-white text-5xl md:text-7xl font-black uppercase tracking-tighter leading-none" style={{ fontFamily: "Impact, sans-serif", textShadow: "2px 2px 8px rgba(0,0,0,0.8)" }}>
              CANE&apos;S
            </h1>
            <span className="text-[#e8c84a] text-sm font-bold uppercase tracking-[0.3em] font-sans">Chicken Fingers</span>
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

        {/* AJ Quote with backdrop */}
        <div className={`transition-all duration-700 delay-200 ${finalVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}>
          <div className="border border-[#e8c84a]/60 rounded-xl px-6 py-3 max-w-sm bg-black/50 backdrop-blur-sm">
            <p className="text-white text-base font-sans text-center">
              &quot;One grape ain&apos;t gonna cut it. But this? This cuts different.&quot;
            </p>
            <p className="text-[#e8c84a] text-sm font-black mt-1 text-center">— AJ Brown, #11 WR Philadelphia Eagles</p>
          </div>
        </div>
      </div>
    </div>
  )
}
