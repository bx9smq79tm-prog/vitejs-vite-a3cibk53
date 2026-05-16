import { useState, useEffect, useRef } from "react"

import Header from "../../components/layout/Header"
import { tileTree, TileEngine } from "../../engine/TileEngine"
import type { TileNode } from "../../engine/TileEngine"

export default function Canvas() {
  const [stack, setStack] = useState<TileNode[][]>([tileTree])
  const [searchResults, setSearchResults] = useState<TileNode[] | null>(null)

  const [hovered, setHovered] = useState<string | null>(null)

  const mouse = useRef({ x: 0, y: 0 })
  const [camera, setCamera] = useState({ x: 0, y: 0 })

  const [zoom, setZoom] = useState(1)

  const current = stack[stack.length - 1]
  const isSearch = searchResults !== null

  const renderView = isSearch
    ? current.filter(tile =>
        searchResults!.some(s => s.id === tile.id)
      )
    : current

  const centerIndex = Math.floor(renderView.length / 2)

  // -----------------------------
  // SEARCH BIND (UNCHANGED)
  // -----------------------------
  useEffect(() => {
    TileEngine.subscribe((results) => {
      setSearchResults(results?.length ? results : null)
    })
  }, [])

  // -----------------------------
  // MOUSE TRACKING (ENHANCED FOR VISUALS)
  // -----------------------------
  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      mouse.current = {
        x: (e.clientX / window.innerWidth - 0.5) * 2,
        y: (e.clientY / window.innerHeight - 0.5) * 2
      }
    }

    window.addEventListener("mousemove", onMove)
    return () => window.removeEventListener("mousemove", onMove)
  }, [])

  // -----------------------------
  // CAMERA (SOFT FLOAT ONLY)
  // -----------------------------
  useEffect(() => {
    let frame: number

    const animate = () => {
      setCamera(prev => {
        return {
          x: prev.x + (mouse.current.x - prev.x) * 0.05,
          y: prev.y + (mouse.current.y - prev.y) * 0.05
        }
      })

      frame = requestAnimationFrame(animate)
    }

    animate()
    return () => cancelAnimationFrame(frame)
  }, [])

  // -----------------------------
  // ENTER (UNCHANGED LOGIC)
  // -----------------------------
  function enter(tile: TileNode, index: number) {
    if (!tile.children) return

    setZoom(1.18)

    setTimeout(() => {
      setStack(prev => [...prev, tile.children!])
      setZoom(1)
      setSearchResults(null)
    }, 520)
  }

  // -----------------------------
  // BACK (UNCHANGED LOGIC)
  // -----------------------------
  function back() {
    if (stack.length <= 1) return

    setZoom(0.94)

    setTimeout(() => {
      setStack(prev => prev.slice(0, -1))
      setZoom(1)
      setSearchResults(null)
    }, 420)
  }

  return (
    <>
      <Header />

      <div style={page}>
        <div style={hud}>
          <button onClick={back} style={backButton}>
            ← Back
          </button>

          <div style={depth}>
            {isSearch
              ? `Search Focus (${searchResults?.length || 0})`
              : `Depth ${stack.length}`}
          </div>
        </div>

        <main
          style={{
            ...canvasArea,

            transform: `
              perspective(1400px)
              scale(${zoom})
              rotateX(${camera.y * -5}deg)
              rotateY(${camera.x * 5}deg)
            `,
            transition: "transform 420ms cubic-bezier(0.22,1,0.36,1)"
          }}
        >
          <section style={grid}>
            {renderView.map((tile, i) => {
              const isHovered = hovered === tile.id
              const distance = Math.abs(i - centerIndex)

              const depthFactor = 1 - distance * 0.08

              const isHighlighted =
                isSearch &&
                searchResults!.some(s => s.id === tile.id)

              return (
                <button
                  key={tile.id}
                  onClick={() => enter(tile, i)}
                  onMouseEnter={() => setHovered(tile.id)}
                  onMouseLeave={() => setHovered(null)}
                  style={{
                    ...card,

                    // 🧠 RESTORED SPATIAL DEPTH
                    transform: `
                      translateY(${distance * 7}px)
                      scale(${isHovered ? 1.14 : 0.92 + depthFactor * 0.12})
                      translateZ(${isHovered ? 40 : 0}px)
                    `,

                    opacity: isHighlighted
                      ? 1
                      : isHovered
                        ? 1
                        : 0.45 + depthFactor * 0.4,

                    // 🌟 SPOTLIGHT SYSTEM RESTORED
                    filter: isHighlighted
                      ? "brightness(1.45) saturate(1.2)"
                      : isHovered
                        ? "brightness(1.3)"
                        : `brightness(${0.7 + depthFactor * 0.3})`,

                    // ✨ SMOOTH SPATIAL RESPONSE
                    transition:
                      "transform 180ms ease, opacity 180ms ease, filter 220ms ease",

                    cursor: "pointer"
                  }}
                >
                  {/* 🌌 SPOTLIGHT LAYER */}
                  <div
                    style={{
                      ...glow,
                      opacity: isHovered ? 1 : 0.4
                    }}
                  />

                  <div style={content}>
                    <p style={eyebrow}>
                      {isSearch
                        ? "Focused Signal"
                        : "Spatial Node"}
                    </p>

                    <h2 style={title}>{tile.title}</h2>

                    {tile.description && (
                      <p style={description}>
                        {tile.description}
                      </p>
                    )}
                  </div>
                </button>
              )
            })}
          </section>
        </main>
      </div>
    </>
  )
}

// -----------------------------
// STYLES (UNCHANGED BASE)
// -----------------------------

const page: React.CSSProperties = {
  minHeight: "100vh",
  display: "flex",
  flexDirection: "column",
  background: "var(--bg)",
  color: "var(--text)",
  overflow: "hidden"
}

const hud: React.CSSProperties = {
  display: "flex",
  justifyContent: "space-between",
  padding: "16px 20px",
  borderBottom: "1px solid var(--border)",
  background: "var(--surface)"
}

const backButton: React.CSSProperties = {
  background: "var(--surface)",
  border: "1px solid var(--border)",
  color: "var(--text)",
  padding: "10px 14px",
  borderRadius: 10
}

const depth: React.CSSProperties = {
  color: "var(--text-muted)"
}

const canvasArea: React.CSSProperties = {
  flex: 1,
  display: "flex",
  justifyContent: "center",
  alignItems: "center"
}

const grid: React.CSSProperties = {
  display: "grid",
  gap: 26,
  gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
  maxWidth: 1200
}

const card: React.CSSProperties = {
  position: "relative",
  borderRadius: 28,
  padding: 22,
  background: "var(--surface)",
  border: "1px solid var(--border)"
}

const glow: React.CSSProperties = {
  position: "absolute",
  inset: 0,
  background:
    "radial-gradient(circle at center, rgba(255,255,255,0.18), transparent 70%)"
}

const content: React.CSSProperties = {
  position: "relative"
}

const eyebrow: React.CSSProperties = {
  fontSize: 10,
  opacity: 0.6,
  letterSpacing: "0.12em"
}

const title: React.CSSProperties = {
  fontSize: 34,
  margin: "10px 0"
}

const description: React.CSSProperties = {
  opacity: 0.7,
  maxWidth: 260
}