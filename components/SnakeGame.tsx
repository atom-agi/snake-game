"use client"
import { useEffect, useRef, useState } from 'react'

type Point = { x: number; y: number }

export default function SnakeGame(){
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const tile = 20
  const width = 400
  const height = 400
  const cols = width / tile
  const rows = height / tile

  const [snake, setSnake] = useState<Point[]>([{ x: Math.floor(cols/2), y: Math.floor(rows/2) }])
  const dirRef = useRef<Point>({ x: 1, y: 0 })
  const foodRef = useRef<Point>({ x: 0, y: 0 })
  const runningRef = useRef(false)
  const [score, setScore] = useState(0)

  useEffect(()=>{
    placeFood()
    draw()
    function handleKey(e: KeyboardEvent){
      const k = e.key
      const d = dirRef.current
      if(k==='ArrowUp' && d.y!==1) dirRef.current = { x:0, y:-1 }
      if(k==='ArrowDown' && d.y!==-1) dirRef.current = { x:0, y:1 }
      if(k==='ArrowLeft' && d.x!==1) dirRef.current = { x:-1, y:0 }
      if(k==='ArrowRight' && d.x!==-1) dirRef.current = { x:1, y:0 }
    }
    window.addEventListener('keydown', handleKey)
    return ()=> window.removeEventListener('keydown', handleKey)
  },[])

  useEffect(()=>{
    const id = setInterval(()=>{
      if(!runningRef.current) return
      setSnake(prev=>{
        const head = { x: (prev[0].x + dirRef.current.x + cols) % cols, y: (prev[0].y + dirRef.current.y + rows) % rows }
        if(prev.some(s=>s.x===head.x && s.y===head.y)){
          runningRef.current = false
          alert('Game over! Score: ' + score)
          return prev
        }
        const next = [head, ...prev]
        if(head.x===foodRef.current.x && head.y===foodRef.current.y){
          setScore(s=>s+1)
          placeFood(next)
          return next
        }
        next.pop()
        return next
      })
    },120)
    return ()=> clearInterval(id)
  },[score])

  function placeFood(currentSnake?: Point[]){
    const s = currentSnake || snake
    let f = { x: Math.floor(Math.random()*cols), y: Math.floor(Math.random()*rows) }
    if(s.some(p=>p.x===f.x && p.y===f.y)) return placeFood(s)
    foodRef.current = f
  }

  function draw(){
    const canvas = canvasRef.current
    if(!canvas) return
    const ctx = canvas.getContext('2d')!
    ctx.clearRect(0,0,width,height)
    ctx.fillStyle = '#ff4d4d'
    ctx.fillRect(foodRef.current.x*tile, foodRef.current.y*tile, tile, tile)
    ctx.fillStyle = '#68d391'
    snake.forEach(s=> ctx.fillRect(s.x*tile, s.y*tile, tile-1, tile-1))
  }

  useEffect(()=>{ draw() },[snake])

  function start(){
    setSnake([{ x: Math.floor(cols/2), y: Math.floor(rows/2) }])
    dirRef.current = { x:1, y:0 }
    placeFood()
    setScore(0)
    runningRef.current = true
  }

  return (
    <div>
      <canvas ref={canvasRef} width={width} height={height} style={{ background:'#0c1824' }} />
      <div style={{ marginTop:8, display:'flex', gap:12, alignItems:'center' }}>
        <button onClick={start} style={{ padding:'8px 12px' }}>Start / Restart</button>
        <span>Score: {score}</span>
      </div>
    </div>
  )
}
