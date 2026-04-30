export const BOKADIREKT_BASE = "https://www.bokadirekt.se/places/delsol-skonhetsvard-43012";
const BOKA_BASE = "https://www.bokadirekt.se/boka-tjanst/delsol-skonhetsvard-43012";

export interface Service {
  name: string;
  duration: string;
  price: string;
  bokadirektUrl?: string;
}

export interface Treatment {
  slug: string;
  title: string;
  tagline: string;
  heroImage: string;
  intro: string;
  description: string;
  benefits: string[];
  duration: string;
  suitable: string;
  aftercare: string;
  bokadirektUrl: string;
  services?: Service[];
}

export const treatments: Treatment[] = [
  {
    slug: "botox",
    title: "Botox",
    tagline: "Precisionsbehandling för ett ungt, naturligt uttryck.",
    heroImage: "/images/about.png",
    intro:
      "Botox är ett av de mest beprövade estetiska ingreppen i världen. Rätt doserat och placerat ger det ett fräscht, avslappnat och fullständigt naturligt resultat — utan att ta bort ditt uttryck.",
    description:
      "Vi använder botulintoxin för att tillfälligt relaxa de muskler som skapar dynamiska rynkor — pannlinjer, ögonkrokslinjer och rynkor mellan ögonbrynen. Vi erbjuder allt från enstaka behandlingsområden till fullface, samt medicinska indikationer som hyperhidros (kraftig svettning) och bruxism (tandgnissling). Varje behandling planeras individuellt med fokus på naturliga, symmetriska resultat.",
    benefits: [
      "Mjukning av pannlinjer, kråksparkar och glabellalinjer",
      "Fullface-behandling för harmoniskt resultat",
      "Hyperhidros — effektiv behandling av kraftig svettning",
      "Bruxism — lindring av tandgnissling och käkspänning",
      "Snabb behandling, minimalt obehag",
      "Resultat håller typiskt 3–5 månader",
    ],
    duration: "15–30 minuter",
    suitable:
      "Rekommenderas för vuxna som vill förebygga eller behandla dynamiska rynkor, eller lider av hyperhidros eller bruxism. Konsultation krävs alltid.",
    aftercare:
      "Undvik träning, alkohol och direkt värme under 24 timmar. Ligg inte ner de första 4 timmarna. Massera inte det behandlade området.",
    bokadirektUrl: `${BOKADIREKT_BASE}?sids=199229`,
    services: [
      {
        name: "Botox 1 område",
        duration: "15 min",
        price: "1 900 kr",
        bokadirektUrl: `${BOKA_BASE}/botox-1-omrade-1707580`,
      },
      {
        name: "Botox 2 område",
        duration: "20 min",
        price: "2 800 kr",
        bokadirektUrl: `${BOKA_BASE}/botox-2-omrade-1707581`,
      },
      {
        name: "Botox 3 område",
        duration: "20 min",
        price: "3 500 kr",
        bokadirektUrl: `${BOKA_BASE}/botox-3-omrade-1707582`,
      },
      {
        name: "Botox Full face",
        duration: "30 min",
        price: "4 000 kr",
        bokadirektUrl: `${BOKA_BASE}/botox-full-face-1707583`,
      },
      {
        name: "Hyperhidros (armhålan, händer, fötter)",
        duration: "30 min",
        price: "4 500 kr",
        bokadirektUrl: `${BOKA_BASE}/hyperhidros-behandlingar-armhalan-hander-fotter-1990619`,
      },
      {
        name: "Hyperhidros kombination 2 område",
        duration: "40 min",
        price: "6 500 kr",
        bokadirektUrl: `${BOKA_BASE}/hyperhidros-kombination-av-2-omrade-hander-fotter-armhalan-1990617`,
      },
      {
        name: "Tandgnissel (bruxism) botox",
        duration: "30 min",
        price: "4 500 kr",
        bokadirektUrl: `${BOKA_BASE}/tandgnissel-bruxism-behandling-botox-1995230`,
      },
    ],
  },
  {
    slug: "fillers",
    title: "Fillers",
    tagline: "Volym, kontur och balans — med kirurgisk precision.",
    heroImage: "/images/about.png",
    intro:
      "Fillers är ett av de mest mångsidiga verktygen inom estetisk medicin. Med hyaluronsyra återges volym, konturer formas och hudens naturliga balans återställs — med resultat som varar i månader.",
    description:
      "Vi använder marknadsledande produkter som Revolax och Restylane för att tillföra volym i läppar, kinder, haka och käklinje, reducera mörka ringar under ögonen (tear trough) och forma ansiktets konturer. Oönskade fillers kan tas bort med Hyalase. Vi erbjuder allt från enstaka ml till kompletta lyxpaket med kombinerade botox- och fillerbehandlingar.",
    benefits: [
      "Volym i läppar, kinder och haka",
      "Konturering av käklinje och kindben",
      "Tear trough — reducering av mörka ringar",
      "Borttagning av fillers med Hyalase",
      "Lyxpaket med botox och fillers kombinerat",
      "Resultat direkt — håller typiskt 8–18 månader",
    ],
    duration: "30–60 minuter",
    suitable:
      "Rekommenderas för vuxna som vill återge volym eller forma konturer. Konsultation krävs alltid innan behandling.",
    aftercare:
      "Undvik träning, alkohol och direkt värme under 24 timmar. Ligg inte ner de första 4 timmarna. Massera inte det behandlade området.",
    bokadirektUrl: `${BOKADIREKT_BASE}?sids=199229`,
    services: [
      {
        name: "Fillers 0,5ml",
        duration: "30 min",
        price: "2 000 kr",
        bokadirektUrl: `${BOKA_BASE}/fillers-0-5ml-2401445`,
      },
      {
        name: "Fillers 1 ml",
        duration: "30 min",
        price: "2 500 kr",
        bokadirektUrl: `${BOKA_BASE}/fillers-1692280`,
      },
      {
        name: "Fillers Restylane",
        duration: "30 min",
        price: "2 800 kr",
        bokadirektUrl: `${BOKA_BASE}/fillers-restylane-1766697`,
      },
      {
        name: "Tear trough",
        duration: "30 min",
        price: "3 000 kr",
        bokadirektUrl: `${BOKA_BASE}/teartrough-1922190`,
      },
      {
        name: "Fillers paket 5ml (kindben, haka, läppar, käkben)",
        duration: "60 min",
        price: "10 000 kr",
        bokadirektUrl: `${BOKA_BASE}/fillers-paket-5ml-1753088`,
      },
      {
        name: "Mini lyx paket (3 område botox + 1ml fillers)",
        duration: "35 min",
        price: "5 500 kr",
        bokadirektUrl: `${BOKA_BASE}/mini-lyx-paket-1707573`,
      },
      {
        name: "Medium lyx paket (3 område botox + 2ml fillers)",
        duration: "35 min",
        price: "7 500 kr",
        bokadirektUrl: `${BOKA_BASE}/medium-lyx-paket-1707574`,
      },
      {
        name: "Lyx paket (fullface botox + 2ml fillers)",
        duration: "40 min",
        price: "8 000 kr",
        bokadirektUrl: `${BOKA_BASE}/lyx-paket-1707575`,
      },
      {
        name: "Borttagning av fillers med Hyalase",
        duration: "30 min",
        price: "1 800 kr",
        bokadirektUrl: `${BOKA_BASE}/borttagning-av-fillers-med-hyalase-1892189`,
      },
    ],
  },
  {
    slug: "skinbooster",
    title: "Skinbooster",
    tagline: "Djup återfuktning och kollagenstimulering inifrån.",
    heroImage: "/images/gallery-1.png",
    intro:
      "Skinbooster-behandlingar tillför fukt och näring djupt in i huden — och stimulerar din huds egna processer för att bilda kollagen och elastin för varaktiga, strålande resultat.",
    description:
      "Vi erbjuder fem ledande skinbooster-produkter: Profhilo återställer nivån av hyaluronsyra, förbättrar hudens struktur, elasticitet och fuktbalans med en tydlig uppstramande verkan. Profhilo Structura ger djupgående strukturellt stöd och är särskilt effektiv för slapp hud på kroppen. Jalupro Super Hydro återfuktar och stärker huden med biomimetiska peptider och hyaluronsyra. Jalupro Young Eye är särskilt utvecklad för den känsliga huden runt ögonen och hjälper till att förbättra lyster och fasthet. Ameela är en biostimulator baserad på polynukleotider som förnyar och reparerar huden inifrån. Resultaten syns omedelbart och förbättras ytterligare under veckorna efter behandlingen.",
    benefits: [
      "Djup återfuktning och lyster inifrån",
      "Stimulering av kollagen och elastin",
      "Förbättrad hudstruktur, elasticitet och fasthet",
      "Synliga resultat redan efter första behandlingen",
      "Uppstramande och anti-age effekt",
      "Skräddarsydda kurpaket för optimalt resultat",
    ],
    duration: "30–45 minuter",
    suitable:
      "Passar de flesta vuxna som vill förbättra hudens kvalitet och lyster. Rekommenderas som kur på 2–3 behandlingar.",
    aftercare:
      "Huden kan vara lätt röd och ha märken efter injektionspunkterna i 24–48 timmar. Undvik makeup och intensiv fysisk aktivitet samma dag.",
    bokadirektUrl: `${BOKADIREKT_BASE}?sids=199232`,
    services: [
      {
        name: "Jalupro Super Hydro",
        duration: "45 min",
        price: "3 000 kr",
        bokadirektUrl: `${BOKADIREKT_BASE}`,
      },
      {
        name: "Jalupro Young Eye",
        duration: "45 min",
        price: "3 000 kr",
        bokadirektUrl: `${BOKADIREKT_BASE}`,
      },
      {
        name: "Profhilo Structura",
        duration: "45 min",
        price: "3 000 kr",
        bokadirektUrl: `${BOKADIREKT_BASE}`,
      },
      {
        name: "Ameela",
        duration: "45 min",
        price: "3 500 kr",
        bokadirektUrl: `${BOKADIREKT_BASE}`,
      },
      {
        name: "Profhilo 2ml",
        duration: "45 min",
        price: "3 000 kr",
        bokadirektUrl: `${BOKA_BASE}/profhilo-2ml-1756084`,
      },
      {
        name: "Profhilo 2ml × 2 behandlingar",
        duration: "45 min",
        price: "5 500 kr",
        bokadirektUrl: `${BOKA_BASE}/profhilo-2mlx-2-behandlingar-1756085`,
      },
    ],
  },
  {
    slug: "prp",
    title: "PRP-behandling",
    tagline: "Din kropp egna kraftfulla läkning — aktiverad.",
    heroImage: "/images/treatments.png",
    intro:
      "PRP — Platelet Rich Plasma — kallas ofta vampyrbehandling och använder ditt eget blods tillväxtfaktorer för att stimulera hårets tillväxt och hudens förnyelse på ett helt naturligt sätt.",
    description:
      "Vid en PRP-behandling tas ett litet blodprov från dig. Blodet centrifugeras för att separera plasman som är rik på tillväxtfaktorer — så kallat PRP. Detta injiceras sedan med tunna, fina nålar i det behandlade området. För hårbehandling injiceras PRP längs hårfästet för att stimulera hårsäckarnas aktivitet och minska håravfall. Behandlingen är skonsam och utan större obehag.",
    benefits: [
      "Stimulering av hårtillväxt längs hårfästet",
      "Reducering av håravfall",
      "Helt naturligt — med din egna tillväxtfaktorer",
      "Minimal risk för allergiska reaktioner",
      "Skonsam behandling med tunna nålar",
      "Synliga resultat efter 2–3 behandlingar",
    ],
    duration: "60 minuter",
    suitable:
      "Rekommenderas för dig som vill behandla håravfall eller tunnt hår. Konsultation rekommenderas för att bedöma lämplighet.",
    aftercare:
      "Undvik att tvätta håret och undvik intensiv sol de första 24 timmarna. Håll behandlingsområdet rent och torrt.",
    bokadirektUrl: `${BOKADIREKT_BASE}?sids=342748`,
    services: [
      {
        name: "PRP (vampyrbehandling) hår",
        duration: "60 min",
        price: "2 500 kr",
        bokadirektUrl: `${BOKA_BASE}/prp-vampyrbehandling-har-1751756`,
      },
    ],
  },
  {
    slug: "prostrolane",
    title: "Fettupplösande",
    tagline: "Precisionsriktad reducering av envisa fettansamlingar.",
    heroImage: "/images/gallery-2.png",
    intro:
      "Prostrolane Inner-B är den första injicerbara gelen med verksamma peptider som effektivt reducerar fett — utan kirurgi, utan lång återhämtning.",
    description:
      "Prostrolane Inner-B verkar på alla fettlager i både kropp och ansikte, samt även på celluliter. Produkten innehåller peptider som effektivt bryter ner fettceller i det behandlade området. Med Prostrolane kan man punktbehandla fettansamlingar som är svåra att nå med träning och hälsosam kost — exempelvis under hakan, längs käklinjen, magregionen eller låren. Behandlingen medför inget större obehag och ingen bedövning behövs. Det är viktigt att komma ihåg att fettreduceringsbehandling aldrig kan ersätta träning och sund livsstil, utan är ett komplement för envisa fettansamlingar.",
    benefits: [
      "Effektiv reducering av lokala fettansamlingar",
      "Verkar på ansikte, kropp och celluliter",
      "Ingen bedövning behövs",
      "Minimalt invasivt — ingen kirurgi",
      "Synliga resultat efter behandlingsserien",
      "Punktbehandling av svårbearbetade zoner",
    ],
    duration: "25 minuter",
    suitable:
      "Passar för dig med envisa fettansamlingar som inte svarar på träning och kost. Konsultation rekommenderas för att fastställa behandlingsplan.",
    aftercare:
      "Området kan vara rött, svullet och ömt i 3–7 dagar. Drick extra vatten och undvik alkohol och intensiv träning de närmaste dagarna.",
    bokadirektUrl: `${BOKADIREKT_BASE}?sids=379653`,
    services: [
      {
        name: "Prostrolane Inner-B",
        duration: "25 min",
        price: "Från 3 000 kr",
        bokadirektUrl: `${BOKA_BASE}/prostrolane-inner-b-3139925`,
      },
    ],
  },
];

export function getTreatmentBySlug(slug: string): Treatment | undefined {
  return treatments.find((t) => t.slug === slug);
}
