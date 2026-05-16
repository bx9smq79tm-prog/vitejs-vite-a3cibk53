import {
  ReactNode,
  useEffect,
  useState
} from "react"

type Props = {
  children: ReactNode
  worldKey: string
}

export default function WorldTransition({
  children,
  worldKey
}: Props) {
  const [visible, setVisible] =
    useState(false)

  useEffect(() => {
    setVisible(false)

    const timeout =
      setTimeout(() => {
        setVisible(true)
      }, 80)

    return () =>
      clearTimeout(timeout)
  }, [worldKey])

  return (
    <div
      style={{
        position: "relative",

        opacity: visible ? 1 : 0,

        transform: visible
          ? "translateY(0px) scale(1)"
          : "translateY(18px) scale(0.985)",

        filter: visible
          ? "blur(0px)"
          : "blur(6px)",

        transition: `
          opacity 900ms cubic-bezier(0.22,1,0.36,1),
          transform 1100ms cubic-bezier(0.22,1,0.36,1),
          filter 1200ms ease
        `,

        willChange:
          "opacity, transform, filter"
      }}
    >
      {/* ATMOSPHERIC LAYER */}
      <div
        style={{
          position: "absolute",

          inset: 0,

          pointerEvents: "none",

          background:
            "radial-gradient(circle at top, rgba(255,255,255,0.035), transparent 70%)",

          opacity: visible ? 1 : 0,

          transition:
            "opacity 1400ms ease"
        }}
      />

      {/* CONTENT */}
      <div
        style={{
          position: "relative",

          zIndex: 2
        }}
      >
        {children}
      </div>
    </div>
  )
}