"use client"

import { useEffect, useState } from "react"
import Image from "next/image"

const PRACTICE_STEPS = [
  { time: "8:00 AM", label: "Warm-ups" },
  { time: "9:30 AM", label: "Route Running" },
  { time: "11:00 AM", label: "Red Zone Drills" },
  { time: "1:00 PM", label: "7-on-7s" },
  { time: "2:45 PM", label: "Full Pads" },
]

export default function Scene2Practice() {
  const [visible, setVisible] = useState(false)
  const [textVisible, setTextVisible] = useState(false)
  const [activeStep, setActiveStep] = useState(-1)
  const [exhaustedVisible, setExhaustedVisible] = useState(false)
  const [shake, setShake] = useState(false)

  useEffect(() => {
    const t1 = setTimeout(() => setVisible(true), 100)
    const t2 = setTimeout(() => setTextVisible(true), 600)

    const stepTimers = PRACTICE_STEPS.map((_, i) =>
      setTimeout(() => setActiveStep(i), 900 + i * 500)
    )

    const t3 = setTimeout(() => setExhaustedVisible(true), 900 + PRACTICE_STEPS.length * 500 + 300)
    const t4 = setTimeout(() => setShake(true), 900 + PRACTICE_STEPS.length * 500 + 600)

    return () => {
      clearTimeout(t1)
      clearTimeout(t2)
      stepTimers.forEach(clearTimeout)
      clearTimeout(t3)
      clearTimeout(t4)
    }
  }, [])

  return (
    <div className="relative w-full h-full overflow-hidden bg-[#0a0f0a]">
      {/* Background image */}
      <div
        className={`absolute inset-0 transition-all duration-700 ${visible ? "opacity-100" : "opacity-0"}`}
        style={{ animation: shake ? "practiceShake 0.4s ease-in-out" : undefined }}
      >
        <Image
          src="/images/scene2-practice-real.avif"
          alt="AJ Brown at a grueling practice"
          fill
          className="object-cover object-center"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0f0a] via-[#0a0f0a]/50 to-[#0a0f0a]/10" />
        {/* Heat shimmer overlay */}
        <div className="absolute inset-0 bg-orange-900/10" />
      </div>

      {/* Scene label */}
      <div className={`absolute top-6 left-6 transition-all duration-500 ${textVisible ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4"}`}>
        <div className="flex items-center gap-2">
          <div className="w-1.5 h-6 bg-[#e8c84a] rounded-full" />
          <span className="text-[#e8c84a] text-sm font-bold uppercase tracking-widest font-sans">
            Scene 2 — Practice
          </span>
        </div>
      </div>

      {/* Jersey badge */}
      <div className={`absolute top-6 right-6 transition-all duration-500 delay-100 ${textVisible ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4"}`}>
        <div className="bg-[#004c54]/80 border border-[#a5acaf]/30 rounded-lg px-3 py-1.5 text-center backdrop-blur-sm">
          <p className="text-[#a5acaf] text-[10px] font-black tracking-widest">A.J. BROWN</p>
          <p className="text-white font-black text-xl leading-none">#11</p>
          <p className="text-[#a5acaf] text-[10px] tracking-widest">WR · PHI</p>
        </div>
      </div>

      {/* Practice drill list */}
      <div className={`absolute top-16 left-6 right-6 transition-all duration-500 delay-300 ${textVisible ? "opacity-100" : "opacity-0"}`}>
        <div className="flex flex-col gap-1.5 max-w-xs">
          {PRACTICE_STEPS.map((step, i) => (
            <div
              key={step.time}
              className={`flex items-center gap-3 transition-all duration-400 ${
                i <= activeStep ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-4"
              }`}
            >
              <span className="text-white/40 text-xs font-mono w-16">{step.time}</span>
              <div className={`w-2 h-2 rounded-full flex-shrink-0 ${i <= activeStep ? "bg-[#e8c84a]" : "bg-white/20"}`} />
              <span className={`text-sm font-semibold uppercase tracking-wide ${i <= activeStep ? "text-white" : "text-white/30"}`}>
                {step.label}
              </span>
              {i <= activeStep && (
                <span className="text-[#e8c84a] text-xs">✓</span>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Main caption */}
      <div className="absolute bottom-16 left-0 right-0 px-8 text-center">
        <div className={`transition-all duration-700 ${textVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <h2 className="text-white text-4xl md:text-6xl font-black uppercase leading-none text-balance">
            6 hours.<br />
            <span className="text-[#e8c84a]">Zero fuel.</span>
          </h2>
        </div>
        <div className={`mt-3 transition-all duration-700 delay-200 ${exhaustedVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}>
          <p className="text-white/70 text-lg font-sans italic">
            &quot;My stomach is literally screaming.&quot;
          </p>
          <p className="text-white/40 text-sm mt-1 font-sans">— AJ Brown, probably</p>
        </div>
      </div>

      <style>{`
        @keyframes practiceShake {
          0%, 100% { transform: translate(0, 0); }
          20% { transform: translate(-3px, 2px); }
          40% { transform: translate(3px, -2px); }
          60% { transform: translate(-2px, -2px); }
          80% { transform: translate(2px, 1px); }
        }
      `}</style>
    </div>
  )
}
