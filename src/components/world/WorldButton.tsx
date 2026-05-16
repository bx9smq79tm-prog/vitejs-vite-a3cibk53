import { ReactNode } from "react"

type Props = {
  children: ReactNode
  onClick?: () => void
}

export default function WorldButton({
  children,
  onClick
}: Props) {
  return (
    <button onClick={onClick} style={button}>
      {children}
    </button>
  )
}

const button: React.CSSProperties = {
  padding: "10px 14px",

  borderRadius: 999,

  border: "1px solid var(--border)",

  background: "var(--surface)",
  color: "var(--text)",

  cursor: "pointer",

  transition:
    "background 0.2s ease, border 0.2s ease, transform 0.2s ease"
}