/**
 * TermGroup
 *
 * One titled group of dictionary entries: picture, name, meaning, example request, and, when the term
 * has a `detail`, a fold with the deeper explanation. The fold is a native <details> element.
 */
import type { Detail, Group } from '../types'

// Site name shown on the source link, e.g. "nngroup.com"
const siteName = (url: string) => new URL(url).hostname.replace('www.', '')

function More({ name, detail }: { name: string; detail: Detail }) {
  return (
    <details className="more">
      <summary aria-label={`Pelajari lebih dalam: ${name}`}>Pelajari lebih dalam</summary>
      <dl>
        <dt>Kenapa</dt>
        <dd>{detail.why}</dd>
        <dt>Kapan dipakai</dt>
        <dd>{detail.when}</dd>
        <dt>Hindari</dt>
        <dd>{detail.avoid}</dd>
        <dt>Sumber</dt>
        <dd>
          <a href={detail.source}>{siteName(detail.source)}</a>
        </dd>
      </dl>
    </details>
  )
}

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
              {term.detail && <More name={term.name} detail={term.detail} />}
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
