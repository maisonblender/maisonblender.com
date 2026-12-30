// File: lib/beheer.ts
// Purpose: Single source of truth voor de vier beheerpijlers en de retainer-tiers van MAISON BLNDR.
// Gebruikt door app/page.tsx en app/beheer/page.tsx.

export interface Pillar {
  slug: string;
  nummer: string;
  titel: string;
  korte: string;
  maandelijks: string[];
  href?: string;
}

export const pillars: Pillar[] = [
  {
    slug: "platform",
    nummer: "01",
    titel: "Platform",
    korte: "Shopify, WordPress/WooCommerce of een eigen platform dat gewoon blijft werken.",
    maandelijks: [
      "Updates en beveiligingspatches voor thema, apps of plug-ins, eerst getest en dan live",
      "Controle dat back-ups bestaan en terug te zetten zijn",
      "Beschikbaarheid, laadtijd en foutmeldingen bijhouden",
      "Kleine aanpassingen en bugfixes binnen de afgesproken scope",
      "Toegankelijkheidsscan van je belangrijkste pagina's",
    ],
  },
  {
    slug: "agentic-readiness",
    nummer: "02",
    titel: "Agentic Readiness",
    korte: "Kan een AI-agent je producten lezen, vergelijken en afrekenen? Maandelijks gecontroleerd.",
    maandelijks: [
      "Kwaliteit van catalogus en productdata nalopen: titels, attributen, varianten, voorraad, prijzen",
      "Checkout- en feed-integriteit testen met een echte testbestelling",
      "Status van UCP en Shop MCP voor jouw shop controleren",
      "Structured data en feeds vergelijken met wat er werkelijk op de pagina staat",
      "Een korte lijst met wat stuk is en wat als eerste gerepareerd wordt",
    ],
    href: "/agentic-readiness",
  },
  {
    slug: "ai-workflows",
    nummer: "03",
    titel: "AI-workflows",
    korte: "Kleine, begrensde workflows die werk uit handen nemen, met een mens die goedkeurt.",
    maandelijks: [
      "Runs, fouten en kosten van bestaande workflows bekijken",
      "Prompts en koppelingen bijwerken als een model of API verandert",
      "Uitkomsten steekproefsgewijs controleren voordat er iets mis gaat",
      "Per workflow vastleggen wat het mag doen en wat niet",
      "Nieuwe workflow voorstellen als het werk zich daarvoor leent, nooit zomaar toevoegen",
    ],
  },
  {
    slug: "governance-security",
    nummer: "04",
    titel: "Governance & Security",
    korte: "Praktische afspraken en controle: wie mag wat, wat wordt gelogd, waar gaat data heen.",
    maandelijks: [
      "Toegang en sleutels nalopen: wie en welke koppeling heeft nog toegang waartoe",
      "Rechten en goedkeuringsgrenzen van agents en workflows controleren",
      "Logging bekijken op afwijkend gedrag",
      "Dataroutes naar AI-diensten vergelijken met wat is afgesproken (AVG)",
      "Transparantie richting klanten controleren (EU AI Act art. 50)",
    ],
    href: "/governance",
  },
];

export interface Tier {
  slug: string;
  naam: string;
  samenvatting: string;
  /** Vul hier het vaste maandbedrag in (bijv. "€ 000 per maand"). Leeg = tekst "Vast maandbedrag op basis van omvang". */
  maandbedrag?: string;
  inbegrepen: string[];
  nietInbegrepen: string[];
  geschiktVoor: string;
}

export const PRIJS_TEKST_STANDAARD = "Vast maandbedrag op basis van omvang";

export const tiers: Tier[] = [
  {
    slug: "basis",
    naam: "Basis",
    samenvatting: "Je platform draait, is bijgewerkt en veilig. Niet meer en niet minder.",
    inbegrepen: [
      "Pijler Platform: updates, patches, back-ups, monitoring",
      "Kleine aanpassingen binnen een vooraf afgesproken urenbudget",
      "Een maandelijks overzicht van wat er is gedaan",
      "Eén vast aanspreekpunt: Karl",
    ],
    nietInbegrepen: [
      "Agentic Readiness-controles en UCP-monitoring",
      "Beheer van AI-workflows",
      "Governance-afspraken en logging-review",
      "Nieuwe functies of een redesign (aparte offerte)",
    ],
    geschiktVoor:
      "Webshops die vooral stabiel willen draaien en nog geen AI-agents of workflows inzetten.",
  },
  {
    slug: "beheer",
    naam: "Beheer",
    samenvatting: "Platform plus agentic readiness, AI-workflows en basis-security.",
    inbegrepen: [
      "Alles uit Basis",
      "Pijler Agentic Readiness: catalogus, feeds, checkout en UCP-status",
      "Pijler AI-workflows: beheer van een vooraf afgesproken aantal workflows",
      "Toegang en sleutels maandelijks nagelopen",
      "Maandelijks een korte lijst met bevindingen en acties",
    ],
    nietInbegrepen: [
      "Uitgewerkt governance-kader met rechtenmatrix en kwartaalreview",
      "Nieuwe workflows buiten de afgesproken aantallen (aparte offerte)",
      "Juridisch advies of een DPIA door een jurist",
    ],
    geschiktVoor:
      "Webshops en MKB-platforms die willen dat een AI-agent hun assortiment kan lezen en afrekenen, en die workflows draaien of willen draaien.",
  },
  {
    slug: "beheer-governance",
    naam: "Beheer & Governance",
    samenvatting: "Alles uit Beheer, plus vastgelegde spelregels voor wat agents en workflows mogen.",
    inbegrepen: [
      "Alles uit Beheer",
      "Pijler Governance & Security volledig: rechtenmatrix per agent en workflow",
      "Goedkeuringsgrenzen en logging-review elk kwartaal",
      "Controle van dataroutes (AVG) en transparantie (EU AI Act art. 50)",
      "Een bijgewerkt, leesbaar overzicht dat je kunt tonen aan klanten of een auditor",
    ],
    nietInbegrepen: [
      "Juridisch advies, certificering of een formele audit",
      "Functionaris gegevensbescherming of incidentafhandeling door een derde",
      "Nieuwe builds buiten de afgesproken scope (aparte offerte)",
    ],
    geschiktVoor:
      "Organisaties die agents of workflows met klantdata of bestellingen laten werken en op papier willen hebben wat daarvoor geldt.",
  },
];
