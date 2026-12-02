export default function Logo({ size = 32, withText = true }) {
  return (
    <div className="logo">
      <div className="logo-mark" style={{ width: size, height: size, fontSize: size * 0.5 }}>N</div>
      {withText && (
        <span className="logo-text">
          NEXORA <b>AI</b>
        </span>
      )}
    </div>
  )
}