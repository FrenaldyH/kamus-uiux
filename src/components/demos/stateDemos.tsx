/**
 * Live demos for the states group, plus Feedback from the UX group
 *
 * Most are pure CSS (see "Live demo controls" in index.css). TransitionDemo and FeedbackDemo keep
 * state, because the point is what changes after a click.
 */
import { useState } from 'react'

export function HoverDemo() {
  return (
    <div className="live">
      <button type="button" className="btn hov">
        Arahkan mouse
      </button>
    </div>
  )
}

export function FocusDemo() {
  return (
    <div className="live">
      <span className="ring">
        <button type="button" className="btn">
          Sedang focus
        </button>
      </span>
    </div>
  )
}

export function DisabledDemo() {
  return (
    <div className="live">
      <button type="button" className="btn" disabled>
        Kirim
      </button>
    </div>
  )
}

export function LoadingDemo() {
  return (
    <div className="live">
      <div className="spin" />
      <span>Memuat</span>
    </div>
  )
}

export function SkeletonDemo() {
  return (
    <div className="live">
      <div className="sk">
        <i />
        <i />
        <i />
      </div>
    </div>
  )
}

export function EmptyStateDemo() {
  return (
    <div className="live">
      <b>Belum ada proyek</b>
      <button type="button" className="btn">
        Tambah proyek
      </button>
    </div>
  )
}

export function ErrorStateDemo() {
  return (
    <div className="live">
      <label htmlFor="demo-error">Email</label>
      <input
        className="fld bad"
        id="demo-error"
        defaultValue="nama@"
        autoComplete="off"
        aria-invalid
        aria-describedby="demo-error-text"
      />
      <span className="err" id="demo-error-text">
        Email belum lengkap
      </span>
    </div>
  )
}

export function TransitionDemo() {
  const [moved, setMoved] = useState(false)

  return (
    <div className="live">
      <button
        type="button"
        className="slide"
        aria-pressed={moved}
        aria-label="Gerakkan kotak"
        onClick={() => setMoved(!moved)}
      >
        <i />
      </button>
      <span>Klik kotak</span>
    </div>
  )
}

export function FeedbackDemo() {
  const [likes, setLikes] = useState(0)

  return (
    <div className="live">
      <button type="button" className="btn" onClick={() => setLikes(likes + 1)}>
        Suka: {likes}
      </button>
      <span>{likes === 0 ? 'Klik dan lihat reaksinya' : 'Angkanya berubah: itu feedback'}</span>
    </div>
  )
}
