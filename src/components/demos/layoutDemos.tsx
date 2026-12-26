/**
 * Live demos for the layout and visual groups: Breakpoint, Sticky, Shadow
 *
 * BreakpointDemo draws a screen scaled so that MAX_WIDTH fills the box, and switches from three
 * columns to one below 768px, the way a CSS media query would.
 */
import { useState } from 'react'

const MAX_WIDTH = 1280

export function BreakpointDemo() {
  const [width, setWidth] = useState(1024)
  const columns = width >= 768 ? 3 : 1

  return (
    <div className="live">
      <div className="bp">
        <div style={{ width: `${(width / MAX_WIDTH) * 100}%`, gridTemplateColumns: `repeat(${columns}, 1fr)` }}>
          <i />
          <i />
          <i />
        </div>
        <output>
          {width}px, {columns} kolom
        </output>
        <input
          type="range"
          min={360}
          max={MAX_WIDTH}
          value={width}
          aria-label="Lebar layar"
          onChange={(event) => setWidth(Number(event.target.value))}
        />
      </div>
    </div>
  )
}

export function StickyDemo() {
  return (
    <div className="stick" tabIndex={0} role="group" aria-label="Contoh sticky">
      <b>Saya sticky</b>
      {Array.from({ length: 12 }, (_, i) => (
        <i key={i} />
      ))}
    </div>
  )
}

export function ShadowDemo() {
  return (
    <div className="live">
      <div className="raised" />
    </div>
  )
}
