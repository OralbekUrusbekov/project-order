"use client"

import { useEffect, useRef } from "react"

interface Star {
  x: number
  y: number
  radius: number
  opacity: number
  twinkleSpeed: number
}

interface WaterFlow {
  x: number
  y: number
  length: number
  width: number
  opacity: number
  speed: number
}

export function CosmicWaterBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const resizeCanvas = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }

    resizeCanvas()
    window.addEventListener("resize", resizeCanvas)

    // Create stars
    const stars: Star[] = []
    for (let i = 0; i < 200; i++) {
      stars.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        radius: Math.random() * 1.5,
        opacity: Math.random() * 0.7 + 0.3,
        twinkleSpeed: Math.random() * 0.02 + 0.005,
      })
    }

    // Create water flows
    const waterFlows: WaterFlow[] = []
    for (let i = 0; i < 15; i++) {
      waterFlows.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        length: Math.random() * 200 + 100,
        width: Math.random() * 3 + 1,
        opacity: Math.random() * 0.3 + 0.1,
        speed: Math.random() * 0.5 + 0.2,
      })
    }

    let animationTime = 0

    const animate = () => {
      // Dark gradient background
      const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height)
      gradient.addColorStop(0, "#001a4d") // Deep indigo
      gradient.addColorStop(0.4, "#0d2850") // Dark blue
      gradient.addColorStop(0.7, "#001f3f") // Navy
      gradient.addColorStop(1, "#0a1f3d") // Deep navy
      ctx.fillStyle = gradient
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      animationTime += 0.01

      // Draw water flows (flowing lines with blue glow)
      waterFlows.forEach((flow) => {
        ctx.strokeStyle = `rgba(100, 200, 255, ${flow.opacity})`
        ctx.lineWidth = flow.width
        ctx.lineCap = "round"
        ctx.lineJoin = "round"

        const yOffset = (animationTime * flow.speed * 100) % canvas.height

        ctx.beginPath()
        ctx.moveTo(flow.x, flow.y + yOffset)
        ctx.lineTo(flow.x + 20, flow.y + yOffset + flow.length)
        ctx.stroke()

        // Glow effect
        ctx.strokeStyle = `rgba(100, 200, 255, ${flow.opacity * 0.3})`
        ctx.lineWidth = flow.width * 3
        ctx.beginPath()
        ctx.moveTo(flow.x, flow.y + yOffset)
        ctx.lineTo(flow.x + 20, flow.y + yOffset + flow.length)
        ctx.stroke()
      })

      // Draw stars with twinkling
      stars.forEach((star) => {
        star.opacity += Math.sin(animationTime * star.twinkleSpeed) * 0.02
        star.opacity = Math.max(0.2, Math.min(1, star.opacity))

        ctx.beginPath()
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(200, 230, 255, ${star.opacity})`
        ctx.fill()

        // Star glow
        ctx.beginPath()
        ctx.arc(star.x, star.y, star.radius * 2.5, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(150, 200, 255, ${star.opacity * 0.3})`
        ctx.fill()
      })

      requestAnimationFrame(animate)
    }

    animate()

    return () => {
      window.removeEventListener("resize", resizeCanvas)
    }
  }, [])

  return <canvas ref={canvasRef} className="absolute inset-0" />
}
