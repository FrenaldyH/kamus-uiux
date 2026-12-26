/**
 * Anatomy (hero)
 *
 * A sample page whose parts are buttons. Tapping one highlights it and shows its entry from
 * data/parts.ts. State: the name of the selected part.
 */
import { useState } from 'react'
import { parts } from '../data/parts'

export function Anatomy() {
  const [selected, setSelected] = useState('Hero')
  const part = parts.find((item) => item.name === selected)

  const partButton = (name: string, className?: string) => (
    <button type="button" className={className} aria-pressed={name === selected} onClick={() => setSelected(name)}>
      {name}
    </button>
  )

  return (
    <header className="hero band">
      <div className="in">
        <div className="top">
          <h1>Kamus UI/UX bergambar</h1>
          <p>Ketuk bagian halaman web di bawah ini untuk tahu namanya dan cara menyebutnya saat meminta perubahan.</p>
        </div>
        <div className="anat">
          <div className="site">
            {partButton('Navbar', 'wide')}
            {partButton('Sidebar')}
            <div className="main">
              <div className="herobox">
                {partButton('Hero')}
                {partButton('CTA')}
              </div>
              {partButton('Section')}
              <div className="three">
                {partButton('Card')}
                {partButton('Card')}
                {partButton('Card')}
              </div>
            </div>
            {partButton('Footer', 'wide')}
          </div>
          <div className="tell" aria-live="polite">
            {part && (
              <>
                <h2>{part.name}</h2>
                <p>{part.meaning}</p>
                <p>Contoh: “{part.example}”</p>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  )
}
