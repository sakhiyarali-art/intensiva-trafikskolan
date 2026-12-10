// Återanvändbara sektioner: sidhuvud för undersidor, körpaket, prislistor, CTA.
import { SplitHeading, SplitLines, Reveal, Magnet } from "./anim";
import { SHOP, kontakt, korpaket, kr } from "@/data/content";

export function PageHero({ etikett, titel, text }) {
  return (
    <section className="sidhero">
      <div className="container">
        <span className="etikett">{etikett}</span>
        <SplitHeading as="h1" scroll={false}>{titel}</SplitHeading>
        {text && <SplitLines scroll={false} delay={0.3}>{text}</SplitLines>}
      </div>
    </section>
  );
}

export function SectionHead({ etikett, titel, text }) {
  return (
    <div className="center sektion-huvud">
      {etikett && <span className="etikett">{etikett}</span>}
      <SplitHeading>{titel}</SplitHeading>
      {text && <SplitLines className="ingress">{text}</SplitLines>}
    </div>
  );
}

export function Korpaket() {
  return (
    <Reveal className="grid grid-3">
      {korpaket.map((p) => (
        <article key={p.namn} className={`kort paket${p.popular ? " paket--popular" : ""}`}>
          {p.popular && <span className="badge">Populärast</span>}
          <h3>{p.namn}</h3>
          <div className="pris">
            {p.pris.toLocaleString("sv-SE")} <small>kr</small>
          </div>
          <ul className="lista">
            {p.innehall.map((r) => <li key={r}>{r}</li>)}
          </ul>
          <a className={`knapp ${p.popular ? "knapp--gul" : "knapp--vit"}`} href={p.lank}>
            Köp {p.namn.toLowerCase()}
          </a>
        </article>
      ))}
    </Reveal>
  );
}

export function PrisTabell({ rubrik, rader }) {
  return (
    <table className="pristabell">
      <thead><tr><th>{rubrik}</th><th>Pris</th><th aria-label="Köp"></th></tr></thead>
      <tbody>
        {rader.map((r) => (
          <tr key={r.namn ?? r.antal}>
            <td>{r.namn ?? r.antal}</td>
            <td className="pris-cell">{kr(r.pris)}</td>
            <td className="kop-cell">{r.lank && <a className="kop-lank" href={r.lank}>Köp →</a>}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export function Steg({ steg }) {
  return (
    <Reveal className="steg">
      {steg.map((s, i) => (
        <div className="steg-rad" key={s.titel}>
          <div className="steg-nr">{i + 1}</div>
          <div><h3>{s.titel}</h3><p>{s.text}</p></div>
        </div>
      ))}
    </Reveal>
  );
}

export function CTA() {
  return (
    <section className="sektion">
      <div className="container">
        <div className="cta">
          <div>
            <SplitHeading>Redo att börja köra?</SplitHeading>
            <p>Köp lektioner eller paket direkt i vår e-handel, eller ring oss så hjälper vi dig.</p>
          </div>
          <div className="knapp-rad">
            <Magnet><a className="knapp knapp--vit" href={SHOP}>Till E-Handel</a></Magnet>
            <Magnet><a className="knapp knapp--kontur" href={`tel:${kontakt.telefonLank}`}>Ring {kontakt.telefon}</a></Magnet>
          </div>
        </div>
      </div>
    </section>
  );
}
