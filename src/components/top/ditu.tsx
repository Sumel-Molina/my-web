"use client"

import type React from "react"
import { useEffect, useRef, useState } from "react"

interface City {
  name: string
  lat: number
  lng: number
  isCurrent?: boolean
}

const cities: City[] = [
  { name: "武汉", lat: 30.5928, lng: 114.3055 },
  { name: "天门", lat: 30.6531, lng: 113.1668 },
  { name: "孝感", lat: 30.9264, lng: 113.9269 },
  { name: "深圳", lat: 22.5431, lng: 114.0579, isCurrent: true },
]

export default function Globe() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [rotation, setRotation] = useState({ x: 0, y: 0 })
  const [isDragging, setIsDragging] = useState(false)
  const [lastMouse, setLastMouse] = useState({ x: 0, y: 0 })
  const [zoom, setZoom] = useState(1)
  const [hoveredCity, setHoveredCity] = useState<string | null>(null)
  const [animationTime, setAnimationTime] = useState(0)

  // 将经纬度转换为3D坐标
  const latLngToXYZ = (lat: number, lng: number, radius: number) => {
    const phi = (90 - lat) * (Math.PI / 180)
    const theta = (lng + 180) * (Math.PI / 180)

    return {
      x: -(radius * Math.sin(phi) * Math.cos(theta)),
      y: radius * Math.cos(phi),
      z: radius * Math.sin(phi) * Math.sin(theta),
    }
  }

  const continents = [
    // 中国详细轮廓
    { lat: 53.5, lng: 124 },
    { lat: 50, lng: 127 },
    { lat: 45, lng: 135 },
    { lat: 40, lng: 124 },
    { lat: 35, lng: 119 },
    { lat: 31, lng: 121 },
    { lat: 25, lng: 118 },
    { lat: 22, lng: 114 },
    { lat: 18, lng: 109 },
    { lat: 25, lng: 102 },
    { lat: 28, lng: 86 },
    { lat: 35, lng: 78 },
    { lat: 42, lng: 80 },
    { lat: 48, lng: 87 },
    { lat: 50, lng: 119 },

    // 亚洲其他地区
    { lat: 70, lng: 100 },
    { lat: 60, lng: 150 },
    { lat: 35, lng: 139 },
    { lat: 37, lng: 127 },
    { lat: 14, lng: 121 },
    { lat: 1, lng: 104 },
    { lat: 28, lng: 77 },
    { lat: 21, lng: 79 },
    { lat: 13, lng: 100 },

    // 欧洲
    { lat: 71, lng: 25 },
    { lat: 60, lng: 10 },
    { lat: 55, lng: 37 },
    { lat: 52, lng: 13 },
    { lat: 48, lng: 2 },
    { lat: 41, lng: 12 },
    { lat: 40, lng: -4 },
    { lat: 38, lng: 23 },
    { lat: 60, lng: 30 },

    // 非洲
    { lat: 37, lng: 10 },
    { lat: 30, lng: 31 },
    { lat: 15, lng: 32 },
    { lat: 0, lng: 25 },
    { lat: -15, lng: 28 },
    { lat: -26, lng: 28 },
    { lat: -34, lng: 18 },
    { lat: -22, lng: 17 },
    { lat: 12, lng: -17 },

    // 北美洲
    { lat: 71, lng: -156 },
    { lat: 60, lng: -135 },
    { lat: 49, lng: -123 },
    { lat: 45, lng: -75 },
    { lat: 40, lng: -74 },
    { lat: 25, lng: -80 },
    { lat: 19, lng: -99 },
    { lat: 32, lng: -117 },
    { lat: 37, lng: -122 },

    // 南美洲
    { lat: 12, lng: -77 },
    { lat: 0, lng: -78 },
    { lat: -15, lng: -48 },
    { lat: -23, lng: -43 },
    { lat: -34, lng: -58 },
    { lat: -33, lng: -70 },
    { lat: -54, lng: -68 },
    { lat: -12, lng: -77 },

    // 澳洲
    { lat: -12, lng: 131 },
    { lat: -25, lng: 134 },
    { lat: -37, lng: 145 },
    { lat: -31, lng: 116 },
    { lat: -35, lng: 149 },
  ]

  const getCityAtPosition = (mouseX: number, mouseY: number) => {
    const canvas = canvasRef.current
    if (!canvas) return null

    const rect = canvas.getBoundingClientRect()
    const x = mouseX - rect.left
    const y = mouseY - rect.top
    const centerX = canvas.width / 2
    const centerY = canvas.height / 2
    const radius = (Math.min(centerX, centerY) - 20) * zoom

    for (const city of cities) {
      const point = latLngToXYZ(city.lat, city.lng, radius)

      const rotatedX = point.x * Math.cos(rotation.y) - point.z * Math.sin(rotation.y)
      const rotatedZ = point.x * Math.sin(rotation.y) + point.z * Math.cos(rotation.y)
      const rotatedY = point.y * Math.cos(rotation.x) - rotatedZ * Math.sin(rotation.x)
      const finalZ = point.y * Math.sin(rotation.x) + rotatedZ * Math.cos(rotation.x)

      if (finalZ > 0) {
        const screenX = centerX + rotatedX
        const screenY = centerY - rotatedY

        const distance = Math.sqrt((x - screenX) ** 2 + (y - screenY) ** 2)
        if (distance < 20) {
          return city.name
        }
      }
    }
    return null
  }

  // 绘制地球
  const drawGlobe = () => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const centerX = canvas.width / 2
    const centerY = canvas.height / 2
    const radius = (Math.min(centerX, centerY) - 30) * zoom

    // 清空画布
    ctx.clearRect(0, 0, canvas.width, canvas.height)

    const atmosphereGradient = ctx.createRadialGradient(centerX, centerY, radius, centerX, centerY, radius + 15)
    atmosphereGradient.addColorStop(0, "rgba(135, 206, 235, 0.3)")
    atmosphereGradient.addColorStop(1, "rgba(135, 206, 235, 0)")

    ctx.fillStyle = atmosphereGradient
    ctx.beginPath()
    ctx.arc(centerX, centerY, radius + 15, 0, 2 * Math.PI)
    ctx.fill()

    const oceanGradient = ctx.createRadialGradient(
      centerX - radius * 0.3,
      centerY - radius * 0.3,
      0,
      centerX,
      centerY,
      radius,
    )
    oceanGradient.addColorStop(0, "#4fc3f7")
    oceanGradient.addColorStop(0.3, "#29b6f6")
    oceanGradient.addColorStop(0.6, "#0288d1")
    oceanGradient.addColorStop(0.8, "#0277bd")
    oceanGradient.addColorStop(1, "#01579b")

    ctx.fillStyle = oceanGradient
    ctx.beginPath()
    ctx.arc(centerX, centerY, radius, 0, 2 * Math.PI)
    ctx.fill()

    const shadowGradient = ctx.createRadialGradient(
      centerX + radius * 0.4,
      centerY + radius * 0.2,
      0,
      centerX + radius * 0.4,
      centerY + radius * 0.2,
      radius * 1.2,
    )
    shadowGradient.addColorStop(0, "rgba(0, 0, 0, 0)")
    shadowGradient.addColorStop(0.5, "rgba(0, 0, 0, 0.2)")
    shadowGradient.addColorStop(0.8, "rgba(0, 0, 0, 0.4)")
    shadowGradient.addColorStop(1, "rgba(0, 0, 0, 0.7)")

    ctx.fillStyle = shadowGradient
    ctx.beginPath()
    ctx.arc(centerX, centerY, radius, 0, 2 * Math.PI)
    ctx.fill()

    ctx.fillStyle = "rgba(76, 175, 80, 0.8)"
    ctx.strokeStyle = "rgba(56, 142, 60, 0.9)"
    ctx.lineWidth = 1.5

    continents.forEach((continent) => {
      const point = latLngToXYZ(continent.lat, continent.lng, radius)

      const rotatedX = point.x * Math.cos(rotation.y) - point.z * Math.sin(rotation.y)
      const rotatedZ = point.x * Math.sin(rotation.y) + point.z * Math.cos(rotation.y)
      const rotatedY = point.y * Math.cos(rotation.x) - rotatedZ * Math.sin(rotation.x)
      const finalZ = point.y * Math.sin(rotation.x) + rotatedZ * Math.cos(rotation.x)

      if (finalZ > 0) {
        const screenX = centerX + rotatedX
        const screenY = centerY - rotatedY

        ctx.beginPath()
        ctx.arc(screenX, screenY, 4, 0, 2 * Math.PI)
        ctx.fill()
        ctx.stroke()
      }
    })

    ctx.strokeStyle = "rgba(255, 255, 255, 0.12)"
    ctx.lineWidth = 0.8

    // 经线
    for (let lng = -180; lng <= 180; lng += 10) {
      ctx.beginPath()
      let firstPoint = true
      for (let lat = -90; lat <= 90; lat += 1) {
        const point = latLngToXYZ(lat, lng, radius)

        const rotatedX = point.x * Math.cos(rotation.y) - point.z * Math.sin(rotation.y)
        const rotatedZ = point.x * Math.sin(rotation.y) + point.z * Math.cos(rotation.y)
        const rotatedY = point.y * Math.cos(rotation.x) - rotatedZ * Math.sin(rotation.x)
        const finalZ = point.y * Math.sin(rotation.x) + rotatedZ * Math.cos(rotation.x)

        if (finalZ > 0) {
          const screenX = centerX + rotatedX
          const screenY = centerY - rotatedY

          if (firstPoint) {
            ctx.moveTo(screenX, screenY)
            firstPoint = false
          } else {
            ctx.lineTo(screenX, screenY)
          }
        } else {
          firstPoint = true
        }
      }
      ctx.stroke()
    }

    // 纬线
    for (let lat = -80; lat <= 80; lat += 10) {
      ctx.beginPath()
      let firstPoint = true
      for (let lng = -180; lng <= 180; lng += 1) {
        const point = latLngToXYZ(lat, lng, radius)

        const rotatedX = point.x * Math.cos(rotation.y) - point.z * Math.sin(rotation.y)
        const rotatedZ = point.x * Math.sin(rotation.y) + point.z * Math.cos(rotation.y)
        const rotatedY = point.y * Math.cos(rotation.x) - rotatedZ * Math.sin(rotation.x)
        const finalZ = point.y * Math.sin(rotation.x) + rotatedZ * Math.cos(rotation.x)

        if (finalZ > 0) {
          const screenX = centerX + rotatedX
          const screenY = centerY - rotatedY

          if (firstPoint) {
            ctx.moveTo(screenX, screenY)
            firstPoint = false
          } else {
            ctx.lineTo(screenX, screenY)
          }
        } else {
          firstPoint = true
        }
      }
      ctx.stroke()
    }

    cities.forEach((city) => {
      const point = latLngToXYZ(city.lat, city.lng, radius)

      const rotatedX = point.x * Math.cos(rotation.y) - point.z * Math.sin(rotation.y)
      const rotatedZ = point.x * Math.sin(rotation.y) + point.z * Math.cos(rotation.y)
      const rotatedY = point.y * Math.cos(rotation.x) - rotatedZ * Math.sin(rotation.x)
      const finalZ = point.y * Math.sin(rotation.x) + rotatedZ * Math.cos(rotation.x)

      if (finalZ > 0) {
        const screenX = centerX + rotatedX
        const screenY = centerY - rotatedY
        const isHovered = hoveredCity === city.name

        const pulseSize = city.isCurrent
          ? 25 + Math.sin(animationTime * 0.05) * 8
          : 20 + Math.sin(animationTime * 0.03) * 5

        if (city.isCurrent || isHovered) {
          const glowGradient = ctx.createRadialGradient(screenX, screenY, 0, screenX, screenY, pulseSize)
          glowGradient.addColorStop(0, city.isCurrent ? "rgba(16, 185, 129, 0.9)" : "rgba(239, 68, 68, 0.8)")
          glowGradient.addColorStop(0.5, city.isCurrent ? "rgba(16, 185, 129, 0.4)" : "rgba(239, 68, 68, 0.4)")
          glowGradient.addColorStop(1, "rgba(16, 185, 129, 0)")
          ctx.fillStyle = glowGradient
          ctx.beginPath()
          ctx.arc(screenX, screenY, pulseSize, 0, 2 * Math.PI)
          ctx.fill()
        }

        const dotSize = city.isCurrent ? 12 : 10

        // 外圈阴影
        ctx.fillStyle = "rgba(0, 0, 0, 0.3)"
        ctx.beginPath()
        ctx.arc(screenX + 2, screenY + 2, dotSize + 2, 0, 2 * Math.PI)
        ctx.fill()

        // 主体标记点
        const dotGradient = ctx.createRadialGradient(
          screenX - dotSize * 0.3,
          screenY - dotSize * 0.3,
          0,
          screenX,
          screenY,
          dotSize,
        )
        if (city.isCurrent) {
          dotGradient.addColorStop(0, "#34d399")
          dotGradient.addColorStop(1, "#059669")
        } else {
          dotGradient.addColorStop(0, "#f87171")
          dotGradient.addColorStop(1, "#dc2626")
        }

        ctx.fillStyle = dotGradient
        ctx.beginPath()
        ctx.arc(screenX, screenY, dotSize, 0, 2 * Math.PI)
        ctx.fill()

        // 外圈边框
        ctx.strokeStyle = city.isCurrent ? "#10b981" : "#ef4444"
        ctx.lineWidth = 3
        ctx.beginPath()
        ctx.arc(screenX, screenY, dotSize + 4, 0, 2 * Math.PI)
        ctx.stroke()

        ctx.fillStyle = "#ffffff"
        ctx.font = `bold ${isHovered ? "18px" : "16px"} -apple-system, BlinkMacSystemFont, sans-serif`
        ctx.textAlign = "center"
        ctx.shadowColor = "rgba(0, 0, 0, 0.9)"
        ctx.shadowBlur = 6
        ctx.shadowOffsetX = 1
        ctx.shadowOffsetY = 1
        ctx.fillText(city.name, screenX, screenY - 30)

        if (city.isCurrent) {
          ctx.fillStyle = "#10b981"
          ctx.font = "bold 14px -apple-system, BlinkMacSystemFont, sans-serif"
          ctx.fillText("📍 当前位置", screenX, screenY + 35)
        }

        ctx.shadowBlur = 0
        ctx.shadowOffsetX = 0
        ctx.shadowOffsetY = 0
      }
    })

    const highlightGradient = ctx.createRadialGradient(
      centerX - radius * 0.4,
      centerY - radius * 0.4,
      0,
      centerX - radius * 0.4,
      centerY - radius * 0.4,
      radius * 0.8,
    )
    highlightGradient.addColorStop(0, "rgba(255, 255, 255, 0.4)")
    highlightGradient.addColorStop(0.3, "rgba(255, 255, 255, 0.2)")
    highlightGradient.addColorStop(1, "rgba(255, 255, 255, 0)")

    ctx.fillStyle = highlightGradient
    ctx.beginPath()
    ctx.arc(centerX, centerY, radius, 0, 2 * Math.PI)
    ctx.fill()
  }

  // 鼠标事件处理
  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true)
    setLastMouse({ x: e.clientX, y: e.clientY })
  }

  const handleMouseMove = (e: React.MouseEvent) => {
    const cityAtPosition = getCityAtPosition(e.clientX, e.clientY)
    setHoveredCity(cityAtPosition)

    if (!isDragging) return

    const deltaX = e.clientX - lastMouse.x
    const deltaY = e.clientY - lastMouse.y

    setRotation((prev) => ({
      x: Math.max(-Math.PI / 2, Math.min(Math.PI / 2, prev.x + deltaY * 0.01)),
      y: prev.y + deltaX * 0.01,
    }))

    setLastMouse({ x: e.clientX, y: e.clientY })
  }

  const handleMouseUp = () => {
    setIsDragging(false)
  }

  const handleWheel = (e: React.WheelEvent) => {
    e.preventDefault()
    const zoomFactor = e.deltaY > 0 ? 0.9 : 1.1
    setZoom((prev) => Math.max(0.3, Math.min(4, prev * zoomFactor)))
  }

  useEffect(() => {
    const interval = setInterval(() => {
      setAnimationTime((prev) => prev + 1)
      if (!isDragging) {
        setRotation((prev) => ({
          ...prev,
          y: prev.y + 0.002,
        }))
      }
    }, 16) // 60fps

    return () => clearInterval(interval)
  }, [isDragging])

  // 绘制地球
  useEffect(() => {
    drawGlobe()
  }, [rotation, zoom, hoveredCity, animationTime])

  // 设置画布大小
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const resizeCanvas = () => {
      const container = canvas.parentElement
      if (container) {
        const dpr = window.devicePixelRatio || 1
        canvas.width = container.clientWidth * dpr
        canvas.height = container.clientHeight * dpr
        canvas.style.width = container.clientWidth + "px"
        canvas.style.height = container.clientHeight + "px"

        const ctx = canvas.getContext("2d")
        if (ctx) {
          ctx.scale(dpr, dpr)
        }

        drawGlobe()
      }
    }

    resizeCanvas()
    window.addEventListener("resize", resizeCanvas)
    return () => window.removeEventListener("resize", resizeCanvas)
  }, [])

  return (
    <div className="w-full h-full min-h-[700px] relative bg-gradient-to-br from-slate-900 via-slate-800 to-indigo-900 rounded-xl overflow-hidden shadow-2xl">
      <canvas
        ref={canvasRef}
        className="w-full h-full cursor-grab active:cursor-grabbing"
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        onWheel={handleWheel}
      />

      <div className="absolute top-6 left-6 bg-black/70 backdrop-blur-xl rounded-2xl p-5 text-white border border-white/20 shadow-2xl">
        <h3 className="font-bold mb-4 text-xl bg-gradient-to-r from-blue-400 to-emerald-400 bg-clip-text text-transparent">
          🌍 我的足迹地图
        </h3>
        <div className="space-y-3 text-sm">
          <div className="flex items-center gap-3">
            <div className="w-5 h-5 bg-gradient-to-r from-red-400 to-red-600 rounded-full shadow-lg shadow-red-500/50 animate-pulse"></div>
            <span className="font-medium">去过的地方</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-5 h-5 bg-gradient-to-r from-green-400 to-green-600 rounded-full shadow-lg shadow-green-500/50 animate-pulse"></div>
            <span className="font-medium">当前位置</span>
          </div>
        </div>
        <div className="mt-5 pt-4 border-t border-white/30">
          <p className="text-xs opacity-80 mb-1">🖱️ 拖拽旋转地球</p>
          <p className="text-xs opacity-80 mb-1">🔍 滚轮缩放视图</p>
          <p className="text-xs opacity-80 mb-2">👆 悬停查看详情</p>
          <div className="bg-white/10 rounded-lg px-3 py-2">
            <p className="text-xs font-mono">缩放: {(zoom * 100).toFixed(0)}%</p>
          </div>
        </div>
      </div>

      {hoveredCity && (
        <div className="absolute top-6 right-6 bg-black/70 backdrop-blur-xl rounded-2xl p-4 text-white border border-white/20 shadow-2xl transform transition-all duration-200">
          <div className="flex items-center gap-3">
            <div
              className={`w-4 h-4 rounded-full shadow-lg ${
                cities.find((c) => c.name === hoveredCity)?.isCurrent
                  ? "bg-gradient-to-r from-green-400 to-green-600 shadow-green-500/50"
                  : "bg-gradient-to-r from-red-400 to-red-600 shadow-red-500/50"
              }`}
            ></div>
            <p className="font-bold text-lg">{hoveredCity}</p>
          </div>
          {cities.find((c) => c.name === hoveredCity)?.isCurrent && (
            <p className="text-sm text-green-400 mt-2 font-medium">📍 我现在在这里</p>
          )}
        </div>
      )}
    </div>
  )
}
