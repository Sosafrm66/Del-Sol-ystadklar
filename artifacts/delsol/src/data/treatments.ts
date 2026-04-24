export const BOKADIREKT_BASE = "https://www.bokadirekt.se/places/delsol-skonhetsvard-43012";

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
  services?: { name: string; duration: string; price: string; bokadirektId?: number }[];
}

export const treatments: Treatment[] = [
  {
    slug: "botox-fillers",
    title: "Botox & Fillers",
    tagline: "Subtila justeringar för naturlig, tidlös perfektion.",
    heroImage: "/images/about.png",
    intro:
      "Vårt mål är aldrig att förändra vem du är — utan att lyfta fram den bästa versionen av dig. Botox och fillers är kraftfulla verktyg när de används med precision och respekt för dina naturliga drag.",
    description:
      "Botox är ett medicinskt godkänt preparat som tillfälligt relaxar muskler för att mjuka upp rynkor och linjer. Fillers används för att återge volym, forma konturer och skapa balans i ansiktet. Vi erbjuder allt från enstaka behandlingsområden till kompletta lyxpaket — varje injektion placerad med syfte och finesse för ett naturligt, harmoniskt resultat. Vi använder Revolax, Stylage och Restylane, och erbjuder även borttagning av fillers med Hyalase.",
    benefits: [
      "Mjukning av dynamiska rynkor och linjer",
      "Återställd volym i kinder, läppar och haka",
      "Förbättrad ansiktssymmetri och konturering",
      "Tear trough — reducering av mörka ringar under ögonen",
      "Kompletta lyxpaket med botox och fillers",
      "Borttagning av oönskade fillers med Hyalase",
    ],
    duration: "30–60 minuter",
    suitable:
      "Rekommenderas för vuxna som önskar förebygga eller minska synliga åldringstecken. Konsultation krävs alltid innan behandling.",
    aftercare:
      "Undvik träning, alkohol och direkt värme under 24 timmar. Ligg inte ner de första 4 timmarna. Massera inte det behandlade området.",
    bokadirektUrl: `${BOKADIREKT_BASE}?sids=199229`,
    services: [
      { name: "Fillers 0,5ml", duration: "30 min", price: "2 000 kr", bokadirektId: 2401445 },
      { name: "Fillers (Revolax 1,1ml / Stylage M)", duration: "30 min", price: "2 500 kr", bokadirektId: 1692280 },
      { name: "Fillers Restylane", duration: "30 min", price: "2 800 kr", bokadirektId: 1766697 },
      { name: "Tear trough", duration: "30 min", price: "3 000 kr", bokadirektId: 1922190 },
      { name: "Fillers paket 5ml (kindben, haka, läppar, käkben)", duration: "60 min", price: "10 000 kr", bokadirektId: 1753088 },
      { name: "Mini lyx paket (3 område botox + 1ml fillers)", duration: "35 min", price: "5 500 kr", bokadirektId: 1707573 },
      { name: "Medium lyx paket (3 område botox + 2ml fillers)", duration: "35 min", price: "7 500 kr", bokadirektId: 1707574 },
      { name: "Lyx paket (fullface botox + 2ml fillers)", duration: "40 min", price: "8 000 kr", bokadirektId: 1707575 },
      { name: "Borttagning av fillers med Hyalase", duration: "30 min", price: "1 800 kr", bokadirektId: 1892189 },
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
      "Vi erbjuder tre ledande skinbooster-produkter: Profhilo återställer nivån av hyaluronsyra, förbättrar hudens struktur, elasticitet och fuktbalans med en tydlig uppstramande verkan. Ejal 40 stimulerar hudceller att producera kollagen och elastin för fasthet och smidighet. Sunekos 200 kombinerar ren hyaluronsyra med en patenterad aminosyrablandning för att tillföra volym och stärka upp huden. Resultaten syns omedelbart och förbättras ytterligare under veckorna efter behandlingen.",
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
      { name: "Ejal 40", duration: "30 min", price: "2 000 kr" },
      { name: "Sunekos 200", duration: "30 min", price: "2 500 kr" },
      { name: "Sunekos 200 × 2 behandlingar", duration: "30 min", price: "4 500 kr" },
      { name: "Sunekos 200 × 3 behandlingar", duration: "30 min", price: "6 500 kr" },
      { name: "Profhilo 2ml", duration: "45 min", price: "3 000 kr" },
      { name: "Profhilo 2ml × 2 behandlingar", duration: "45 min", price: "5 500 kr" },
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
      { name: "PRP (vampyrbehandling) hår", duration: "60 min", price: "2 500 kr", bokadirektId: 1751756 },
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
      { name: "Prostrolane Inner-B", duration: "25 min", price: "Från 3 000 kr", bokadirektId: 3139925 },
    ],
  },
];

export function getTreatmentBySlug(slug: string): Treatment | undefined {
  return treatments.find((t) => t.slug === slug);
}
