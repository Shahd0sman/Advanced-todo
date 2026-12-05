import ArcadeMachine from './ArcadeMachine.jsx'
import GirlCharacter from './GirlCharacter.jsx'
import StudyDesk from './StudyDesk.jsx'
import WallCalendar from './WallCalendar.jsx'
import WallClock from './WallClock.jsx'
import './StudyRoom.css'

/**
 * StudyRoom
 * Composes the layered 2D pixel-art study room scene.
 * Background, decorative props, character, desk, and interactive objects
 * live on separate layers so any layer can later swap to sprite assets.
 */
function StudyRoom({
  onOpenTimer,
  onOpenCalendar,
  onOpenProgress,
  isTimerRunning = false,
  formattedTimer = '25:00',
}) {
  return (
    <div className="room-frame" aria-label="Girl's cozy pixel-art study room">
      {/* Layer 1: Room Backdrop (Wall, Wainscoting, Wooden Floor, Cozy Rug) */}
      <div className="room-wall" />
      <div className="room-wainscoting" />
      <div className="room-floor" />
      <div className="room-rug" />

      {/* Layer 2: Decorative Window with Curtains & Sill Plant */}
      <div className="room-layer room-window" aria-hidden="true">
        <svg
          viewBox="0 0 42 40"
          className="pixel-art room-window__sprite"
          shapeRendering="crispEdges"
        >
          {/* Outer Window Frame */}
          <rect x="2" y="2" width="38" height="33" fill="#42352F" />
          {/* Morning Sky */}
          <rect x="4" y="4" width="34" height="28" fill="#DCEAF2" />
          <rect x="4" y="20" width="34" height="12" fill="#F6E6C9" />
          {/* Warm Sun */}
          <rect x="27" y="7" width="6" height="6" fill="#E9C46A" />
          {/* Drifting Pixel Cloud */}
          <g className="room-window__cloud">
            <rect x="9" y="10" width="9" height="3" fill="#FFFBF4" />
            <rect x="11" y="8" width="5" height="2" fill="#FFFBF4" />
          </g>
          {/* Distant Rolling Sage Hills */}
          <rect x="4" y="25" width="34" height="7" fill="#A3B18A" />
          <rect x="8" y="23" width="12" height="2" fill="#A3B18A" />
          {/* Window Wood Crossbars */}
          <rect x="20" y="4" width="2" height="28" fill="#9B7653" />
          <rect x="4" y="17" width="34" height="2" fill="#9B7653" />
          {/* Dusty Pink Curtains */}
          <rect x="4" y="4" width="6" height="28" fill="#DDA6A0" />
          <rect x="32" y="4" width="6" height="28" fill="#DDA6A0" />
          <rect x="4" y="19" width="5" height="2" fill="#E9C46A" />
          <rect x="33" y="19" width="5" height="2" fill="#E9C46A" />
          {/* Wooden Windowsill */}
          <rect x="0" y="33" width="42" height="4" fill="#42352F" />
          <rect x="1" y="34" width="40" height="2" fill="#9B7653" />
          {/* Tiny Sill Plant */}
          <rect x="16" y="29" width="5" height="4" fill="#42352F" />
          <rect x="17" y="30" width="3" height="3" fill="#BA807A" />
          <rect x="16" y="26" width="2" height="3" fill="#A3B18A" />
          <rect x="19" y="25" width="2" height="4" fill="#7F8E68" />
        </svg>
      </div>

      {/* Decorative Wall Shelf with Books & Trailing Plant */}
      <div className="room-layer room-shelf" aria-hidden="true">
        <svg
          viewBox="0 0 36 22"
          className="pixel-art room-shelf__sprite"
          shapeRendering="crispEdges"
        >
          {/* Shelf Plank */}
          <rect x="2" y="13" width="32" height="3" fill="#42352F" />
          <rect x="3" y="14" width="30" height="1" fill="#9B7653" />
          <rect x="6" y="16" width="2" height="3" fill="#7A5A3E" />
          <rect x="28" y="16" width="2" height="3" fill="#7A5A3E" />
          {/* Books on Shelf */}
          <rect x="5" y="6" width="4" height="7" fill="#DDA6A0" />
          <rect x="9" y="7" width="3" height="6" fill="#E9C46A" />
          <rect x="12" y="5" width="4" height="8" fill="#A3B18A" />
          {/* Potted Trailing Ivy */}
          <rect x="23" y="9" width="6" height="4" fill="#42352F" />
          <rect x="24" y="10" width="4" height="3" fill="#F6F0E6" />
          <rect x="22" y="6" width="8" height="3" fill="#A3B18A" />
          <rect x="28" y="10" width="2" height="7" fill="#7F8E68" />
          <rect x="29" y="15" width="2" height="4" fill="#A3B18A" />
        </svg>
      </div>

      {/* Decorative Framed Pixel Poster */}
      <div className="room-layer room-poster" aria-hidden="true">
        <svg
          viewBox="0 0 22 24"
          className="pixel-art room-shelf__sprite"
          shapeRendering="crispEdges"
        >
          <rect x="1" y="1" width="20" height="22" fill="#42352F" />
          <rect x="2" y="2" width="18" height="20" fill="#9B7653" />
          <rect x="4" y="4" width="14" height="16" fill="#F6F0E6" />
          {/* Cozy Sunset & Mountain Print */}
          <rect x="5" y="5" width="12" height="8" fill="#DDA6A0" />
          <rect x="9" y="7" width="4" height="4" fill="#E9C46A" />
          <polygon points="5,19 10,11 15,19" fill="#A3B18A" />
          <polygon points="10,19 14,13 17,19" fill="#7F8E68" />
        </svg>
      </div>

      {/* Layer 3: Interactive Wall Objects */}
      <WallClock
        onOpenTimer={onOpenTimer}
        isTimerRunning={isTimerRunning}
        formattedTimer={formattedTimer}
      />

      <WallCalendar onOpenCalendar={onOpenCalendar} />

      {/* Layer 4: Main Character (Seated behind Desk) */}
      <GirlCharacter state="studying" isTimerRunning={isTimerRunning} />

      {/* Layer 5: Foreground Study Desk + Props */}
      <StudyDesk />

      {/* Layer 6: Interactive Arcade Machine & Corner Floor Plant */}
      <ArcadeMachine onOpenProgress={onOpenProgress} />

      <div className="room-layer room-floor-plant" aria-hidden="true">
        <svg
          viewBox="0 0 22 34"
          className="pixel-art room-floor-plant__sprite"
          shapeRendering="crispEdges"
        >
          {/* Tall Corner Plant Pot */}
          <rect x="6" y="22" width="10" height="10" fill="#42352F" />
          <rect x="7" y="23" width="8" height="8" fill="#DDA6A0" />
          <rect x="5" y="20" width="12" height="3" fill="#42352F" />
          <rect x="6" y="21" width="10" height="1" fill="#BA807A" />
          {/* Leafy Stems */}
          <rect x="10" y="9" width="2" height="11" fill="#7F8E68" />
          <rect x="6" y="12" width="4" height="4" fill="#A3B18A" />
          <rect x="12" y="10" width="5" height="4" fill="#A3B18A" />
          <rect x="4" y="6" width="5" height="4" fill="#7F8E68" />
          <rect x="12" y="5" width="4" height="4" fill="#7F8E68" />
          <rect x="8" y="3" width="5" height="5" fill="#A3B18A" />
        </svg>
      </div>
    </div>
  )
}

export default StudyRoom
