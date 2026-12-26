/**
 * TermGroup
 *
 * One titled group of dictionary entries: picture, name, meaning, example request.
 */
import type { Group } from '../types'

export function TermGroup({ group }: { group: Group }) {
  return (
    <section className="group band" id={group.id}>
      <div className="in">
        <h2>{group.title}</h2>
        <div className="terms">
          {group.terms.map((term) => (
            <article key={term.name} className="term">
              <div className="pic">{term.picture}</div>
              <h3>{term.name}</h3>
              <p>{term.meaning}</p>
              <q>{term.example}</q>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
