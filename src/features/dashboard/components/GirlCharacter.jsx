/**
 * GirlCharacter
 * Separate visual layer for the main character seated behind the desk.
 * Structured around a `state` prop so future states (idle, typing, drinking,
 * celebrating, sleeping) or sprite sheets in /public/assets/characters/girl/
 * can swap in cleanly without modifying the room layout.
 */
function GirlCharacter({ state = 'studying', isTimerRunning = false }) {
  return (
    <div
      className={`room-layer room-character room-character--${state} ${
        isTimerRunning ? 'room-character--focused' : ''
      }`}
      aria-label="Girl student studying at her desk"
    >
      <svg
        viewBox="0 0 36 40"
        className="pixel-art room-character__sprite"
        shapeRendering="crispEdges"
        role="img"
        aria-label="Pixel-art girl character studying on her laptop"
      >
        {/* Cozy Chair Backrest behind the girl */}
        <rect x="8" y="13" width="20" height="18" fill="#DDA6A0" />
        <rect x="7" y="14" width="1" height="16" fill="#42352F" />
        <rect x="28" y="14" width="1" height="16" fill="#42352F" />
        <rect x="8" y="12" width="20" height="1" fill="#42352F" />
        <rect x="9" y="14" width="18" height="2" fill="#E8B8B2" />
        <rect x="9" y="17" width="18" height="12" fill="#C98D87" />

        {/* Back Hair Layer */}
        <rect x="11" y="5" width="14" height="12" fill="#5A3E36" />
        <rect x="10" y="7" width="16" height="9" fill="#42352F" />
        <rect x="11" y="6" width="14" height="10" fill="#63453C" />

        {/* Cute Side Hair Bun */}
        <rect x="24" y="4" width="5" height="5" fill="#42352F" />
        <rect x="25" y="5" width="3" height="3" fill="#63453C" />
        {/* Dusty Pink Hair Ribbon */}
        <rect x="23" y="6" width="2" height="2" fill="#DDA6A0" />
        <rect x="24" y="8" width="1" height="1" fill="#BA807A" />

        {/* Head & Face */}
        <rect x="12" y="7" width="12" height="10" fill="#F4C7A1" />
        <rect x="11" y="9" width="1" height="6" fill="#F4C7A1" />
        <rect x="24" y="9" width="1" height="6" fill="#F4C7A1" />
        {/* Chin Outline */}
        <rect x="13" y="17" width="10" height="1" fill="#42352F" />

        {/* Bangs & Top Hair */}
        <rect x="12" y="4" width="12" height="4" fill="#63453C" />
        <rect x="13" y="3" width="10" height="1" fill="#42352F" />
        <rect x="11" y="5" width="1" height="4" fill="#42352F" />
        <rect x="24" y="5" width="1" height="4" fill="#42352F" />
        <rect x="12" y="7" width="3" height="2" fill="#63453C" />
        <rect x="17" y="7" width="3" height="2" fill="#63453C" />
        <rect x="22" y="7" width="2" height="2" fill="#63453C" />
        {/* Hair Highlight */}
        <rect x="14" y="5" width="4" height="1" fill="#7D5A4F" />
        {/* Soft Yellow Hair Clip */}
        <rect x="12" y="7" width="2" height="1" fill="#E9C46A" />

        {/* Expressive Pixel Eyes (slightly downward toward laptop) */}
        <rect x="14" y="11" width="2" height="2" fill="#42352F" />
        <rect x="20" y="11" width="2" height="2" fill="#42352F" />
        <rect x="14" y="11" width="1" height="1" fill="#FFFBF4" />
        <rect x="20" y="11" width="1" height="1" fill="#FFFBF4" />

        {/* Cozy Rosy Cheeks */}
        <rect x="12" y="13" width="2" height="1" fill="#DDA6A0" />
        <rect x="22" y="13" width="2" height="1" fill="#DDA6A0" />

        {/* Gentle Smile */}
        <rect x="17" y="14" width="2" height="1" fill="#BA807A" />

        {/* Neck & Cream Collar */}
        <rect x="16" y="17" width="4" height="2" fill="#E6B38C" />
        <rect x="14" y="18" width="8" height="2" fill="#F6F0E6" />
        <rect x="14" y="18" width="1" height="2" fill="#42352F" />
        <rect x="21" y="18" width="1" height="2" fill="#42352F" />

        {/* Cozy Sage Green Cardigan / Sweater */}
        <rect x="10" y="19" width="16" height="11" fill="#A3B18A" />
        <rect x="9" y="20" width="1" height="9" fill="#42352F" />
        <rect x="26" y="20" width="1" height="9" fill="#42352F" />
        <rect x="10" y="19" width="4" height="1" fill="#42352F" />
        <rect x="22" y="19" width="4" height="1" fill="#42352F" />
        {/* Cream Inner Shirt V & Cardigan Buttons */}
        <rect x="16" y="19" width="4" height="10" fill="#F6F0E6" />
        <rect x="17" y="21" width="2" height="1" fill="#9B7653" />
        <rect x="17" y="24" width="2" height="1" fill="#9B7653" />
        {/* Sweater Shading */}
        <rect x="11" y="20" width="2" height="8" fill="#8C9C73" />
        <rect x="23" y="20" width="2" height="8" fill="#8C9C73" />

        {/* Arms & Hands Typing on Desk (animated gently via CSS class) */}
        <g className="room-character__arms">
          <rect x="9" y="22" width="4" height="5" fill="#A3B18A" />
          <rect x="23" y="22" width="4" height="5" fill="#A3B18A" />
          <rect x="11" y="26" width="3" height="2" fill="#F4C7A1" />
          <rect x="22" y="26" width="3" height="2" fill="#F4C7A1" />
        </g>
      </svg>
    </div>
  )
}

export default GirlCharacter
