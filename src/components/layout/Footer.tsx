export default function Footer() {
  return (
    <footer
      style={{
        borderTop: "1px solid rgba(255,255,255,0.06)",
        marginTop: "60px",
        background: "rgba(255,255,255,0.02)"
      }}
    >
      <div
        style={{
          maxWidth: "1600px",
          margin: "0 auto",
          padding: "28px 32px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          color: "#777",
          fontSize: "13px"
        }}
      >
        <span>Canvas OS © 2026</span>

        <span>Built for expansion</span>
      </div>
    </footer>
  )
}