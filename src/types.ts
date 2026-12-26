/**
 * Shared data types
 *
 *   Term    one dictionary entry: name, meaning, an example request, and its picture
 *           (an SVG from components/picture.tsx or a live demo from components/demos)
 *   Group   a titled list of terms; `id` is also the #anchor in the page address
 *   Phrase  an everyday complaint and the same request in design terms (*word* gets highlighted)
 *   Part    one tappable part of the sample page in the hero
 */
import type { ReactNode } from 'react'

export type Term = { name: string; meaning: string; example: string; picture: ReactNode }
export type Group = { id: string; title: string; terms: Term[] }
export type Phrase = { everyday: string; design: string }
export type Part = { name: string; meaning: string; example: string }
