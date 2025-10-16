"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

interface Cracker {
  id: number
  x: number
  y: number
  exploded: boolean
}

export default function CrackerGame() {
  const [crackers, setCrackers] = useState<Cracker[]>([])
  const [score, setScore] = useState(0)
  const [gameActive, setGameActive] = useState(false)
  const [timeLeft, setTimeLeft] = useState(30)

  useEffect(() => {
    if (!gameActive) return

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          setGameActive(false)
          return 0
        }
        return prev - 1
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [gameActive])

  useEffect(() => {
    if (!gameActive) return

    const spawnCracker = setInterval(() => {
      const newCracker: Cracker = {
        id: Date.now(),
        x: Math.random() * 80 + 10,
        y: Math.random() * 60 + 10,
        exploded: false,
      }
      setCrackers((prev) => [...prev, newCracker])
    }, 500)

    return () => clearInterval(spawnCracker)
  }, [gameActive])

  const handleCrackerClick = (id: number) => {
    setCrackers((prev) => prev.map((cracker) => (cracker.id === id ? { ...cracker, exploded: true } : cracker)))
    setScore((prev) => prev + 1)

    setTimeout(() => {
      setCrackers((prev) => prev.filter((cracker) => cracker.id !== id))
    }, 600)
  }

  const startGame = () => {
    setGameActive(true)
    setScore(0)
    setTimeLeft(30)
    setCrackers([])
  }

  const resetGame = () => {
    setGameActive(false)
    setScore(0)
    setTimeLeft(30)
    setCrackers([])
  }

  return (
    <Card className="border-2 border-accent/30 shadow-lg">
      <CardHeader className="bg-gradient-to-r from-accent/10 to-primary/10">
        <CardTitle className="text-accent">Cracker Clicker Game</CardTitle>
        <CardDescription>Click on the crackers before they disappear!</CardDescription>
      </CardHeader>
      <CardContent className="pt-6">
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <div className="text-2xl font-bold">
              Score: <span className="text-accent">{score}</span>
            </div>
            <div className="text-2xl font-bold">
              Time: <span className="text-primary">{timeLeft}s</span>
            </div>
          </div>

          {!gameActive ? (
            <Button
              onClick={startGame}
              className="w-full bg-accent hover:bg-accent/90 text-white font-semibold py-3 text-lg"
            >
              Start Game 🎆
            </Button>
          ) : (
            <Button onClick={resetGame} className="w-full bg-red-500 hover:bg-red-600 text-white font-semibold py-3">
              Stop Game
            </Button>
          )}

          <div className="relative w-full h-96 bg-gradient-to-b from-purple-100 to-orange-100 rounded-lg overflow-hidden border-2 border-accent/30">
            {gameActive && crackers.length === 0 && (
              <div className="absolute inset-0 flex items-center justify-center text-gray-400">
                <p>Crackers will appear soon...</p>
              </div>
            )}

            {crackers.map((cracker) => (
              <button
                key={cracker.id}
                onClick={() => handleCrackerClick(cracker.id)}
                className={`absolute w-12 h-12 text-2xl transition-all ${
                  cracker.exploded ? "animate-burst" : "hover:scale-110"
                }`}
                style={{
                  left: `${cracker.x}%`,
                  top: `${cracker.y}%`,
                  transform: "translate(-50%, -50%)",
                }}
              >
                {cracker.exploded ? "💥" : "🧨"}
              </button>
            ))}
          </div>

          <p className="text-sm text-muted-foreground text-center">
            {gameActive ? "Click on the crackers as fast as you can!" : 'Click "Start Game" to begin!'}
          </p>
        </div>
      </CardContent>
    </Card>
  )
}
