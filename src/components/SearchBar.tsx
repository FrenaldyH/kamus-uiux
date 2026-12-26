/**
 * SearchBar
 *
 * Sticky bar with links to every group and the search field. The text itself is kept in App.
 */
import { groups } from '../data/groups'

type SearchBarProps = { query: string; onChange: (query: string) => void }

export function SearchBar({ query, onChange }: SearchBarProps) {
  return (
    <nav className="bar" aria-label="Bagian kamus">
      <div className="in">
        <div className="scroll">
          {groups.map((group) => (
            <a key={group.id} href={`#${group.id}`} onClick={() => onChange('')}>
              {group.title}
            </a>
          ))}
        </div>
        <input
          className="search"
          type="search"
          placeholder="Cari istilah"
          aria-label="Cari istilah"
          value={query}
          onChange={(event) => onChange(event.target.value)}
        />
      </div>
    </nav>
  )
}
