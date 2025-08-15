"use client"

import { useState } from "react"

export default function HomePage() {
  const [showFireworks, setShowFireworks] = useState(false)

  const triggerFireworks = () => {
    setShowFireworks(true)
    setTimeout(() => setShowFireworks(false), 3000)
  }

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center gap-8 relative overflow-hidden">
      {/* 居中的END OUT文本 */}
      <div className="text-center">
        <h1 className="text-6xl font-bold text-foreground tracking-wider">END OUT</h1>
      </div>

      {/* 动态效果按钮 */}
      <button
        onClick={triggerFireworks}
        className="relative px-8 py-4 text-lg font-semibold bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 transform hover:scale-105 transition-all duration-300 animate-pulse hover:animate-none shadow-lg hover:shadow-xl rounded-md text-white"
      >
        <span className="relative z-10">点击看烟花 🎆</span>
        <div className="absolute inset-0 bg-gradient-to-r from-purple-400 to-pink-400 opacity-0 hover:opacity-20 transition-opacity duration-300 rounded-md"></div>
      </button>

      {/* 烟花特效 */}
      {showFireworks && (
        <div className="fixed inset-0 pointer-events-none z-50">
          {Array.from({ length: 20 }, (_, i) => (
            <div
              key={`yellow-${i}`}
              className="absolute w-2 h-2 bg-yellow-400 rounded-full animate-firework"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 2}s`,
                animationDuration: `${1 + Math.random() * 2}s`,
              }}
            />
          ))}
          {Array.from({ length: 15 }, (_, i) => (
            <div
              key={`red-${i}`}
              className="absolute w-3 h-3 bg-red-500 rounded-full animate-firework"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 2}s`,
                animationDuration: `${1.5 + Math.random() * 2}s`,
              }}
            />
          ))}
          {Array.from({ length: 15 }, (_, i) => (
            <div
              key={`blue-${i}`}
              className="absolute w-2 h-2 bg-blue-500 rounded-full animate-firework"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 2}s`,
                animationDuration: `${1.2 + Math.random() * 2}s`,
              }}
            />
          ))}
          {Array.from({ length: 10 }, (_, i) => (
            <div
              key={`green-${i}`}
              className="absolute w-4 h-4 bg-green-500 rounded-full animate-firework"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 2}s`,
                animationDuration: `${1.8 + Math.random() * 2}s`,
              }}
            />
          ))}
        </div>
      )}
    </div>
  )
}
