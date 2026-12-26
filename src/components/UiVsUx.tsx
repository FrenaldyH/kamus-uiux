/**
 * UiVsUx
 *
 * Two pictures side by side: UI is what you see, UX is how it feels to use.
 */
import { box, label, line, lines, picture } from './picture'

export function UiVsUx() {
  return (
    <section className="band">
      <div className="in">
        <h2>UI itu yang terlihat, UX itu yang dirasakan</h2>
        <div className="two">
          <div className="term">
            <div className="pic">
              {picture(
                box(75, 12, 110, 136, 'paper', 10),
                box(75, 12, 110, 136, 'outline', 10),
                box(87, 24, 86, 50, 'mint', 6),
                lines(87, 84, 86, 2),
                box(87, 116, 86, 22, 'ink', 6),
                label(130, 131, 'Beli', 'onInk'),
              )}
            </div>
            <h3>UI (User Interface)</h3>
            <p>Tampilan yang kamu lihat dan sentuh: warna, tombol, huruf, dan jarak.</p>
          </div>
          <div className="term">
            <div className="pic">
              {picture(
                label(14, 34, 'Berbelit', '', 'start'),
                ...[14, 62, 110, 158, 206].map((x) => box(x, 44, 38, 24)),
                line('M54 56h6M102 56h6M150 56h6M198 56h6'),
                label(14, 106, 'Mudah', '', 'start'),
                box(14, 116, 38, 24, 'mint'),
                line('M54 128h6'),
                box(62, 116, 38, 24, 'mint'),
                label(112, 132, 'selesai', 'muted', 'start'),
              )}
            </div>
            <h3>UX (User Experience)</h3>
            <p>
              Pengalaman memakainya: mudah atau membingungkan, cepat atau berbelit. Tampilan yang indah tetap punya UX
              buruk kalau membeli barang butuh lima langkah.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
