/**
 * All dictionary groups, in page order. To add a group, create a file next to this one and list it
 * here; the links in the sticky bar follow automatically.
 */
import type { Group } from '../../types'
import { accessibility } from './accessibility'
import { advancedResearch } from './advancedResearch'
import { charts } from './charts'
import { color } from './color'
import { components } from './components'
import { forms } from './forms'
import { layout } from './layout'
import { metrics } from './metrics'
import { mobile } from './mobile'
import { patterns } from './patterns'
import { principles } from './principles'
import { process } from './process'
import { psychology } from './psychology'
import { research } from './research'
import { states } from './states'
import { styles } from './styles'
import { tools } from './tools'
import { ux } from './ux'
import { visual } from './visual'
import { writing } from './writing'

export const groups: Group[] = [
  layout,
  components,
  forms,
  states,
  visual,
  color,
  styles,
  principles,
  psychology,
  patterns,
  mobile,
  writing,
  accessibility,
  charts,
  ux,
  process,
  research,
  advancedResearch,
  metrics,
  tools,
]
