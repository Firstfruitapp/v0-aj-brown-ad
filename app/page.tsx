"use client"

import { useEffect, useState, useRef } from "react"
import Scene1Breakfast from "@/components/scenes/scene1-breakfast"
import Scene2Practice from "@/components/scenes/scene2-practice"
import Scene3Canes from "@/components/scenes/scene3-canes"
import Scene4Eating from "@/components/scenes/scene4-eating"
import Scene5Logo from "@/components/scenes/scene5-logo"
import Scene6Promo from "@/components/scenes/scene6-promo"

const SCENES = [
  { id: 1, label: "Breakfast",  duration: 5000 },
  { id: 2, label: "Practice",   duration: 6000 },
  { id: 3, label: "Cane's",     duration: 6500 },
  { id: 4, label: "The Meal",   duration: 5000 },
  { id: 5, label: "The Logo",   duration: 4000 },
  { id: 6, label: "Promo",      duration: 99999 },
]

export default function AdPage() {
  const [currentScene, setCurrentScene] = useState(0)
  const [transitioning, setTransitioning] = useState(false)
  const [started, setStarted] = useState(false)
  const [elapsed, setElapsed] = useState(0)
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)

  const startAd = () => {
    setStarted(true)
    setCurrentScene(0)
    setElapsed(0)
  }

  const replayAd = () => {
    setTransitioning(true)
    setTimeout(() => {
      setCurrentScene(0)
      setElapsed(0)
      setTransitioning(false)
    }, 400)
  }

  const goToScene = (index: number) => {
    if (index >= SCENES.length) return
    if (timerRef.current) clearTimeout(timerRef.current)
    if (intervalRef.current) clearInterval(intervalRef.current)
    setTransitioning(true)
    setTimeout(() => {
      setCurrentScene(index)
      setElapsed(0)
      setTransitioning(false)
    }, 350)
  }

  useEffect(() => {
    if (!started) return
    if (currentScene >= SCENES.length - 1) return

    if (intervalRef.current) clearInterval(intervalRef.current)
    if (timerRef.current) clearTimeout(timerRef.current)

    setElapsed(0)
    const scene = SCENES[currentScene]

    intervalRef.current = setInterval(() => {
      setElapsed((e) => e + 50)
    }, 50)

    timerRef.current = setTimeout(() => {
      goToScene(currentScene + 1)
    }, scene.duration)

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current)
      if (intervalRef.current) clearInterval(intervalRef.current)
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentScene, started])

  const isLastScene = currentScene === SCENES.length - 1
  const progress = started && !isLastScene
    ? Math.min((elapsed / SCENES[currentScene].duration) * 100, 100)
    : isLastScene ? 100 : 0

  return (
    <main className="relative w-full h-screen overflow-hidden bg-[#0a0a0a] flex flex-col items-center justify-center">

      {/* ── Scene viewport ── */}
      <div className="relative w-full h-full">

        {/* Scene content with fade transition */}
        <div
          className="absolute inset-0 transition-opacity"
          style={{ transitionDuration: "350ms", opacity: transitioning ? 0 : 1 }}
        >
          {!started && <IntroScreen onStart={startAd} />}
          {started && currentScene === 0 && <Scene1Breakfast />}
          {started && currentScene === 1 && <Scene2Practice />}
          {started && currentScene === 2 && <Scene3Canes />}
          {started && currentScene === 3 && <Scene4Eating />}
          {started && currentScene === 4 && <Scene5Logo />}
          {started && currentScene === 5 && <Scene6Promo />}
        </div>

        {/* ── Progress bar ── */}
        {started && !isLastScene && (
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/10 z-50">
            <div
              className="h-full transition-none"
              style={{ width: `${progress}%`, backgroundColor: "#e8c84a" }}
            />
          </div>
        )}

        {/* ── Scene nav dots ── */}
        {started && (
          <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex items-center gap-2.5 z-50">
            {SCENES.map((s, i) => (
              <button
                key={s.id}
                onClick={() => goToScene(i)}
                aria-label={`Go to scene: ${s.label}`}
                title={s.label}
                className="transition-all duration-300"
                style={{
                  width: currentScene === i ? "24px" : "8px",
                  height: "8px",
                  borderRadius: "4px",
                  backgroundColor: currentScene === i ? "#e8c84a" : "rgba(255,255,255,0.35)",
                }}
              />
            ))}
          </div>
        )}

        {/* ── Replay button on final scene ── */}
        {started && isLastScene && (
          <button
            onClick={replayAd}
            className="absolute top-5 right-5 z-50 flex items-center gap-2 px-4 py-2 rounded-full font-black text-sm uppercase tracking-widest transition-all duration-200 hover:scale-105 active:scale-95 border-2"
            style={{ backgroundColor: "#e8c84a", color: "#b5121b", borderColor: "#b5121b" }}
          >
            ↺ Replay
          </button>
        )}
      </div>
    </main>
  )
}

