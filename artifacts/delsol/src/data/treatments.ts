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
}

export const treatments: Treatment[] = [
  {
    slug: "ansiktsbehandling",
    title: "Ansiktsbehandling",
    tagline: "Skräddarsydd hudvård för varaktig lyster.",
    heroImage: "/images/gallery-1.png",
    intro:
      "En ansiktsbehandling på DelSol är aldrig generisk. Vi börjar med en djupgående hudanalys och skapar sedan en behandling som är helt anpassad efter din huds unika behov.",
    description:
      "Vår ansiktsbehandling kombinerar klinisk kunskap med lyxiga produkter för att rengöra, återfukta och revitalisera din hud på djupet. Oavsett om din hud behöver intensiv fuktgivning, porrengöring, ljusning eller anti-aging — anpassar vi varje steg efter dig. Behandlingen inkluderar rengöring, exfoliering, ångbehandling, extraktion, mask och avslutande hudvård.",
    benefits: [
      "Djuprengöring och porrefinning",
      "Intensiv fuktgivning och lyster",
      "Förbättrad hudstruktur och ton",
      "Anti-aging och förebyggande hudvård",
      "Omedelbart synliga resultat",
      "Skräddarsydd efter din hudtyp",
    ],
    duration: "60–90 minuter",
    suitable:
      "Passar alla hudtyper. Rekommenderas som löpande underhåll var 4–6:e vecka.",
    aftercare:
      "Undvik direkt solexponering de närmaste 24 timmarna. Använd solskydd och fuktkräm dagligen för att förlänga resultaten.",
  },
  {
    slug: "botox-fillers",
    title: "Botox & Fillers",
    tagline: "Subtila justeringar för naturlig, tidlös perfektion.",
    heroImage: "/images/about.png",
    intro:
      "Vårt mål är aldrig att förändra vem du är — utan att lyfta fram den bästa versionen av dig. Botox och fillers är kraftfulla verktyg när de används med precision och respekt för dina naturliga drag.",
    description:
      "Botox är ett medicinskt godkänt preparat som tillfälligt relaxar muskler för att mjuka upp rynkor och linjer. Fillers används för att återge volym, forma konturer och skapa balans i ansiktet. På DelSol utför vi dessa behandlingar med stor noggrannhet — varje injektion är placerad med syfte och finesse för att ge ett naturligt, harmoniskt resultat som inte avslöjar sig självt.",
    benefits: [
      "Mjukning av dynamiska rynkor och linjer",
      "Återställd volym i kinder och läppar",
      "Förbättrad ansiktssymmetri och konturering",
      "Lyft av ögonbryn och käklinje",
      "Snabba och minimalt invasiva ingrepp",
      "Naturliga, subtila resultat",
    ],
    duration: "30–60 minuter",
    suitable:
      "Rekommenderas för vuxna som önskar förebygga eller minska synliga åldringstecken. Konsultation krävs alltid innan behandling.",
    aftercare:
      "Undvik träning, alkohol och direkt värme under 24 timmar. Ligg inte ner de första 4 timmarna. Håll dig upprätt och massera inte det behandlade området.",
  },
  {
    slug: "kemisk-peeling",
    title: "Kemisk Peeling",
    tagline: "Cellförnyelse på djupet.",
    heroImage: "/images/treatments.png",
    intro:
      "Kemisk peeling är en av de mest effektiva metoderna för att förbättra hudens struktur, ton och lyster. Genom att applicera en noggrannt utvald syralösning stimulerar vi hudens naturliga förnyelseprocess.",
    description:
      "Vid en kemisk peeling appliceras en syralösning — oftast AHA (glykolsyra, mjölksyra), BHA (salicylsyra) eller TCA — som löser upp döda hudceller och stimulerar kollagenproduktionen. Resultatet är jämnare, klarare och yngre hud. Vi erbjuder allt från milda ytpeelings för känslig hud till djupare kliniska peelings för mer markanta hudproblem.",
    benefits: [
      "Jämnare hudton och klarare hy",
      "Reducering av pigmentfläckar och melasma",
      "Minimering av acneärr och pormaskar",
      "Stimulering av kollagen för stramare hud",
      "Mjukare, mer strålande hudstruktur",
      "Effektiv mot finlinjer och ytliga rynkor",
    ],
    duration: "45–60 minuter",
    suitable:
      "Passar de flesta hudtyper. Undvik om du är gravid, ammar eller nyligen använt isotretinoin. Solskydd är obligatoriskt efter behandlingen.",
    aftercare:
      "Huden kan vara röd och flagna i 3–7 dagar beroende på djup. Använd mild fuktkräm och solskydd SPF 50+ dagligen. Undvik sol och exfoliering under återhämtningen.",
  },
  {
    slug: "laserbehandling",
    title: "Laserbehandling",
    tagline: "Precisionsinriktad hudföryngring med kliniska resultat.",
    heroImage: "/images/gallery-2.png",
    intro:
      "Laserbehandling representerar den moderna skönhetsvårdens framkant — riktad energi som adresserar specifika hudproblem med en precision som inga andra metoder kan matcha.",
    description:
      "Vi använder avancerad laserteknik för att behandla ett brett spektrum av hudproblem: pigmentförändringar, ytliga blodkärl, rosacea, acneärr, hårborttagning och hudföryngring. Laser fungerar genom att rikta koncentrerat ljus mot specifika strukturer i huden — antingen melanin, hemoglobin eller vatten — utan att skada omgivande vävnad. Varje behandling är skräddarsydd efter din hudtyp och ditt mål.",
    benefits: [
      "Reducering av pigmentfläckar och åldersfläckar",
      "Behandling av ytliga blodkärl och rosacea",
      "Permanent hårborttagning",
      "Hudföryngring och kollagenstimulering",
      "Förbättring av acneärr och ojämn hudstruktur",
      "Minimal återhämtningstid med moderna tekniker",
    ],
    duration: "30–90 minuter beroende på behandlingsområde",
    suitable:
      "Varierar beroende på lasertyp. Konsultation och hudbedömning krävs alltid innan behandling. Solbränd hud kan behöva vänta.",
    aftercare:
      "Huden kan vara röd och svullen i 24–72 timmar. Kyl med kallt vatten och undvik sol i minst 2 veckor. Solskydd SPF 50+ är obligatoriskt under och efter behandlingsperioden.",
  },
  {
    slug: "hudvardsbehandlingar",
    title: "Hudvårdsbehandlingar",
    tagline: "Professionell hudvård anpassad efter din hudtyp och dina behov.",
    heroImage: "/images/gallery-1.png",
    intro:
      "Utöver våra signaturbehandlingar erbjuder vi ett brett utbud av specialiserade hudvårdsbehandlingar — varje behandling utformad för att adressera ett specifikt behov med maximal effekt.",
    description:
      "Vårt hudvårdsutbud inkluderar bland annat: Microneedling för kollagenstimulering och ärrbehandling, LED-ljusterapi för hudens läkning och anti-aging, Hydrafacial för djuprengöring och fuktgivning, Dermaplaning för silkeslen hudyta och ökad produktabsorption, samt specialanpassade kurbehandlingar för acne, rosacea och känslig hud. Vi arbetar uteslutande med medicinskt testade produkter och beprövade metoder.",
    benefits: [
      "Skräddersydda lösningar för din specifika hudproblematik",
      "Medicinskt testade produkter och metoder",
      "Kombinationsbehandlingar för optimala resultat",
      "Förebyggande och korrigerande hudvård",
      "Behandlingar för alla hudtyper och åldrar",
      "Expertis inom känslig hud och hudsjukdomar",
    ],
    duration: "45–120 minuter beroende på behandling",
    suitable:
      "Vi har behandlingar för alla — oavsett ålder, hudtyp eller hudproblem. Kontakta oss för en personlig konsultation och rekommendation.",
    aftercare:
      "Varierar beroende på behandling. Din terapeut ger dig detaljerade råd för hemvård och uppföljning direkt efter din session.",
  },
];

export function getTreatmentBySlug(slug: string): Treatment | undefined {
  return treatments.find((t) => t.slug === slug);
}
