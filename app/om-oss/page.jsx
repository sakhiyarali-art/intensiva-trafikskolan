import Link from "next/link";
import { PageHero, CTA } from "@/components/Block";
import { Reveal, SplitHeading } from "@/components/anim";

export const metadata = { title: "Om oss" };

export default function OmOss() {
  return (
    <>
      <PageHero etikett="Om oss" titel="En trygg utbildning hela vägen till körkortet" text="Vi vet hur mycket ett körkort betyder, och vilken frihet det ger." />
      <section className="sektion">
        <div className="container grid grid-2 grid--mitt grid--luft">
          <div>
            <SplitHeading>Vilka vi är</SplitHeading>
            <Reveal>
              <p>Intensiva Trafikskolan är en trafikskola mitt i Örebro. Vi förstår längtan efter körkortet och friheten det ger, men också att man som elev behöver stöd och trygg vägledning på vägen.</p>
              <p>Hos oss får du en trygg utbildning som räcker hela vägen till körkortet. Vi har låga priser, tydliga paket och säljer aldrig på dig lektioner du inte behöver.</p>
              <p>Vi arbetar i samarbete med STR, Sveriges Trafikutbildares Riksförbund.</p>
              <Link className="knapp knapp--gul" href="/kontakt">Kontakta oss</Link>
            </Reveal>
          </div>
          <Reveal>
            <img
              src="https://i0.wp.com/www.intensivatrafikskolan.se/wp-content/uploads/2021/10/christin-hume-Hcfwew744z4-unsplash-1-scaled.jpg?fit=1200%2C800&ssl=1"
              alt="Elev och lärare"
              className="bild-rundad"
            />
          </Reveal>
        </div>
      </section>
      <section className="sektion sektion--ljus">
        <Reveal className="container grid grid-3">
          <div className="kort"><div className="ikon">🛡️</div><h3>Trygghet</h3><p>Lugna och erfarna lärare som anpassar sig efter dig.</p></div>
          <div className="kort"><div className="ikon">⚡</div><h3>Snabbt &amp; smidigt</h3><p>Effektiv utbildning som tar dig till körkortet utan omvägar.</p></div>
          <div className="kort"><div className="ikon">💛</div><h3>Ärlighet</h3><p>Raka besked om var du står och hur många lektioner du behöver.</p></div>
        </Reveal>
      </section>
      <CTA />
    </>
  );
}
