/**
 * All dictionary groups, in page order. To add a group, create a file next to this one and list it
 * here; the links in the sticky bar follow automatically.
 */
import type { Group } from '../../types'
import { components } from './components'
import { layout } from './layout'
import { states } from './states'
import { ux } from './ux'
import { visual } from './visual'

export const groups: Group[] = [layout, components, states, visual, ux]