/* ── Intro splash screen ── */
function IntroScreen({ onStart }: { onStart: () => void }) {
  const [pulse, setPulse] = useState(false)
  useEffect(() => {
    const t = setTimeout(() => setPulse(true), 400)
    return () => clearTimeout(t)
  }, [])

  return (
    <div className="relative w-full h-full flex flex-col items-center justify-center overflow-hidden bg-[#070d08]">

      {/* Dot grid */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.07]"
        style={{ backgroundImage: "radial-gradient(circle,#fff 1px,transparent 1px)", backgroundSize: "20px 20px" }}
      />

      {/* Eagles glow left */}
      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-80 h-80 rounded-full bg-[#004c54]/35 blur-3xl pointer-events-none" />
      {/* Cane's glow right */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-80 h-80 rounded-full bg-[#b5121b]/35 blur-3xl pointer-events-none" />

      <div
        className="relative z-10 flex flex-col items-center gap-7 px-8 text-center transition-all duration-700"
        style={{ opacity: pulse ? 1 : 0, transform: pulse ? "translateY(0)" : "translateY(20px)" }}
      >
        {/* Dual-brand badge */}
        <div className="flex items-center gap-4">
          <div className="flex flex-col items-center gap-1">
            <div className="w-14 h-14 rounded-full bg-[#004c54] flex items-center justify-center border-2 border-[#a5acaf] shadow-lg shadow-[#004c54]/50">
              <span className="text-[#a5acaf] text-sm font-black tracking-tighter">PHI</span>
            </div>
            <span className="text-[#a5acaf] text-[10px] font-mono tracking-widest">EAGLES</span>
          </div>
          <span className="text-white/30 text-3xl font-thin">×</span>
          <div className="flex flex-col items-center gap-1">
            <div className="w-14 h-14 rounded-full bg-[#b5121b] flex items-center justify-center border-2 border-[#e8c84a] shadow-lg shadow-[#b5121b]/50">
              <span className="text-[#e8c84a] font-black text-sm tracking-tighter">RC</span>
            </div>
            <span className="text-[#e8c84a] text-[10px] font-mono tracking-widest">CANE&apos;S</span>
          </div>
        </div>

        {/* Title */}
        <div>
          <p className="text-[#a5acaf] text-xs font-mono tracking-[0.3em] uppercase mb-3">A Sponsored Ad</p>
          <h1 className="text-white text-5xl md:text-7xl font-black uppercase leading-tight tracking-tight text-balance">
            AJ Brown<br />
            <span style={{ color: "#e8c84a" }}>× Cane&apos;s</span>
          </h1>
        </div>

        {/* Subtitle */}
        <p className="text-white/55 text-base md:text-lg max-w-sm text-balance leading-relaxed">
          One tiny breakfast. One brutal practice. One legendary order.{" "}
          <span className="text-white font-semibold">The Phil-Cane Chicken Cheesesteak Meal.</span>
        </p>

        {/* CTA button */}
        <button
          onClick={onStart}
          className="group mt-1 flex items-center gap-3 px-10 py-4 rounded-full font-black text-lg uppercase tracking-widest transition-all duration-200 hover:scale-105 active:scale-95"
          style={{
            backgroundColor: "#b5121b",
            color: "#fff",
            border: "2.5px solid #e8c84a",
            boxShadow: "0 0 40px rgba(181,18,27,0.45)",
          }}
        >
          <span className="inline-block transition-transform group-hover:scale-110">▶</span>
          Watch the Ad
        </button>

        {/* 6 scene pills */}
        <div className="flex flex-wrap justify-center gap-2 mt-1">
          {["Breakfast", "Practice", "Cane's", "The Meal", "Logo Reveal", "Promo"].map((label) => (
            <span
              key={label}
              className="text-white/30 text-[10px] font-mono uppercase tracking-wider border border-white/10 rounded-full px-2.5 py-0.5"
            >
              {label}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
