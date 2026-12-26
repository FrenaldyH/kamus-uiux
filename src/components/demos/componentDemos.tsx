/**
 * Live demos for the components group
 *
 * One small component per term, shown inside the 176px picture box. Those that react to clicks keep
 * their own state: TabsDemo, ModalDemo, ToastDemo. The rest rely on the browser's own behavior.
 *   ModalDemo     moves keyboard focus into the box when it opens and back when it closes
 *   ToastDemo     hides itself after 2.5 seconds; each click changes `shownAt`, restarting the timer
 *   CarouselDemo  is a native scroller; the buttons only scroll it by one slide
 */
import { useEffect, useRef, useState } from 'react'

export function ButtonDemo() {
  return (
    <div className="live">
      <button type="button" className="btn">
        Primary
      </button>
      <button type="button" className="btn alt">
        Secondary
      </button>
    </div>
  )
}

export function InputDemo() {
  return (
    <div className="live">
      <label htmlFor="demo-email">Label: Email</label>
      <input className="fld" id="demo-email" placeholder="nama@contoh.com" autoComplete="off" />
    </div>
  )
}

export function DropdownDemo() {
  return (
    <div className="live">
      <label htmlFor="demo-city">Pilih kota</label>
      <select className="fld" id="demo-city">
        <option>Surabaya</option>
        <option>Jakarta</option>
        <option>Bandung</option>
      </select>
    </div>
  )
}

export function ChoiceDemo() {
  return (
    <div className="live">
      <div className="choices">
        <label className="opt">
          <input type="checkbox" defaultChecked />
          Go
        </label>
        <label className="opt">
          <input type="radio" name="demo-answer" defaultChecked />
          Ya
        </label>
        <label className="opt">
          <input type="checkbox" defaultChecked />
          React
        </label>
        <label className="opt">
          <input type="radio" name="demo-answer" />
          Tidak
        </label>
      </div>
    </div>
  )
}

export function ToggleDemo() {
  return (
    <div className="live">
      <label className="opt">
        <input className="sw" type="checkbox" role="switch" defaultChecked />
        Notifikasi
      </label>
    </div>
  )
}

export function TabsDemo() {
  const [selected, setSelected] = useState('Kuliah')

  return (
    <div className="live">
      <div className="tabs" role="tablist">
        {['Kuliah', 'Kerja'].map((tab) => (
          <button key={tab} type="button" role="tab" aria-selected={tab === selected} onClick={() => setSelected(tab)}>
            {tab}
          </button>
        ))}
      </div>
      <p role="tabpanel">Isi tab {selected}</p>
    </div>
  )
}

export function AccordionDemo() {
  return (
    <div className="live">
      <details>
        <summary>Apa itu accordion?</summary>
        <p>Isi yang bisa dilipat.</p>
      </details>
    </div>
  )
}

export function ModalDemo() {
  const [open, setOpen] = useState(false)
  const opener = useRef<HTMLButtonElement>(null)

  const close = () => {
    setOpen(false)
    opener.current?.focus()
  }

  return (
    <>
      <div className="live">
        <button type="button" ref={opener} className="btn" onClick={() => setOpen(true)}>
          Buka modal
        </button>
      </div>
      {open && (
        <div className="over" role="dialog" aria-label="Contoh modal">
          <div>
            <b>Hapus file ini?</b>
            <button type="button" className="btn" autoFocus onClick={close}>
              Tutup
            </button>
          </div>
        </div>
      )}
    </>
  )
}

export function TooltipDemo() {
  return (
    <div className="live">
      <div className="tip">
        <button type="button" className="btn alt" aria-describedby="demo-tooltip">
          Arahkan ke sini
        </button>
        <span role="tooltip" id="demo-tooltip">
          Saya tooltip
        </span>
      </div>
    </div>
  )
}

export function ToastDemo() {
  const [shownAt, setShownAt] = useState<number | null>(null)

  useEffect(() => {
    if (shownAt === null) return
    const timer = setTimeout(() => setShownAt(null), 2500)
    return () => clearTimeout(timer)
  }, [shownAt])

  return (
    <>
      <div className="live">
        <button type="button" className="btn" onClick={() => setShownAt(Date.now())}>
          Simpan
        </button>
      </div>
      <div role="status">{shownAt !== null && <div className="toast">Tersimpan</div>}</div>
    </>
  )
}

export function TagDemo() {
  return (
    <div className="live">
      <div className="chips">
        <span>React</span>
        <span>Go</span>
        <span className="f">Baru</span>
      </div>
    </div>
  )
}

export function CarouselDemo() {
  const track = useRef<HTMLDivElement>(null)
  const move = (direction: 1 | -1) => track.current?.scrollBy({ left: direction * 220, behavior: 'smooth' })

  return (
    <div className="live">
      <div className="car" ref={track} tabIndex={0} role="group" aria-label="Contoh carousel">
        <i>Foto 1</i>
        <i>Foto 2</i>
        <i>Foto 3</i>
      </div>
      <div className="chips">
        <button type="button" className="btn alt" aria-label="Sebelumnya" onClick={() => move(-1)}>
          ←
        </button>
        <button type="button" className="btn alt" aria-label="Berikutnya" onClick={() => move(1)}>
          →
        </button>
      </div>
    </div>
  )
}

export function BreadcrumbDemo() {
  return (
    <div className="live">
      <p>
        Beranda / Proyek / <b>Buddy</b>
      </p>
    </div>
  )
}
