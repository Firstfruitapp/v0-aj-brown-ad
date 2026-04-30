"use client"

import { useEffect, useState } from "react"
import Image from "next/image"

export default function Scene4Eating() {
  const [visible, setVisible] = useState(false)
  const [labelVisible, setLabelVisible] = useState(false)
  const [statsVisible, setStatsVisible] = useState(false)
  const [glowVisible, setGlowVisible] = useState(false)
  const [textVisible, setTextVisible] = useState(false)

  useEffect(() => {
    const t1 = setTimeout(() => setVisible(true), 100)
    const t2 = setTimeout(() => setLabelVisible(true), 600)
    const t3 = setTimeout(() => setGlowVisible(true), 1000)
    const t4 = setTimeout(() => setStatsVisible(true), 1400)
    const t5 = setTimeout(() => setTextVisible(true), 2000)
    return () => {
      clearTimeout(t1)
      clearTimeout(t2)
      clearTimeout(t3)
      clearTimeout(t4)
      clearTimeout(t5)
    }
  }, [])

  const stats = [
    { label: "Hunger", before: "100%", after: "0%", color: "#b5121b" },
    { label: "Energy", before: "2%", after: "100%", color: "#e8c84a" },
    { label: "Mood", before: "💀", after: "🔥", color: "#004c54" },
  ]

  return (
    <div className="relative w-full h-full overflow-hidden bg-[#0a0a05]">
      {/* Background image */}
      <div className={`absolute inset-0 transition-all duration-700 ${visible ? "opacity-100" : "opacity-0"}`}>
        <Image
          src="/images/scene4-meal-real.png"
          alt="AJ Brown eating the Phil-Cane Chicken Cheesesteak Meal"
          fill
          className="object-cover object-center"
          priority
        />
        {/* Golden glow overlay */}
        <div
          className={`absolute inset-0 transition-all duration-1000 ${glowVisible ? "opacity-100" : "opacity-0"}`}
          style={{
            background: "radial-gradient(ellipse at center, rgba(232,200,74,0.25) 0%, transparent 70%)",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a05] via-[#0a0a05]/30 to-transparent" />
      </div>

      {/* Scene label */}
      <div className={`absolute top-6 left-6 transition-all duration-500 ${labelVisible ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4"}`}>
        <div className="flex items-center gap-2">
          <div className="w-1.5 h-6 bg-[#e8c84a] rounded-full" />
          <span className="text-[#e8c84a] text-sm font-bold uppercase tracking-widest font-sans">
            Scene 4 — Refreshed
          </span>
        </div>
      </div>

      {/* Stats overlay */}
      <div className={`absolute top-14 right-4 md:right-8 transition-all duration-700 delay-300 ${statsVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"}`}>
        <div className="bg-[#0a0a05]/90 backdrop-blur-sm border border-[#e8c84a]/30 rounded-xl p-3 min-w-[180px]">
          <p className="text-[#e8c84a] text-xs font-black uppercase tracking-widest mb-3 font-sans text-center">
            AJ Status Update
          </p>
          <div className="flex flex-col gap-2">
            {stats.map((stat) => (
              <div key={stat.label} className="flex items-center justify-between gap-4">
                <span className="text-white/60 text-xs font-sans">{stat.label}</span>
                <div className="flex items-center gap-1.5">
                  <span className="text-white/40 text-xs line-through">{stat.before}</span>
                  <span className="text-xs">→</span>
                  <span className="text-xs font-black" style={{ color: stat.color }}>
                    {stat.after}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Main text */}
      <div className="absolute bottom-16 left-0 right-0 px-8 text-center">
        <div className={`transition-all duration-700 ${textVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <h2 className="text-white text-4xl md:text-6xl font-black uppercase leading-none text-balance">
            That&apos;s what I&apos;m<br />
            <span className="text-[#e8c84a]">talkin&apos; about.</span>
          </h2>
          <p className="mt-3 text-white/60 text-lg font-sans italic">
            Phil-Cane Chicken Cheesesteak Meal — made for the city, built for the elite.
          </p>
        </div>
      </div>
    </div>
  )
}
