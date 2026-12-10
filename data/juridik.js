// Texter för Köpvillkor och Integritetspolicy.
// Köpvillkoren är ordagranna (inklistrade av Ali 2026-12-10).
// Integritetspolicyn är ordagrann (inklistrad av Ali 2026-12-10).
//
// Varje avsnitt har en rubrik och en lista av block:
//   { typ: "p", text }        stycke
//   { typ: "ul", punkter }    punktlista
//   { typ: "h3", text }       underrubrik (t.ex. 5.1)
//   { typ: "h4", text }       under-underrubrik (t.ex. 10.4.1)
//   { typ: "rader", rader }   rader utan mellanrum (t.ex. en postadress)
// Länkar skrivs som [text](https://...). Webbadresser och e-postadresser blir länkar automatiskt.

export const kopvillkor = {
  "titel": "Köpvillkor",
  "ingress": "Följande villkor gäller för Intensiva Trafikskolans försäljning i Sverige över Internet till konsument.",
  "foretag": [
    "Intensiva Trafikskolan AB",
    "Drottninggatan 43, 702 22 Örebro",
    "Telefon: 019 – 24 63 48",
    "post: info@intensivatrafikskolan.se",
    "Org-nummer: 559131-6715"
  ],
  "avsnitt": [
    {
      "rubrik": "1. Om Intensiva Trafikskolan AB",
      "block": [
        {
          "typ": "ul",
          "punkter": [
            "Företaget har sitt säte i Örebro. Företagets postadress är Drottninggatan 43, 702 22 Örebro.",
            "Önskar du att komma i kontakt med oss, skicka ett mail till info@intensivatrafikskolan.se med ditt ärende och dina kontaktuppgifter så hör vi av oss inom kort."
          ]
        }
      ]
    },
    {
      "rubrik": "2. Beställning",
      "block": [
        {
          "typ": "ul",
          "punkter": [
            "När du slutfört din beställning skickas en orderbekräftelse till din e-postadress. I bekräftelsen finner du alla uppgifter om produkter, pris, fakturerings- och leveransadress.",
            "Är något fel i orderbekräftelsen ska du omedelbart kontakta oss via e-post till info@intensivatrafikskolan.se."
          ]
        }
      ]
    },
    {
      "rubrik": "3. Leverans",
      "block": [
        {
          "typ": "ul",
          "punkter": [
            "Våra normala leveranstider är 1-4 dagar. OBS! Beställningar lagda på helger skickas tidigast på måndagen efter.",
            "Om förseningar i leveransen skulle uppstå (utan att vi har meddelat dig om längre leveranstid) ska du kontakta oss på e-postadress: info@intensivatrafikskolan.se."
          ]
        }
      ]
    },
    {
      "rubrik": "4. Priser",
      "block": [
        {
          "typ": "ul",
          "punkter": [
            "Alla priser i butiken anges i SEK och alla priser är inklusive 25% moms.",
            "Vi reserverar oss för prisändringar orsakat av prisändring från leverantör, feltryck i prislistan samt felaktigheter i priser beroende på felaktig information och förbehåller oss rätten att justera priset."
          ]
        }
      ]
    },
    {
      "rubrik": "5. Ångerrätt",
      "block": [
        {
          "typ": "ul",
          "punkter": [
            "Vid köp av varor på webbplatsen har du som kund en lagstiftad 14 dagars ångerrätt som gäller från det att du har tagit emot en vara som du har beställt."
          ]
        },
        {
          "typ": "p",
          "text": "Det går ej att avbryta utbildningen och begära en återbetalning på en påbörjad körpaket/startpaket. Vid ev. hinder så krävs ett läkarintyg."
        },
        {
          "typ": "h3",
          "text": "5.1 Vid nyttjande av din ångerrätt:"
        },
        {
          "typ": "ul",
          "punkter": [
            "Du måste meddela att du ångrar dig. Meddelandet ska skickas till oss info@intensivatrafikskolan.se. I ditt meddelande ska ditt namn, din adress, e-postadress, ordernumret samt vilka varor som returneringen gäller framgå klart och tydligt.",
            "Du bör omedelbart och senast inom lagstiftad 14 dagar efter ångermeddelandet returnera produkterna till oss.",
            "Du står för returfrakt, leverans och skick på produkterna vid retur, produkterna bör därför skickas välpaketerade och i ursprunglig förpackning.",
            "På återbetalningsbeloppet förbehåller vi oss rätten att dra av en summa motsvarande värdeminskningen jämfört med varans ursprungliga värde vid använd eller skadad produkt."
          ]
        },
        {
          "typ": "h3",
          "text": "5.2 Ångerrätten gäller inte vid:"
        },
        {
          "typ": "ul",
          "punkter": [
            "Produkter som på grund av hälso- eller hygienskäl har förseglats (plomberats) och där förseglingen (plomberingen) har brutits av dig.",
            "Produkter som har karaktär av förseglad ljud- eller bildupptagning och där förseglingen har brutits av dig.",
            "Specialtillverkad produkt, som har skräddarsytts särskilt åt dig eller har en tydlig personlig prägel efter dina önskemål.",
            "Tjänster som har fullgjorts och där du uttryckligen har samtyckt till att tjänsten påbörjas utan ångerrätt.",
            "Varor som snabbt kan försämras, exempelvis livsmedel.",
            "Lösnummer av tidningar eller tidskrifter."
          ]
        },
        {
          "typ": "p",
          "text": "För mer om den lagstiftade ångerrätten, se [här.](http://www.konsumentverket.se/for-foretag/konsumentratt-for-foretagare/om-kunden-angrar-sitt-kop/)"
        }
      ]
    },
    {
      "rubrik": "6. Reklamation och klagomål",
      "block": [
        {
          "typ": "ul",
          "punkter": [
            "Vi besiktigar alla produkter innan dessa skickas till dig. Skulle produkten ändå vara skadad eller felexpedierad när den anländer åtar vi oss i enlighet med gällande konsumentskyddslagstiftning att kostnadsfritt åtgärda felet.",
            "Du måste alltid kontakta oss för ett godkännande innan du returnerar en defekt vara.",
            "Klagomålet ska skickas omedelbart efter att defekten har upptäckts."
          ]
        },
        {
          "typ": "h3",
          "text": "6.1 Hur går du tillväga vid reklamation?"
        },
        {
          "typ": "ul",
          "punkter": [
            "Eventuella fel och defekt ska alltid reklameras till info@intensivatrafikskolan.se där du anger ditt namn, din adress, e-postadress, ordernummer och en beskrivning av felet.",
            "Om det inte lyckas oss att åtgärda felet eller leverera en liknande produkt, återbetalar vi dig för den defekta produkten i enlighet med gällande konsumentskyddslagstiftning. Vi står för returfrakt vid godkända reklamationer.",
            "Vi förbehåller oss rätten att neka en reklamation om det visar sig att varan inte är felaktig i enlighet med gällande konsumentskyddslagstiftning. Vid reklamationer följer vi riktlinjer från Allmänna Reklamationsnämnden, se arn.se."
          ]
        }
      ]
    },
    {
      "rubrik": "7. Ansvarsbegränsning",
      "block": [
        {
          "typ": "ul",
          "punkter": [
            "Vi tar inget ansvar för indirekta skador som kan uppstå på grund av produkten.",
            "Vi accepterar inget ansvar för förseningar/fel till följd av omständigheter utanför företagets rådande (Force Majeure). Dessa omständigheter kan exempelvis vara arbetskonflikt, eldsvåda, krig, myndighetsbeslut, förminskad eller utebliven leverans från leverantör.",
            "Vidare tas inget ansvar för eventuella förändringar på produkter/produktegenskaper som ändrats av respektive leverantör och andra faktorer utanför vår kontroll."
          ]
        }
      ]
    },
    {
      "rubrik": "8. Produktinformation",
      "block": [
        {
          "typ": "ul",
          "punkter": [
            "Vi reserverar oss för eventuella tryckfel på denna webbplats samt slutförsäljning av produkter. Vi garanterar inte att bilderna återger produkternas exakta utseende då en viss färgskillnad kan förekomma beroende på bildskärm, fotokvalitet samt upplösning. Vi försöker alltid på bästa sätt att exponera produkterna så korrekt som möjligt."
          ]
        }
      ]
    },
    {
      "rubrik": "9. Information om Cookies",
      "block": [
        {
          "typ": "ul",
          "punkter": [
            "Enligt lag om elektronisk information ska besökare på en webbplats i integritetssyfte få information om att cookies används. Informationen i cookien är möjlig att använda för att följa en användares surfande. Cookie är en liten textfil som webbplatsen du besöker begär att få spara på din dator för att ge tillgång till olika funktioner. Det går att ställa in sin webbläsare så att den automatiskt nekar cookies. Mer information kan man hitta på Post och telestyrelsens hemsida."
          ]
        }
      ]
    },
    {
      "rubrik": "10. Personuppgifter",
      "block": [
        {
          "typ": "ul",
          "punkter": [
            "Genom att handla hos Intensiva Trafikskolan AB accepterar du vår dataskyddspolicy och vår behandling av dina personuppgifter. Vi värnar om din personliga integritet och samlar inte in fler uppgifter än nödvändigt för att behandla din beställning. Vi säljer eller vidareger aldrig dina uppgifter till tredjepart utan rättslig grund.",
            "Intensiva Trafikskolan AB är ansvarig för behandlingen av personuppgifter som du lämnat till oss som kund. Dina personuppgifter behandlas av oss för att kunna hantera din beställning samt i de tillfällen då du har önskat nyhetsbrev eller kampanjerbjudanden – för att kunna anpassa marknadsföringen åt dina individuella behov.",
            "Nedan information är en summering av hur vi i enlighet med [dataskyddsförordningen](https://www.datainspektionen.se/dataskyddsreformen/dataskyddsforordningen/) (GDPR) lagrar och behandlar dina uppgifter."
          ]
        },
        {
          "typ": "h3",
          "text": "10.1 Vad är en personuppgift?"
        },
        {
          "typ": "p",
          "text": "En personuppgift är all information som direkt eller indirekt kan hänföras till en fysisk person."
        },
        {
          "typ": "h3",
          "text": "10.2 Vilka uppgifter lagrar vi?"
        },
        {
          "typ": "p",
          "text": "För att kunna hantera din beställning samt svara på frågor relaterat till din order (kundtjänst) lagrar vi ditt förnamn- och efternamn, adress, telefonnummer, e-postadress, ip-adress och köphistorik."
        },
        {
          "typ": "p",
          "text": "Dina uppgifter lagras så länge vi har en rättslig grund att behandla dina uppgifter, exempelvis för att fullfölja avtalet mellan oss eller för att efterleva en rättslig förpliktelse enligt exempelvis bokföringslagen."
        },
        {
          "typ": "h3",
          "text": "10.3 Rättslig grund"
        },
        {
          "typ": "p",
          "text": "I samband med ett köp behandlas dina personuppgifter för att fullfölja avtalet med dig."
        },
        {
          "typ": "p",
          "text": "Marknadsföring, kampanjer och liknande utskick sker efter samtycke från dig."
        },
        {
          "typ": "h3",
          "text": "10.4 Vilka uppgifter delas och med vilket syfte?"
        },
        {
          "typ": "h4",
          "text": "10.4.1 Betalleverantör"
        },
        {
          "typ": "p",
          "text": "Vid genomförande av köp, delas information med vår betalleverantör. Det som lagras är förnamn, efternamn, adress, e-postadress och telefonnummer. Väljer du att betala med faktura sparas även personnummer hos betalleverantören. Informationen sparas för att kunna genomföra köpet och för att skydda parterna mot bedrägeri."
        },
        {
          "typ": "p",
          "text": "De betalleverantörer (betaltjänster) som vi använder oss av är: Klarna, Swish."
        },
        {
          "typ": "h4",
          "text": "10.4.2 Fraktbolag"
        },
        {
          "typ": "p",
          "text": "För att kunna leverera dina beställningar och slutföra vårt avtal måste vi dela med specifik information med fraktbolaget. Det som delas med fraktbolaget är förnamn, efternamn samt adressuppgifter för leverans. E-postadress och/eller mobilnummer kan även komma att delas med fraktbolaget för avisering."
        },
        {
          "typ": "p",
          "text": "De fraktbolag vi samarbetar med är: Postnord."
        },
        {
          "typ": "h4",
          "text": "10.4.3 Nyhetsbrev"
        },
        {
          "typ": "p",
          "text": "Har du valt att prenumerera på vårt nyhetsbrev delas förnamn, efternamn och e-postadress med vår nyhetsbrevsleverantör. Detta för att kunna hålla dig uppdaterad med information och erbjudanden i marknadsföringssyfte."
        },
        {
          "typ": "p",
          "text": "Vi använder Mailchimp för utskick av nyhetsbrev."
        },
        {
          "typ": "h3",
          "text": "10.5 Rätten till tillgång"
        },
        {
          "typ": "p",
          "text": "Du har rätt att få utdrag av all information som finns om dig hos oss. Utdrag levereras elektroniskt i ett läsbart format."
        },
        {
          "typ": "h3",
          "text": "10.6 Rätt till rättelse"
        },
        {
          "typ": "p",
          "text": "Du har rätt att be oss uppdatera felaktig information eller komplettera information som är bristfällig."
        },
        {
          "typ": "h3",
          "text": "10.7 Rätten att bli glömd"
        },
        {
          "typ": "p",
          "text": "Du kan när som helst be att uppgifterna som avser dig raderas. Det finns få undantag till rätten till radering, som till exempel om det ska behållas för att vi måste uppfylla en rättslig förpliktelse (exempelvis enligt bokföringslagen)."
        },
        {
          "typ": "h3",
          "text": "10.8 Ansvarig för dataskydd"
        },
        {
          "typ": "p",
          "text": "Intensiva Trafikskolan AB är ansvarig för lagring och behandling av personuppgifter i webbutiken och ser till att reglerna efterföljs."
        },
        {
          "typ": "h3",
          "text": "10.9 Så skyddar vi dina personuppgifter"
        },
        {
          "typ": "p",
          "text": "Vi använder oss av industristandarder som SSL/TLS och envägs hash-algoritmer för att lagra, behandla och kommunicera känslig information som exempelvis personuppgifter och lösenord på ett säkert sätt."
        },
        {
          "typ": "p",
          "text": "Vi använder en svensk plattform, Quickbutik, som drivs av Quickbutik AB med säte i Helsingborg."
        }
      ]
    },
    {
      "rubrik": "11. Ändringar till de Allmänna Villkoren",
      "block": [
        {
          "typ": "ul",
          "punkter": [
            "Vi förbehåller oss rätten att när som helst företa ändringar i villkoren. Ändringar av villkoren kommer att publiceras online på webbplatsen. De ändrade villkoren anses för accepterade i samband med order eller besök på webbplatsen."
          ]
        }
      ]
    },
    {
      "rubrik": "12. Tvist och lagval",
      "block": [
        {
          "typ": "ul",
          "punkter": [
            "I tillfälle av att tvist inte kan lösas i samförstånd med företagets kundtjänst och kunden, kan du som kund vända dig till Allmänna Reklamationsnämnden, se arn.se. För boende i ett annat EU-land än Sverige kan man lämna klagomål online via EU-kommissionens plattform för medling i tvister, se http://ec.europa.eu/consumers/odr",
            "Vid eventuell tvist följer vi beslut från ARN eller motsvarande tvistlösningsorgan.",
            "Tvist gällande tolkningen eller tillämpningen av dessa allmänna villkor ska tolkas i enlighet med svensk rätt och lag."
          ]
        }
      ]
    }
  ]
};

