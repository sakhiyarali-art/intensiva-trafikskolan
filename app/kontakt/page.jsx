import { PageHero } from "@/components/Block";
import { Reveal } from "@/components/anim";
import KontaktFormular from "@/components/KontaktFormular";
import { kontakt } from "@/data/content";

export const metadata = { title: "Kontakt" };

export default function Kontakt() {
  return (
    <>
      <PageHero etikett="Kontakt" titel="Kontakta oss" text="Har du frågor? Ring, mejla eller skicka ett meddelande så hör vi av oss." />
      <section className="sektion">
        <div className="container grid grid-2 grid--topp grid--luft">
          <Reveal as="ul" className="kontaktlista">
            <li><div className="ikon">📍</div><div><strong>Besöksadress</strong><br />{kontakt.adress}, {kontakt.postort}</div></li>
            <li><div className="ikon">📞</div><div><strong>Telefon</strong><br /><a href={`tel:${kontakt.telefonLank}`}>{kontakt.telefon}</a></div></li>
            <li><div className="ikon">✉️</div><div><strong>E-post</strong><br /><a href={`mailto:${kontakt.epost}`}>{kontakt.epost}</a></div></li>
            <li>
              <div className="ikon">🕒</div>
              <div>
                <strong>Öppettider</strong>
                <table className="oppettider"><tbody>
                  {kontakt.oppettider.map((o) => <tr key={o.dagar}><td>{o.dagar}</td><td>{o.tid}</td></tr>)}
                </tbody></table>
              </div>
            </li>
          </Reveal>
          <Reveal><KontaktFormular /></Reveal>
        </div>
      </section>
      <section className="sektion utan-topp">
        <div className="container">
          <iframe
            className="karta"
            title="Karta till Intensiva Trafikskolan"
            loading="lazy"
            src="https://maps.google.com/maps?q=Drottninggatan%2043%20%C3%96rebro&t=m&z=16&output=embed&iwloc=near"
          />
        </div>
      </section>
    </>
  );
}
