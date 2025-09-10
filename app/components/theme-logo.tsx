"use client"

import { useTheme } from "next-themes"
import { useEffect, useState } from "react"

export function ThemeLogo() {
  const { theme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    // Return Wortholic logo by default to avoid hydration mismatch
    return (
      <img
        src="/Wortholic-logo.png"
        alt="Wortholic"
        className="h-8 w-auto"
      />
    )
  }

  // Wortholic logo works for both light and dark themes
  return (
    <img
      src="/Wortholic-logo.png"
      alt="Wortholic"
      className="h-8 w-auto"
    />
  )
}
