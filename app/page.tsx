"use client"

import { useEffect, useState, useRef } from "react"
import Scene1Breakfast from "@/components/scenes/scene1-breakfast"
import Scene2Practice from "@/components/scenes/scene2-practice"
import Scene3Canes from "@/components/scenes/scene3-canes"
import Scene4Eating from "@/components/scenes/scene4-eating"
import Scene5Logo from "@/components/scenes/scene5-logo"

const SCENES = [
  { id: 1, duration: 4500 },
  { id: 2, duration: 5500 },
  { id: 3, duration: 5000 },
  { id: 4, duration: 4500 },
  { id: 5, duration: 99999 }, // final scene stays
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

  const goToScene = (index: number) => {
    if (index >= SCENES.length) return
    setTransitioning(true)
    setTimeout(() => {
      setCurrentScene(index)
      setElapsed(0)
      setTransitioning(false)
    }, 400)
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
  }, [currentScene, started])

  const progress = started && currentScene < SCENES.length - 1
    ? Math.min((elapsed / SCENES[currentScene].duration) * 100, 100)
    : currentScene === SCENES.length - 1 ? 100 : 0

  return (
    <main className="relative w-full h-screen overflow-hidden bg-[#0a0a0a] flex items-center justify-center">
      {/* Scene Layers */}
      <div
        className={`absolute inset-0 transition-opacity duration-400 ${transitioning ? "opacity-0" : "opacity-100"}`}
      >
        {!started && <IntroScreen onStart={startAd} />}
        {started && currentScene === 0 && <Scene1Breakfast />}
        {started && currentScene === 1 && <Scene2Practice />}
        {started && currentScene === 2 && <Scene3Canes />}
        {started && currentScene === 3 && <Scene4Eating />}
        {started && currentScene === 4 && <Scene5Logo />}
      </div>

      {/* Scene Progress Bar */}
      {started && currentScene < SCENES.length - 1 && (
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/20 z-50">
          <div
            className="h-full bg-[#e8c84a] transition-none"
            style={{ width: `${progress}%` }}
          />
        </div>
      )}

      {/* Scene Nav Dots */}
      {started && (
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-50">
          {SCENES.map((s, i) => (
            <button
              key={s.id}
              onClick={() => goToScene(i)}
              aria-label={`Go to scene ${i + 1}`}
              className={`w-2.5 h-2.5 rounded-full transition-all duration-300 border border-white/40 ${
                currentScene === i ? "bg-[#e8c84a] scale-125 border-[#e8c84a]" : "bg-white/30"
              }`}
            />
          ))}
        </div>
      )}
    </main>
  )
}

function IntroScreen({ onStart }: { onStart: () => void }) {
  return (
    <div className="relative w-full h-full flex flex-col items-center justify-center bg-[#0a0a0a] overflow-hidden">
      {/* Background texture */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_#1a1a1a_0%,_#0a0a0a_70%)]" />

      {/* Eagles green glow left */}
      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-64 h-64 rounded-full bg-[#004c54]/30 blur-3xl" />
      {/* Cane's red glow right */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-64 h-64 rounded-full bg-[#b5121b]/30 blur-3xl" />

      <div className="relative z-10 flex flex-col items-center gap-6 px-6 text-center">
        {/* Brand badge */}
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-[#004c54] flex items-center justify-center border-2 border-[#a5acaf]">
            <span className="text-2xl font-black text-[#a5acaf]">PHI</span>
          </div>
          <span className="text-white/60 text-2xl font-bold">×</span>
          <div className="w-12 h-12 rounded-full bg-[#b5121b] flex items-center justify-center border-2 border-[#e8c84a]">
            <span className="text-xl font-black text-[#e8c84a]">RC</span>
          </div>
        </div>

        <h1 className="text-5xl md:text-7xl font-black text-white leading-tight text-balance uppercase tracking-tight">
          AJ Brown<br />
          <span className="text-[#e8c84a]">x Cane&apos;s</span>
        </h1>

        <p className="text-white/60 text-lg max-w-sm text-balance font-sans">
          From the practice field to the register — fueled by the{" "}
          <span className="text-[#e8c84a] font-semibold">Phil-Cane Chicken Cheesesteak Meal</span>
        </p>

        <button
          onClick={onStart}
          className="mt-2 px-10 py-4 bg-[#b5121b] hover:bg-[#d4161f] text-white font-black text-xl uppercase tracking-widest rounded-full transition-all duration-200 hover:scale-105 active:scale-95 shadow-lg shadow-[#b5121b]/40 border-2 border-[#e8c84a]"
        >
          Watch the Ad ▶
        </button>
      </div>
    </div>
  )
}
