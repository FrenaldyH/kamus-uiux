/**
 * Phrases
 *
 * Everyday complaints next to the same request in design terms (data/phrases.ts).
 * highlight() splits the text at each asterisk, so every odd piece was between two of them.
 */
import { phrases } from '../data/phrases'

const highlight = (text: string) =>
  text.split('*').map((piece, i) => (i % 2 === 1 ? <mark key={i}>{piece}</mark> : piece))

export function Phrases() {
  return (
    <section className="band flush">
      <div className="in">
        <h2>Dari bahasa sehari-hari ke istilah desain</h2>
        <ul className="say2">
          {phrases.map((phrase) => (
            <li key={phrase.everyday}>
              <span>“{phrase.everyday}”</span>
              <b>{highlight(phrase.design)}</b>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
