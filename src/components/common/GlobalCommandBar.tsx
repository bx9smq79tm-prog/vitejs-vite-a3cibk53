import { useState } from "react"
import { TileEngine } from "../../engine/TileEngine"

export default function GlobalCommandBar() {
  const [query, setQuery] = useState("")

  function handleSearch(value: string) {
    setQuery(value)

    // SINGLE SOURCE OF TRUTH
    TileEngine.search(value)
  }

  return (
    <div style={wrapper}>
      <input
        value={query}
        onChange={(e) =>
          handleSearch(e.target.value)
        }
        placeholder="Search Modevate OS..."
        style={input}
      />
    </div>
  )
}

const wrapper: React.CSSProperties = {
  position: "fixed",
  top: 18,
  right: 18,
  zIndex: 200,
  display: "flex"
}

const input: React.CSSProperties = {
  width: 260,
  padding: "12px 14px",
  borderRadius: 14,
  border: "1px solid rgba(255,255,255,0.08)",
  background: "rgba(0,0,0,0.6)",
  color: "white",
  outline: "none",
  fontSize: 14,
  backdropFilter: "blur(12px)"
}