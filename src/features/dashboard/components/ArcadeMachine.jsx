/**
 * ArcadeMachine
 * Retro pixel-art arcade cabinet on the right side of the room.
 * Clicking opens the Progress & Achievements Panel.
 */
function ArcadeMachine({ onOpenProgress }) {
  return (
    <button
      type="button"
      className="room-interactive room-arcade"
      onClick={onOpenProgress}
      aria-label="Open progress and achievements arcade panel"
    >
      <span className="room-tooltip">Arcade • Progress & XP</span>

      <svg
        viewBox="0 0 32 48"
        className="pixel-art room-arcade__sprite"
        shapeRendering="crispEdges"
        aria-hidden="true"
      >
        {/* Cabinet Silhouette */}
        <rect x="4" y="2" width="24" height="44" fill="#42352F" />
        <rect x="2" y="22" width="28" height="24" fill="#42352F" />

        {/* Side Trim (Warm Wood) */}
        <rect x="5" y="3" width="22" height="42" fill="#7A5A3E" />
        <rect x="3" y="23" width="26" height="22" fill="#9B7653" />

        {/* Marquee Header ("XP" Glow) */}
        <rect x="6" y="4" width="20" height="6" fill="#42352F" />
        <rect x="7" y="5" width="18" height="4" fill="#E9C46A" />
        {/* Tiny Pixel "XP" Letters on Marquee */}
        <rect x="11" y="6" width="1" height="1" fill="#42352F" />
        <rect x="13" y="6" width="1" height="1" fill="#42352F" />
        <rect x="12" y="7" width="1" height="1" fill="#42352F" />
        <rect x="11" y="8" width="1" height="1" fill="#42352F" />
        <rect x="13" y="8" width="1" height="1" fill="#42352F" />
        <rect x="16" y="6" width="3" height="1" fill="#42352F" />
        <rect x="16" y="7" width="1" height="2" fill="#42352F" />
        <rect x="18" y="7" width="1" height="1" fill="#42352F" />
        <rect x="16" y="8" width="2" height="1" fill="#42352F" />

        {/* CRT Screen Bezel */}
        <rect x="6" y="11" width="20" height="12" fill="#42352F" />
        <rect x="7" y="12" width="18" height="10" fill="#2A3429" />
        {/* Screen Pixel Art (Animated Star & XP Bars) */}
        <g className="room-arcade__screen-glow">
          <rect x="9" y="14" width="6" height="1" fill="#A3B18A" />
          <rect x="9" y="16" width="9" height="1" fill="#E9C46A" />
          <rect x="9" y="18" width="4" height="1" fill="#DDA6A0" />
          <rect x="20" y="14" width="2" height="2" fill="#E9C46A" />
          <rect x="19" y="15" width="4" height="1" fill="#E9C46A" />
          <rect x="20" y="18" width="2" height="2" fill="#A3B18A" />
        </g>

        {/* Control Deck */}
        <rect x="4" y="23" width="24" height="4" fill="#DDA6A0" />
        <rect x="4" y="23" width="24" height="1" fill="#42352F" />
        {/* Joystick */}
        <rect x="8" y="21" width="2" height="3" fill="#42352F" />
        <rect x="7" y="20" width="4" height="2" fill="#E9C46A" />
        {/* Arcade Buttons */}
        <rect x="18" y="24" width="2" height="2" fill="#E9C46A" />
        <rect x="22" y="24" width="2" height="2" fill="#A3B18A" />

        {/* Lower Cabinet Front */}
        <rect x="6" y="28" width="20" height="15" fill="#7A5A3E" />
        <rect x="7" y="29" width="18" height="13" fill="#42352F" />
        <rect x="8" y="30" width="16" height="11" fill="#9B7653" />

        {/* Coin Door */}
        <rect x="12" y="32" width="8" height="7" fill="#42352F" />
        <rect x="13" y="33" width="6" height="5" fill="#7A5A3E" />
        <rect x="14" y="34" width="1" height="2" fill="#E9C46A" />
        <rect x="17" y="34" width="1" height="2" fill="#E9C46A" />
      </svg>
    </button>
  )
}

export default ArcadeMachine
