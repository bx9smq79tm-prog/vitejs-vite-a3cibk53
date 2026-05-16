import { useState } from "react"
import { useTheme } from "../../theme/ThemeProvider"
import { TileEngine } from "../../engine/TileEngine"

export default function Header() {
  const { theme, toggleTheme } = useTheme()
  const [query, setQuery] = useState("")

  function runSearch(value: string) {
    setQuery(value)
    TileEngine.search(value)
  }

  function handleKeyDown(
    e: React.KeyboardEvent<HTMLInputElement>
  ) {
    if (e.key === "Enter") {
      TileEngine.search(query)
      setQuery("") // ✅ clear AFTER submit
    }
  }

  function handleChange(value: string) {
    setQuery(value)

    // live search still works
    TileEngine.search(value)
  }

  return (
    <header style={header}>
      <div style={brand}>
        MODEVATE OS
      </div>

      <div style={right}>
        <input
          value={query}
          onChange={(e) =>
            handleChange(e.target.value)
          }
          onKeyDown={handleKeyDown}
          placeholder="Search tiles..."
          style={search}
        />

        <button
          onClick={toggleTheme}
          style={themeButton}
        >
          {theme === "dark"
            ? "Light"
            : "Dark"}
        </button>
      </div>
    </header>
  )
}

const header: React.CSSProperties = {
  position: "sticky",
  top: 0,
  zIndex: 100,
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  padding: "18px 28px",
  backdropFilter: "blur(18px)",
  background: "rgba(0,0,0,0.55)",
  borderBottom: "1px solid rgba(255,255,255,0.06)"
}

const brand: React.CSSProperties = {
  fontSize: 14,
  letterSpacing: "0.18em",
  textTransform: "uppercase",
  fontWeight: 700
}

const right: React.CSSProperties = {
  display: "flex",
  alignItems: "center",
  gap: 12
}

const search: React.CSSProperties = {
  background: "rgba(255,255,255,0.05)",
  border: "1px solid rgba(255,255,255,0.08)",
  color: "white",
  padding: "10px 14px",
  borderRadius: 12,
  outline: "none",
  width: 240
}

const themeButton: React.CSSProperties = {
  background: "rgba(255,255,255,0.05)",
  border: "1px solid rgba(255,255,255,0.08)",
  color: "white",
  padding: "10px 14px",
  borderRadius: 12,
  cursor: "pointer"
}