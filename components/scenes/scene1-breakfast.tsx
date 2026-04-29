"use client"

import { useEffect, useState } from "react"
import Image from "next/image"

export default function Scene1Breakfast() {
  const [visible, setVisible] = useState(false)
  const [textVisible, setTextVisible] = useState(false)
  const [captionVisible, setCaptionVisible] = useState(false)

  useEffect(() => {
    const t1 = setTimeout(() => setVisible(true), 100)
    const t2 = setTimeout(() => setTextVisible(true), 700)
    const t3 = setTimeout(() => setCaptionVisible(true), 1600)
    return () => {
      clearTimeout(t1)
      clearTimeout(t2)
      clearTimeout(t3)
    }
  }, [])

  return (
    <div className="relative w-full h-full overflow-hidden bg-[#0d1a0e]">
      {/* Background image */}
      <div
        className={`absolute inset-0 transition-all duration-700 ${visible ? "opacity-100 scale-100" : "opacity-0 scale-105"}`}
      >
        <Image
          src="/images/scene1-breakfast.jpg"
          alt="AJ Brown eating a tiny breakfast"
          fill
          className="object-cover object-center"
          priority
        />
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0d1a0e] via-[#0d1a0e]/40 to-transparent" />
      </div>

      {/* Scene label */}
      <div className={`absolute top-6 left-6 transition-all duration-500 ${textVisible ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4"}`}>
        <div className="flex items-center gap-2">
          <div className="w-1.5 h-6 bg-[#004c54] rounded-full" />
          <span className="text-[#a5acaf] text-sm font-bold uppercase tracking-widest font-sans">
            Scene 1 — Pre-Practice
          </span>
        </div>
      </div>

      {/* Eagles watermark top right */}
      <div className={`absolute top-6 right-6 transition-all duration-500 delay-200 ${textVisible ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4"}`}>
        <div className="px-3 py-1.5 rounded-full bg-[#004c54]/80 border border-[#a5acaf]/40 backdrop-blur-sm">
          <span className="text-[#a5acaf] text-xs font-black uppercase tracking-widest">#11 WR</span>
        </div>
      </div>

      {/* Main caption text */}
      <div className="absolute bottom-16 left-0 right-0 px-8 text-center">
        <div
          className={`transition-all duration-700 ${captionVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <p className="text-[#a5acaf] text-base font-sans uppercase tracking-widest mb-2">
            7:00 AM — Game Week
          </p>
          <h2 className="text-white text-4xl md:text-6xl font-black uppercase leading-none text-balance">
            AJ Brown sits down<br />
            <span className="text-[#e8c84a]">for breakfast.</span>
          </h2>
          <p className="mt-4 text-white/60 text-lg font-sans italic">
            ...one grape. Half a cracker.
          </p>
          <p className="mt-1 text-white/40 text-sm font-sans">
            That&apos;s it. That&apos;s the whole thing.
          </p>
        </div>
      </div>

      {/* Swoosh accent */}
      <div className="absolute top-0 right-0 w-40 h-40 rounded-bl-full bg-[#004c54]/20 blur-2xl pointer-events-none" />
    </div>
  )
}
