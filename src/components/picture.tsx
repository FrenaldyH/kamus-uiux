/**
 * SVG drawing helpers
 *
 * Small functions that work like drawing calls in C: give a position and a size, get a shape.
 * Every picture uses a 260 x 160 canvas; (0, 0) is the top left corner.
 *
 *   picture(...shapes)                        wraps the shapes in one <svg>
 *   box(x, y, w, h, color?, radius?)          rectangle
 *   dot(x, y, r, color?)                     circle; x and y are its center
 *   label(x, y, text, color?, anchor?, style?) text; anchor 'middle' centers it on x
 *   line(d, color?)                           SVG path, e.g. 'M0 0h40' = start at 0,0 and go right 40
 *   lines(x, y, width, count?, color?)        fake paragraph; the last line is shorter
 *
 * Colors are CSS classes from index.css: ink (dark), soft (gray), mint, paper (background),
 * outline, dashed; for text also onMint, onInk, muted.
 */
import { createElement, type CSSProperties, type ReactNode } from 'react'

type Fill = 'ink' | 'soft' | 'mint' | 'paper' | 'outline' | 'dashed'
type TextColor = '' | 'onMint' | 'onInk' | 'muted'

export const picture = (...shapes: ReactNode[]) =>
  createElement('svg', { viewBox: '0 0 260 160', 'aria-hidden': true }, ...shapes)

export const box = (x: number, y: number, w: number, h: number, color: Fill = 'soft', radius = 4) => (
  <rect x={x} y={y} width={w} height={h} rx={radius} className={color} />
)

export const dot = (x: number, y: number, r: number, color: Fill = 'mint') => (
  <circle cx={x} cy={y} r={r} className={color} />
)

export const label = (
  x: number,
  y: number,
  text: string,
  color: TextColor = '',
  anchor: 'start' | 'middle' = 'middle',
  style?: CSSProperties,
) => (
  <text x={x} y={y} className={color} textAnchor={anchor} style={style}>
    {text}
  </text>
)

export const line = (d: string, color: 'outline' | 'dashed' = 'outline') => <path d={d} className={color} />

export const lines = (x: number, y: number, width: number, count = 3, color: Fill = 'soft') => (
  <g>
    {Array.from({ length: count }, (_, i) => (
      <rect
        key={i}
        x={x}
        y={y + i * 12}
        width={i === count - 1 ? width * 0.6 : width}
        height={6}
        rx={3}
        className={color}
      />
    ))}
  </g>
)