export const integritetspolicy = {
  "titel": "Integritetspolicy",
  "ingress": "Personuppgiftshantering på trafikskolan",
  "avsnitt": [
    {
      "rubrik": "Intensiva Trafikskolan och GDPR",
      "block": [
        {
          "typ": "h3",
          "text": "Nya regler om skydd vid behandling av personuppgifter"
        },
        {
          "typ": "p",
          "text": "Den 25 maj 2018 träder nya EU-regler om skydd vid behandling av personuppgifter i kraft –Europaparlamentets och rådets förordning (EU) 2016/679. På engelska kallas förordningen General Data Protection Regulation, (GDPR) och i Sverige heter den Dataskyddsförordningen ([www.datainspektionen.se/dataskyddsreformen](https://www.datainspektionen.se/dataskyddsreformen)). Intensiva Trafikskolan är i vissa fall personuppgiftsansvarig för vid behandling av personuppgifter enligt Dataskyddsförordningen."
        },
        {
          "typ": "p",
          "text": "Förordningen syftar till att stärka medborgarnas grundläggande rättigheter genom att ge de personer vars personuppgifter behandlas, det vill säga de som är registrerade, kontroll över hur deras personuppgifter används. En registrerad kan till exempel vara en person som har eller avser ingå en avtalsrelation med Intensiva Trafikskolan eller inom de organisationer som är knutna till Intensiva Trafikskolan. Dataskyddsförordningen och en kompletterande svensk lag, Dataskyddslagen, ersätter i Sverige personuppgiftslagen, vanligen förkortad PuL."
        }
      ]
    },
    {
      "rubrik": "Så hanterar vi dina personuppgifter på Intensiva Trafikskolan",
      "block": [
        {
          "typ": "h3",
          "text": "Varför behöver vi dina personuppgifter?"
        },
        {
          "typ": "p",
          "text": "Det är frivilligt för dig att lämna dina personuppgifter till oss, men vi behöver dem om du vill kunna använda våra produkter, tjänster eller delta i våra utbildningar. Dina personuppgifter kommer att sparas och behandlas för att vi ska kunna fullgöra våra åtaganden, enligt nedan. Behandlingen är förenlig med Dataskyddsförordningen, eftersom Intensiva Trafikskolan har ett berättigat intresse av att kunna behandla personuppgifterna för följande ändamål: beräkna premier och bevilja kursdeltagande, skicka marknadsföring som nyhetsbrev och erbjudanden, säkerställa att du får de förmåner du har rätt till, marknads- och kundanalyser samt systemutveckling, svara på dina frågor via webbformulär, telefon eller chatt, ge tips och råd via sms, ge dig möjlighet att skapa ett personligt konto (Mina sidor) på STRs webbplats och på Intensiva Trafikskolan. Ditt personnummer registreras eftersom det är viktigt att Intensiva Trafikskolan ska kunna säkerställa din identitet och för att möta vissa myndigheters krav, t ex Transportstyrelsen. Dina personuppgifter kommer att behandlas i vårt IT-system Intensiva Trafikskolan kan komma att lämna ut personuppgifter till andra företag som vi samarbetar med, t.ex. för att kunna erbjuda förmåner till dig eller för något av de andra ändamålen som anges ovan. Enligt lag kan vi även behöva lämna ut uppgifter till myndigheter."
        },
        {
          "typ": "h3",
          "text": "Vilka personuppgifter samlas in och lagras?"
        },
        {
          "typ": "p",
          "text": "De personuppgifter som vi behandlar om dig är namn, personnummer, adress, e-postadress, telefon-/mobiltelefonnummer och IP-nummer."
        },
        {
          "typ": "h3",
          "text": "Samtycke till behandling av personuppgifter"
        },
        {
          "typ": "p",
          "text": "Om dina (eller din anhörigs) personuppgifter registreras/behandlas för annat ändamål för de som angivets ovan, krävs samtycke. Detta ska registreras i särskild ordning, separerat från övriga villkor.Du har rätt att när som helst återkalla ditt samtycke. Intensiva Trafikskolan har då fortsättningsvis ingen rätt att behandla uppgifterna som lämnats med stöd av samtycket."
        },
        {
          "typ": "h3",
          "text": "Tider under vilka personuppgifter sparas"
        },
        {
          "typ": "p",
          "text": "Intensiva Trafikskolan behandlar och lagrar dina personuppgifter bara så länge som krävs för att vi ska kunna administrera tjänster och uppdrag för dig, eller så länge som vi måste lagra dem enligt lag. Därefter raderas de enligt den gallringsrutin som gäller. Vi raderar inte dina personuppgifter när det finns ett legalt krav att lagra dem eller en rättslig grund att behålla dem."
        },
        {
          "typ": "p",
          "text": "Om du har lämnat dina personuppgifter till oss för att vi ska kunna erbjuda dig en tjänst, utbildning eller produkt, sparas uppgifterna enligt gällande rutiner och bara så länge de absolut behövs. Därefter raderas de."
        },
        {
          "typ": "h3",
          "text": "Dina rättigheter"
        },
        {
          "typ": "p",
          "text": "Du har rätt till insyn i hur dina personuppgifter behandlas. Det betyder att du kan begära att få tillgång till information om behandlingen. Du har även rätt att begära att få felaktiga personuppgifter ändrade, överflödig behandling begränsad, ogrundad behandling raderad."
        },
        {
          "typ": "p",
          "text": "En begäran om något av det nämnda skickas till nedanstående adress."
        },
        {
          "typ": "p",
          "text": "Ange ditt personnummer, underteckna begäran och skicka den till följande adress:"
        },
        {
          "typ": "rader",
          "rader": [
            "Intensiva Trafikskolan",
            "Drottninggatan 43",
            "702 22 Örebro"
          ]
        },
        {
          "typ": "p",
          "text": "Om du har några frågor, är du välkommen att kontakta oss på info@intensivatrafikskolan.se"
        }
      ]
    },
    {
      "rubrik": "Cookie-policy",
      "block": [
        {
          "typ": "p",
          "text": "På denna webbplats, [www.intensivatrafikskolan.se](https://www.intensivatrafikskolan.se), används cookies."
        },
        {
          "typ": "p",
          "text": "Om du inte accepterar användandet av cookies kan du stänga av cookies i din webbläsares säkerhetsinställningar. Du kan även ställa in webbläsaren så att du får en varning varje gång webbplatsen försöker placera en cookie på din dator."
        },
        {
          "typ": "p",
          "text": "Cookies är små textfiler som lagras på besökarens dator. Cookies används normalt för att förbättra webbplatsen för användaren, till exempel för att kunna anpassa en webbplats efter besökarens önskemål, val och intressen."
        },
        {
          "typ": "p",
          "text": "Ingen personlig information, som e-post eller namn, sparas automatiskt om besökaren. Personlig information som besökaren själv registrerar, sparas i syfte att optimera användarupplevelsen och för att Intensiva Trafikskolan ska kunna anpassa kommunikationen efter varje användares unika intressen. Vi delar inte med oss av information till tredje part."
        },
        {
          "typ": "p",
          "text": "Det finns två typer:"
        },
        {
          "typ": "ul",
          "punkter": [
            "En permanent cookie ligger kvar på besökarens dator under en bestämd tid.",
            "En sessionscookie lagras tillfälligt i datorns minne under tiden en besökare är inne på en webbsida. Sessioncookies försvinner när du stänger din webbläsare."
          ]
        }
      ]
    }
  ]
};
