export function SeekMark({ size = 28 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="seek-mark"
      aria-hidden="true"
    >
      {/* Upper gravitational-lensing halo (partially faded at edges) */}
      <path
        d="M8.5 16.5C9.5 10.6 13.4 7.25 18 7.25C22.6 7.25 26.5 10.6 27.5 16.5"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeOpacity="0.45"
      />
      {/* Lower lensed arc */}
      <path
        d="M11 21.75C12.75 25.1 15.2 26.75 18 26.75C20.8 26.75 23.25 25.1 25 21.75"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeOpacity="0.28"
      />
      {/* Asymmetric photon ring around the event horizon (bright crescent, occluded back) */}
      <path
        d="M11.6 18.2C11.5 14.5 14.4 11.5 18 11.5C21.2 11.5 23.8 13.8 24.4 16.8"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
      <path
        d="M24.2 19.6C23.5 22.4 21 24.4 18 24.4C15.5 24.4 13.4 23 12.3 20.9"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeOpacity="0.55"
      />
      {/* Event horizon shadow */}
      <circle cx="18" cy="18" r="5.35" fill="#050507" />
      {/* Foreground accretion sweep crossing in front of the event horizon */}
      <path
        d="M3.5 18.4C8.4 21.1 13.2 22.1 18 22.1C22.8 22.1 27.6 21.1 32.5 18.4"
        stroke="currentColor"
        strokeWidth="1.85"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function Logo({
  size = 28,
  withText = true,
  withTagline = false,
}) {
  return (
    <div className="logo">
      <div className="logo-mark" style={{ width: size, height: size }}>
        <SeekMark size={size} />
      </div>
      {withText && (
        <div className="logo-wordmark">
          <span className="logo-text">Seek</span>
          {withTagline && <span className="logo-tagline">with us</span>}
        </div>
      )}
    </div>
  );
}
