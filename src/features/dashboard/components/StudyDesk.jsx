/**
 * StudyDesk
 * Foreground furniture layer sitting in front of the character:
 * Wooden desk, glowing laptop, books & notebook, warm desk lamp,
 * steaming coffee cup, and a small potted desk plant.
 */
function StudyDesk() {
  return (
    <div className="room-layer room-desk" aria-label="Wooden study desk with laptop and props">
      <svg
        viewBox="0 0 96 44"
        className="pixel-art room-desk__sprite"
        shapeRendering="crispEdges"
        role="img"
        aria-label="Study desk with laptop, books, lamp, coffee mug, and plant"
      >
        {/* Soft Warm Lamp Light Cone */}
        <polygon points="15,12 7,21 24,21" fill="#E9C46A" opacity="0.24" />

        {/* Desk Lamp (Left Side) */}
        <rect x="9" y="19" width="7" height="2" fill="#42352F" />
        <rect x="10" y="18" width="5" height="1" fill="#7A5A3E" />
        <rect x="12" y="12" width="2" height="6" fill="#42352F" />
        <rect x="12" y="8" width="6" height="4" fill="#E9C46A" />
        <rect x="13" y="7" width="4" height="1" fill="#42352F" />
        <rect x="11" y="9" width="1" height="3" fill="#42352F" />
        <rect x="18" y="9" width="1" height="3" fill="#42352F" />
        <rect x="13" y="12" width="4" height="1" fill="#FFFBF4" />

        {/* Stack of Books & Open Notebook */}
        <rect x="21" y="17" width="11" height="4" fill="#A3B18A" />
        <rect x="21" y="17" width="11" height="1" fill="#42352F" />
        <rect x="22" y="18" width="9" height="2" fill="#F6F0E6" />
        <rect x="22" y="14" width="9" height="3" fill="#DDA6A0" />
        <rect x="22" y="14" width="9" height="1" fill="#42352F" />
        {/* Tiny Bookmark Ribbon */}
        <rect x="25" y="16" width="1" height="3" fill="#E9C46A" />

        {/* Open Notebook in Front */}
        <rect x="24" y="21" width="11" height="3" fill="#FFFBF4" />
        <rect x="24" y="21" width="11" height="1" fill="#42352F" />
        <rect x="29" y="21" width="1" height="3" fill="#DDA6A0" />

        {/* Laptop (Centered in front of GirlCharacter) */}
        {/* Screen Glow */}
        <rect x="38" y="11" width="20" height="11" fill="#E9C46A" opacity="0.16" />
        {/* Laptop Back Lid */}
        <rect x="39" y="10" width="18" height="11" fill="#42352F" />
        <rect x="40" y="11" width="16" height="9" fill="#F6F0E6" />
        <rect x="41" y="12" width="14" height="7" fill="#E8DEC9" />
        {/* Cute Pixel Heart Sticker on Laptop */}
        <rect x="47" y="14" width="1" height="1" fill="#DDA6A0" />
        <rect x="49" y="14" width="1" height="1" fill="#DDA6A0" />
        <rect x="46" y="15" width="5" height="1" fill="#DDA6A0" />
        <rect x="47" y="16" width="3" height="1" fill="#DDA6A0" />
        <rect x="48" y="17" width="1" height="1" fill="#DDA6A0" />
        {/* Laptop Base */}
        <rect x="37" y="21" width="22" height="2" fill="#42352F" />
        <rect x="38" y="21" width="20" height="1" fill="#A3B18A" />

        {/* Steaming Coffee Cup (Right of Laptop) */}
        <g className="room-desk__steam">
          <rect x="65" y="12" width="1" height="2" fill="#FFFBF4" opacity="0.85" />
          <rect x="67" y="11" width="1" height="3" fill="#FFFBF4" opacity="0.85" />
        </g>
        <rect x="64" y="16" width="5" height="5" fill="#42352F" />
        <rect x="65" y="17" width="3" height="3" fill="#FFFBF4" />
        <rect x="69" y="17" width="2" height="3" fill="#42352F" />
        <rect x="69" y="18" width="1" height="1" fill="#FFFBF4" />
        <rect x="65" y="16" width="3" height="1" fill="#9B7653" />

        {/* Small Potted Desk Plant (Far Right of Desk) */}
        <rect x="76" y="16" width="6" height="5" fill="#42352F" />
        <rect x="77" y="17" width="4" height="3" fill="#DDA6A0" />
        <rect x="75" y="15" width="8" height="2" fill="#42352F" />
        <rect x="76" y="15" width="6" height="1" fill="#BA807A" />
        {/* Pixel Leaves */}
        <rect x="77" y="11" width="2" height="4" fill="#A3B18A" />
        <rect x="80" y="12" width="2" height="3" fill="#7F8E68" />
        <rect x="75" y="12" width="2" height="2" fill="#A3B18A" />
        <rect x="78" y="10" width="2" height="2" fill="#7F8E68" />

        {/* Wooden Desk Top */}
        <rect x="5" y="21" width="86" height="4" fill="#42352F" />
        <rect x="6" y="21" width="84" height="3" fill="#B8906B" />
        <rect x="6" y="23" width="84" height="1" fill="#9B7653" />

        {/* Under-Desk Body & Drawers */}
        <rect x="8" y="25" width="80" height="4" fill="#7A5A3E" />
        <rect x="8" y="25" width="80" height="1" fill="#42352F" />
        <rect x="8" y="28" width="80" height="1" fill="#42352F" />

        {/* Left Drawer Unit */}
        <rect x="8" y="29" width="19" height="14" fill="#42352F" />
        <rect x="9" y="29" width="17" height="6" fill="#9B7653" />
        <rect x="9" y="36" width="17" height="6" fill="#9B7653" />
        <rect x="16" y="31" width="3" height="1" fill="#E9C46A" />
        <rect x="16" y="38" width="3" height="1" fill="#E9C46A" />

        {/* Right Drawer / Leg Support */}
        <rect x="69" y="29" width="19" height="14" fill="#42352F" />
        <rect x="70" y="29" width="17" height="6" fill="#9B7653" />
        <rect x="70" y="36" width="17" height="6" fill="#9B7653" />
        <rect x="77" y="31" width="3" height="1" fill="#E9C46A" />
        <rect x="77" y="38" width="3" height="1" fill="#E9C46A" />

        {/* Inner Desk Shadow Panel */}
        <rect x="27" y="29" width="42" height="9" fill="#42352F" opacity="0.18" />
      </svg>
    </div>
  )
}

export default StudyDesk
