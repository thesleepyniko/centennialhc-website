'use client'

import { useEffect, useState } from "react"

export default function TextRotation() {
  const words = ["Centennial Hack Club.", "coders.", "creators.", "leaders.", "a community."]

  const [phase, setPhase] = useState<"typing" | "pausing" | "deleting" | "initial">("initial")
  const [currentIndex, setCurrentIndex] = useState(0)
  const [currentChars, setCurrentChars] = useState(words[0].length)

  useEffect(() => {
    const word = words[currentIndex]
    let timeout: ReturnType<typeof setTimeout>
    if (phase === "initial") {
        setCurrentChars(word.length)
        timeout = setTimeout(() => setPhase("deleting"), 1000)
    }
    if (phase === "typing") {
      if (currentChars < word.length) {
        timeout = setTimeout(() => setCurrentChars(currentChars + 1), Math.random() * (200 - 100 +1) + 100) // typing speed
      } else {
        timeout = setTimeout(() => setPhase("pausing"), 1500)
      }
    }

    if (phase === "pausing") {
      timeout = setTimeout(() => setPhase("deleting"), 1500)
    }

    if (phase === "deleting") {
      if (currentChars > 0) {
        timeout = setTimeout(() => setCurrentChars(currentChars - 1), Math.random() * (200 - 100 +1) + 100)
      } else {
        timeout = setTimeout(() => {
          setCurrentIndex((prev) => (prev + 1) % words.length)
          setPhase("typing")
        }, 300)
      }
    }

    return () => clearTimeout(timeout)
  }, [phase, currentChars, currentIndex, words])

  return <span>{words[currentIndex].slice(0, currentChars)}</span>
}
