import { useEffect, useRef } from 'react'

const line = (ctx, x1, y1, x2, y2) => {
  ctx.beginPath()
  ctx.moveTo(x1, y1)
  ctx.lineTo(x2, y2)
  ctx.stroke()
}

// One body part per incorrect attempt.
const BODY_PARTS = [
  (ctx) => { ctx.beginPath(); ctx.arc(140, 65, 20, 0, Math.PI * 2); ctx.stroke() }, // head
  (ctx) => line(ctx, 140, 85, 140, 145),  // body
  (ctx) => line(ctx, 140, 100, 115, 125), // left arm
  (ctx) => line(ctx, 140, 100, 165, 125), // right arm
  (ctx) => line(ctx, 140, 145, 118, 180), // left leg
  (ctx) => line(ctx, 140, 145, 162, 180), // right leg
]

export default function HangmanCanvas({ incorrect }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    ctx.clearRect(0, 0, canvas.width, canvas.height)
    ctx.strokeStyle = '#2c3e50'
    ctx.lineWidth = 4
    line(ctx, 40, 200, 40, 10) // post
    line(ctx, 38, 10, 140, 10) // beam
    line(ctx, 140, 10, 140, 45) // rope
    BODY_PARTS.slice(0, incorrect).forEach((draw) => draw(ctx))
  }, [incorrect])

  return (
    <canvas ref={canvasRef} width="200" height="200" role="img"
      aria-label={`Hangman drawing, ${incorrect} of 6 incorrect`} />
  )
}
