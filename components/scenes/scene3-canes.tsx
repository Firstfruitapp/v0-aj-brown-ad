"use client"

import { useEffect, useState } from "react"
import Image from "next/image"

export default function Scene3Canes() {
  const [visible, setVisible] = useState(false)
  const [labelVisible, setLabelVisible] = useState(false)
  const [bubbleVisible, setBubbleVisible] = useState(false)
  const [orderVisible, setOrderVisible] = useState(false)
  const [typedText, setTypedText] = useState("")
  const fullText = "Phil-Cane Chicken Cheesesteak Meal"

  useEffect(() => {
    const t1 = setTimeout(() => setVisible(true), 100)
    const t2 = setTimeout(() => setLabelVisible(true), 600)
    const t3 = setTimeout(() => setBubbleVisible(true), 1400)
    const t4 = setTimeout(() => setOrderVisible(true), 2400)

    // Typewriter for meal name — starts after 2.7s, types at 60ms per char
    let i = 0
    const typeTimeout = setTimeout(() => {
      const typeInterval = setInterval(() => {
        i++
        setTypedText(fullText.slice(0, i))
        if (i >= fullText.length) clearInterval(typeInterval)
      }, 60)
      // store so we can clean up
      ;(typeTimeout as unknown as { _inner: ReturnType<typeof setInterval> })._inner = typeInterval
    }, 2700)

    return () => {
      clearTimeout(t1)
      clearTimeout(t2)
      clearTimeout(t3)
      clearTimeout(t4)
      clearTimeout(typeTimeout)
    }
  }, [])

  return (
    <div className="relative w-full h-full overflow-hidden bg-[#1a0a0a]">
      {/* Background */}
      <div className={`absolute inset-0 transition-all duration-700 ${visible ? "opacity-100" : "opacity-0"}`}>
        <Image
          src="/images/scene3-canes-real.png"
          alt="AJ Brown at Raising Cane's register"
          fill
          className="object-cover object-center"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1a0a0a] via-[#1a0a0a]/30 to-transparent" />
        {/* Cane's red tint */}
        <div className="absolute inset-0 bg-[#b5121b]/10" />
      </div>

      {/* Scene label */}
      <div className={`absolute top-6 left-6 transition-all duration-500 ${labelVisible ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4"}`}>
        <div className="flex items-center gap-2">
          <div className="w-1.5 h-6 bg-[#b5121b] rounded-full" />
          <span className="text-[#e8c84a] text-sm font-bold uppercase tracking-widest font-sans">
            Scene 3 — Raising Cane&apos;s
          </span>
        </div>
      </div>

      {/* "AO" speech bubble */}
      <div className={`absolute top-1/4 left-1/2 -translate-x-1/2 transition-all duration-500 ${bubbleVisible ? "opacity-100 scale-100" : "opacity-0 scale-75"}`}>
        <div className="relative bg-white rounded-2xl px-8 py-4 shadow-2xl border-4 border-[#b5121b]">
          <p className="text-[#b5121b] text-5xl font-black tracking-widest text-center" style={{ fontFamily: "Impact, sans-serif" }}>
            &quot;AO!&quot;
          </p>
          {/* Bubble tail */}
          <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-0 h-0 border-l-[12px] border-r-[12px] border-t-[16px] border-l-transparent border-r-transparent border-t-[#b5121b]" />
        </div>
      </div>

      {/* Order box */}
      <div className="absolute bottom-16 left-0 right-0 px-6">
        <div className={`transition-all duration-700 ${orderVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <div className="bg-[#1a0a0a]/90 backdrop-blur-sm border border-[#e8c84a]/30 rounded-2xl p-5 max-w-lg mx-auto text-center shadow-2xl">
            <p className="text-[#e8c84a] text-xs font-bold uppercase tracking-widest mb-2 font-sans">
              AJ Steps up to the register and says...
            </p>
            <p className="text-white/70 text-base font-sans mb-3 italic">
              &quot;Let me get the...&quot;
            </p>
            <div className="bg-[#b5121b] rounded-xl px-4 py-3 inline-block min-h-[52px] flex items-center justify-center">
              <p className="text-[#e8c84a] text-xl md:text-2xl font-black uppercase tracking-wide text-center leading-tight">
                {typedText}
                <span className="animate-pulse">|</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
