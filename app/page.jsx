import Link from "next/link";
import { SplitHeading, SplitLines, Reveal, CountUp, RoadLine, RoadScroll, Magnet } from "@/components/anim";
import { SectionHead, Korpaket, CTA } from "@/components/Block";
import { SHOP_LANK, omdomen, BAS } from "@/data/content";


export default function Start() {
  const betyg = 4.9;

  return (
    <>
      <section className="hero">
        <RoadLine />
        <div className="container">
          <span className="etikett">Trafikskola i Örebro</span>
          <SplitHeading as="h1" scroll={false}>
            Hos oss tar du ditt körkort på ett tryggt sätt
          </SplitHeading>
          <SplitLines scroll={false} delay={0.6}>
            Ta ditt körkort snabbt och smidigt. Kvalitet till låga priser, och inga onödiga lektioner.
          </SplitLines>
          <Reveal className="knapp-rad">
            <Magnet><a className="knapp knapp--gul" href={SHOP_LANK.lektioner}>Köp körlektioner</a></Magnet>
            <Magnet><Link className="knapp knapp--kontur" href="/priser">Se priser &amp; paket</Link></Magnet>
          </Reveal>
          <Reveal className="hero-fakta">
            <div><strong><CountUp to={890} suffix=" kr" /></strong><span>per körlektion (70 min)</span></div>
            <div><strong><CountUp to={Number(betyg.toFixed(1))} decimals={1} suffix=" / 5" /></strong><span>i betyg från våra elever</span></div>
            <div><strong>STR</strong><span>i samarbete med</span></div>
          </Reveal>
        </div>
      </section>

      <section className="sektion">
        <div className="container">
          <SectionHead
            etikett="Våra utbildningar"
            titel="Allt du behöver för ditt körkort"
            text="Från första lektionen till uppkörningen. Vi hjälper dig hela vägen."
          />
          <Reveal className="grid grid-3">
            <Link className="kort" href="/b-korkort">
              <div className="ikon">🚗</div><h3>B-körkort</h3>
              <p>Körlektioner för manuell och automat, med erfarna lärare.</p>
              <strong className="las-mer">Läs mer →</strong>
            </Link>
            <Link className="kort" href="/am-korkort">
              <div className="ikon">🛵</div><h3>AM-körkort</h3>
              <p>Moped klass I, EU-moped och traktor. Allt ingår i ett paket för 9 500 kr.</p>
              <strong className="las-mer">Läs mer →</strong>
            </Link>
            <Link className="kort" href="/kurser">
              <div className="ikon">⚠️</div><h3>Riskutbildning</h3>
              <p>Riskettan och Risktvåan (halkbana), obligatoriskt för B-körkort.</p>
              <strong className="las-mer">Läs mer →</strong>
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="sektion utan-topp">
        <div className="container">
          <SectionHead etikett="Så funkar det" titel="Vägen till ditt körkort" text="Scrolla och följ bilen hela vägen från tillstånd till körkort." />
          <RoadScroll steg={["Körkortstillstånd", "Körlektioner", "Riskettan & Risktvåan", "Prov hos Trafikverket", "Körkort! 🎉"]} />
        </div>
      </section>

      <section className="sektion sektion--ljus">
        <div className="container">
          <SectionHead
            etikett="Körpaket"
            titel="Spara pengar med ett paket"
            text="Välj det paket som passar dig. Alla paket inkluderar uppvärmning och lån av bil till körprovet."
          />
          <Korpaket />
          <p className="not center"><Link href="/priser">Se hela prislistan →</Link></p>
        </div>
      </section>

      <section className="sektion">
        <div className="container">
          <SectionHead etikett="Varför Intensiva?" titel="Därför väljer elever oss" />
          <Reveal className="grid grid-3">
            <div className="kort"><div className="ikon">💰</div><h3>Låga priser</h3><p>Tydliga priser utan dolda avgifter. Du betalar bara för det du behöver.</p></div>
            <div className="kort"><div className="ikon">🎯</div><h3>Inga onödiga lektioner</h3><p>Vi säljer inte på dig fler lektioner än du behöver för att klara provet.</p></div>
            <div className="kort"><div className="ikon">🤝</div><h3>Trygg utbildning</h3><p>Erfarna lärare som stöttar dig hela vägen till körkortet.</p></div>
          </Reveal>
        </div>
      </section>

      <section className="sektion sektion--mork">
        <div className="container">
          <div className="center sektion-huvud">
            <span className="etikett">Omdömen</span>
            <SplitHeading>Vad våra elever säger</SplitHeading>
            <div className="betyg-badge"><strong>4,9</strong> ★★★★★ <span>i betyg</span></div>
          </div>
          <Reveal className="grid grid-3">
            {omdomen.map((o) => (
              <blockquote className="kort omdome" key={o.namn}>
                <div className="omdome-topp">
                  <span className="omdome-foto omdome-initial">{o.namn.charAt(0)}</span>
                  <div>
                    <cite>{o.namn}</cite>
                    <div className="stjarnor">{"★".repeat(o.betyg)}</div>
                  </div>
                </div>
                <p className="omdome-text">{o.text}</p>
              </blockquote>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="sektion utan-botten">
        <Reveal className="container partner">
          <span>I samarbete med</span>
          <a href="https://www.str.se/">
            <img src={`${BAS}/str-logo.png`} alt="STR – Sveriges Trafikutbildares Riksförbund" />
          </a>
        </Reveal>
      </section>

      <CTA />
    </>
  );
}

