import { createContext, useContext, useEffect, useState } from "react"

type Theme = "dark" | "light"

const ThemeContext = createContext<{
  theme: Theme
  toggleTheme: () => void
}>({
  theme: "dark",
  toggleTheme: () => {}
})

export function ThemeProvider({
  children
}: {
  children: React.ReactNode
}) {
  const [theme, setTheme] = useState<Theme>("dark")

  useEffect(() => {
    const root = document.documentElement

    if (theme === "dark") {
      // 🌑 DARK MODE
      root.style.setProperty("--bg", "#000")
      root.style.setProperty("--text", "#fff")
      root.style.setProperty("--text-muted", "rgba(255,255,255,0.6)")
      root.style.setProperty("--surface", "rgba(255,255,255,0.06)")
      root.style.setProperty("--border", "rgba(255,255,255,0.12)")
      root.style.setProperty("--accent", "rgba(255,255,255,0.9)")
    }

    if (theme === "light") {
      // 🌕 LIGHT MODE
      root.style.setProperty("--bg", "#fff")
      root.style.setProperty("--text", "#000")
      root.style.setProperty("--text-muted", "rgba(0,0,0,0.6)")
      root.style.setProperty("--surface", "rgba(0,0,0,0.05)")
      root.style.setProperty("--border", "rgba(0,0,0,0.12)")
      root.style.setProperty("--accent", "rgba(0,0,0,0.9)")
    }

    root.style.background = "var(--bg)"
    root.style.color = "var(--text)"
  }, [theme])

  const toggleTheme = () =>
    setTheme((t) => (t === "dark" ? "light" : "dark"))

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}

export function useTheme() {
  return useContext(ThemeContext)
}