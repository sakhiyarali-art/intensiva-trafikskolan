import { PageHero } from "./Block";
import { Reveal } from "./anim";

// Gör om [text](url), webbadresser och e-postadresser till länkar.
const MONSTER = /\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)|(https?:\/\/[^\s)]+)|([\w.+-]+@[\w-]+\.[\w.]+[a-z])/gi;

function Text({ children }) {
  const delar = [];
  let senast = 0;
  for (const m of children.matchAll(MONSTER)) {
    if (m.index > senast) delar.push(children.slice(senast, m.index));
    if (m[1]) delar.push(<a key={m.index} href={m[2]} target="_blank" rel="noopener noreferrer">{m[1]}</a>);
    else if (m[3]) delar.push(<a key={m.index} href={m[3]} target="_blank" rel="noopener noreferrer">{m[3]}</a>);
    else delar.push(<a key={m.index} href={`mailto:${m[4]}`}>{m[4]}</a>);
    senast = m.index + m[0].length;
  }
  delar.push(children.slice(senast));
  return <>{delar}</>;
}

function Block({ b }) {
  if (b.typ === "ul") return <ul>{b.punkter.map((p) => <li key={p}><Text>{p}</Text></li>)}</ul>;
  if (b.typ === "h3") return <h3><Text>{b.text}</Text></h3>;
  if (b.typ === "h4") return <h4><Text>{b.text}</Text></h4>;
  if (b.typ === "rader") return <p className="juridik-rader">{b.rader.map((r) => <span key={r}>{r}</span>)}</p>;
  return <p><Text>{b.text}</Text></p>;
}

// Gemensam layout för Köpvillkor och Integritetspolicy.
export default function JuridikSida({ text }) {
  return (
    <>
      <PageHero etikett="Information" titel={text.titel} text={text.ingress} />
      <section className="sektion">
        <div className="container container--smal juridik">
          {text.foretag && (
            <address className="kort juridik-foretag">
              {text.foretag.map((rad) => <span key={rad}><Text>{rad}</Text></span>)}
            </address>
          )}
          {text.avsnitt.map((a) => (
            // Hela avsnittet tonar in som en enhet, så långa avsnitt inte dröjer.
            <Reveal as="section" key={a.rubrik} className="juridik-avsnitt">
              <div>
                <h2>{a.rubrik}</h2>
                {a.block.map((b, i) => <Block key={i} b={b} />)}
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
