/**
 * App
 *
 * Page order: Anatomy (hero), UiVsUx, Phrases, then the sticky bar and the dictionary itself.
 * The search text lives here because two places need it: the bar writes it, the groups read it.
 * A term matches when its name, meaning, or example contains the text.
 */
import { useState } from 'react'
import { Anatomy } from './components/Anatomy'
import { Phrases } from './components/Phrases'
import { SearchBar } from './components/SearchBar'
import { TermGroup } from './components/TermGroup'
import { UiVsUx } from './components/UiVsUx'
import { groups } from './data/groups'
import type { Term } from './types'

export function App() {
  const [query, setQuery] = useState('')
  const needle = query.trim().toLowerCase()
  const matches = (term: Term) =>
    [term.name, term.meaning, term.example].some((text) => text.toLowerCase().includes(needle))
  const visible = groups
    .map((group) => ({ ...group, terms: group.terms.filter(matches) }))
    .filter((group) => group.terms.length > 0)

  return (
    <>
      <Anatomy />
      <UiVsUx />
      <Phrases />
      <SearchBar query={query} onChange={setQuery} />
      <main>
        {visible.map((group) => (
          <TermGroup key={group.id} group={group} />
        ))}
        {visible.length === 0 && (
          <p className="band">Istilah itu belum ada di kamus ini. Coba kata lain, misalnya “jarak” atau “tombol”.</p>
        )}
      </main>
    </>
  )
}
