// Allt innehåll som ändras ofta (priser, kontakt, omdömen) ligger här.

export const SHOP = "https://elev.intensivatrafikskolan.se/shop";

// Direktlänkar till varje produkt i e-handeln
export const SHOP_LANK = {
  lektioner: `${SHOP}/b`,
  am: `${SHOP}/am-moped/am-paket`,
  riskettan: `${SHOP}/kurser/riskutbildning-del-1b`,
  risktvaan: `${SHOP}/kurser/riskutbildning-del-2b`,
};

export const kontakt = {
  adress: "Drottninggatan 43",
  postort: "702 22 Örebro",
  telefon: "073 904 11 24",
  telefonLank: "+46739041124",
  epost: "info@intensivatrafikskolan.se",
  instagram: "https://www.instagram.com/intensivatrafikskolan/",
  facebook: "https://www.facebook.com/intensivatrafikskolan",
  oppettider: [
    { dagar: "Måndag–torsdag", tid: "07:40–17:00" },
    { dagar: "Fredag–söndag", tid: "Stängt" },
  ],
};

export const meny = [
  { href: "/", text: "Hem" },
  { href: "/priser", text: "Priser & paket" },
  { href: "/b-korkort", text: "B-körkort" },
  { href: "/am-korkort", text: "AM-körkort" },
  { href: "/kurser", text: "Kurser" },
  { href: "/om-oss", text: "Om oss" },
  { href: "/kontakt", text: "Kontakt" },
];

export const korpaket = [
  {
    namn: "Körpaket 1",
    pris: 7280,
    lank: `${SHOP}/paket-pris/paket-1`,
    innehall: ["7 körlektioner (70 min)", "40 min uppvärmning före prov", "Lån av bil till körprov"],
  },
  {
    namn: "Körpaket 2",
    pris: 12999,
    lank: `${SHOP}/paket-pris/paket-1-2`,
    popular: true,
    innehall: ["10 körlektioner (70 min)", "40 min uppvärmning före prov", "Riskettan", "Risktvåan (halkbana)", "Lån av bil till körprov"],
  },
  {
    namn: "Körpaket 3",
    pris: 16559,
    lank: `${SHOP}/paket-pris/paket-2`,
    innehall: ["14 körlektioner (70 min)", "40 min uppvärmning före prov", "Riskettan", "Risktvåan (halkbana)", "Lån av bil till körprov"],
  },
];

export const lektioner = [
  { antal: "1 körlektion", pris: 890, lank: `${SHOP}/b/korlektion-70min` },
  { antal: "3 körlektioner", pris: 2670, lank: `${SHOP}/b/korlektion-70min-2` },
  { antal: "5 körlektioner", pris: 4450, lank: `${SHOP}/b/3st-korlektion-70min` },
  { antal: "10 körlektioner", pris: 8900, lank: `${SHOP}/b/5st-korlektion-70min` },
  { antal: "15 körlektioner", pris: 13350, lank: `${SHOP}/b/10st-korlektion-70min` },
];

export const ovrigt = [
  { namn: "Riskettan", pris: 650, lank: `${SHOP}/kurser/riskutbildning-del-1b` },
  { namn: "Risktvåan (halkbana)", pris: 2399, lank: `${SHOP}/kurser/riskutbildning-del-2b` },
  { namn: "Lån av bil till körprov", pris: 600 },
  { namn: "AM-körkort, komplett paket", pris: 9500, lank: `${SHOP}/am-moped/am-paket` },
  { namn: "Inskrivningsavgift", pris: 79 },
];

// OMDÖMEN från nuvarande hemsida. Lägg till eller ändra här.
export const omdomen = [
  { namn: "Elin Ström", betyg: 5, text: "Jag har alltid hört att trafikskolor försöker sälja på mer lektioner än vad man behöver. Jag klarade provet och fick mitt körkort!" },
  { namn: "Markus Ehlin", betyg: 5, text: "Intensiva hade bäst pris och utbud jämfört med andra trafikskolor i stan. Kunnig personal!" },
  { namn: "Hampus Eriksson", betyg: 5, text: "Det bästa alternativet för pris och utbud. Jag har inga extra lektioner kvar." },
];

export const kr = (n) => `${n.toLocaleString("sv-SE")} kr`;

/** Sökvägsprefix för bilder i public/ (tomt lokalt, satt på GitHub Pages). */
export const BAS = process.env.NEXT_PUBLIC_BASE_PATH || "";
