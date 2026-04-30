"use client"

import { useEffect, useState } from "react"
import Image from "next/image"

export default function Scene1Breakfast() {
  const [imgIn, setImgIn] = useState(false)
  const [textIn, setTextIn] = useState(false)
  const [captionIn, setCaptionIn] = useState(false)

  useEffect(() => {
    const t1 = setTimeout(() => setImgIn(true), 80)
    const t2 = setTimeout(() => setTextIn(true), 600)
    const t3 = setTimeout(() => setCaptionIn(true), 1500)
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3) }
  }, [])

  return (
    <div className="relative w-full h-full overflow-hidden bg-[#0d1a0e]">

      {/* BG image */}
      <div
        className="absolute inset-0 transition-all duration-700"
        style={{ opacity: imgIn ? 1 : 0, transform: imgIn ? "scale(1)" : "scale(1.05)" }}
      >
        <Image
          src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Gemini_Generated_Image_wz3oqtwz3oqtwz3o-dQxEBNxqsNPla9tvC70trBqVPrMTqR.png"
          alt="AJ Brown eating a tiny breakfast"
          fill
          className="object-cover object-center"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0d1a0e] via-[#0d1a0e]/50 to-transparent" />
      </div>

      {/* Halftone overlay */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.06]"
        style={{ backgroundImage: "radial-gradient(circle,#fff 1px,transparent 1px)", backgroundSize: "14px 14px" }}
      />

      {/* Top labels */}
      <div
        className="absolute top-6 left-6 transition-all duration-500"
        style={{ opacity: textIn ? 1 : 0, transform: textIn ? "translateY(0)" : "translateY(-10px)" }}
      >
        <div className="flex items-center gap-2">
          <div className="w-1 h-5 rounded-full bg-[#004c54]" />
          <span className="text-[#a5acaf] text-xs font-bold uppercase tracking-[0.2em]">Scene 1 · Pre-Practice</span>
        </div>
      </div>

      <div
        className="absolute top-6 right-6 transition-all duration-500 delay-100"
        style={{ opacity: textIn ? 1 : 0, transform: textIn ? "translateY(0)" : "translateY(-10px)" }}
      >
        <div className="bg-[#004c54]/80 border border-[#a5acaf]/30 rounded-lg px-3 py-1.5 text-center backdrop-blur-sm">
          <p className="text-[#a5acaf] text-[10px] font-black tracking-widest">A.J. BROWN</p>
          <p className="text-white font-black text-xl leading-none">#11</p>
          <p className="text-[#a5acaf] text-[10px] tracking-widest">WR · PHI</p>
        </div>
      </div>

      {/* Bottom text block */}
      <div className="absolute bottom-12 left-0 right-0 px-8 text-center">
        <div
          className="transition-all duration-700"
          style={{ opacity: captionIn ? 1 : 0, transform: captionIn ? "translateY(0)" : "translateY(20px)" }}
        >
          <p className="text-[#a5acaf] text-xs font-mono uppercase tracking-[0.25em] mb-3">7:00 AM · Game Week</p>
          <h2 className="text-white text-4xl md:text-6xl font-black uppercase leading-none text-balance">
            AJ Brown sits down<br />
            <span className="text-[#e8c84a]">for breakfast.</span>
          </h2>
          {/* Comic-style speech bubble */}
          <div className="mt-5 inline-block relative">
            <div className="bg-white text-black rounded-2xl rounded-bl-none px-5 py-3 shadow-xl">
              <p className="font-black text-lg md:text-xl">&ldquo;...That&apos;s it? One grape?&rdquo;</p>
            </div>
            <div
              className="absolute -bottom-2 left-4 w-0 h-0"
              style={{
                borderLeft: "8px solid transparent",
                borderRight: "8px solid transparent",
                borderTop: "10px solid white",
              }}
            />
          </div>
          <p className="mt-5 text-white/40 text-sm font-mono italic">
            One cracker. Half a grape. Thimble of coffee. 🍇
          </p>
        </div>
      </div>

      {/* Eagles glow */}
      <div className="absolute top-0 right-0 w-48 h-48 rounded-full bg-[#004c54]/20 blur-3xl pointer-events-none" />
    </div>
  )
}
