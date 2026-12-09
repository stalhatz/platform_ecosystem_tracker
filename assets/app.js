// EU vs GAFAMN Tracker — app.js
// Extracted from the two former inline <script> blocks in index.html, in their original order; content is unchanged.
// This file lives in assets/ because the internal previewer serves only index.html plus files under assets/.
// Asset strings in the code below (e.g. "assets/logo-google.png") are resolved against index.html, not this file, so they keep their assets/ prefix.

/* ==========================================================================
   IN THE NEWS — EDIT THIS LIST TO ADD OR REPLACE A CARD
   --------------------------------------------------------------------------
   The "In the news" section on the Overview page (above "At a glance") is
   rendered from this one list — nothing else needs to change. Each entry
   is one card, with exactly six fields:

     title   — the article headline, as published
     summary — two sentences under the title, in plain language
     source  — the publisher's name (reputable, English-language only)
     date    — publication date, written out, e.g. "8 December 2026"
     url     — the full article URL (copied verbatim, never shortened)
     image   — a LOCAL file in assets/, e.g. "assets/news-example.jpg"

   Rules for a new entry: a news story, not an opinion piece; a different
   story from the other cards; and the image must be the article's own
   preview/share image (its og:image), downloaded into assets/ first —
   never hotlink the publisher's image URL here.
   ========================================================================== */
const NEWS_ITEMS=[
 {title:"European Commission changes merger and acquisition rules to foster 'global champions'",summary:"The Commission is changing how it reviews mergers and acquisitions involving large companies. The aim is to let European firms grow into global champions, while still checking deals that could entrench dominance.",source:"Le Monde in English",date:"8 December 2026",url:"https://www.lemonde.fr/en/economy/article/2026/12/08/european-commission-changes-merger-and-acquisition-rules-to-foster-global-champions_6798081_19.html",image:"assets/news-lemonde-merger.jpg"},
 {title:"EU ban on AI 'nudification' apps starts to apply",summary:"The EU ban on AI apps that create non-consensual intimate images has started to apply. Platforms and app stores are being asked how such apps are made available and what measures stop them being downloaded.",source:"European Commission",date:"2 December 2026",url:"https://digital-strategy.ec.europa.eu/en/news/eu-ban-ai-nudification-apps-starts-apply",image:"assets/news-ec-nudification.jpg"},
 {title:"Commission preliminarily finds Meta in breach of the Digital Services Act for failure to protect Instagram and Facebook users from scam advertisements",summary:"The Commission has preliminarily found that Meta did not do enough to protect Facebook and Instagram users from scam advertisements under the Digital Services Act. Meta can now reply before the Commission takes a final decision.",source:"European Commission",date:"3 December 2026",url:"https://ec.europa.eu/commission/presscorner/detail/en/ip_26_2670",image:"assets/news-ec-meta-scam-ads.jpg"}
];
/* ==========================================================================
   SITE METADATA — the page's own metadata as a table. The <head> in
   index.html carries the same values for crawlers and no-JS readers;
   applySiteMeta() (called at the end of this file) writes these values
   into the live document, so this table is the one to edit — a rebuild
   copies it into the <head> markup. Per-record metadata does NOT live
   here: cases, laws and companies each carry their own metadata in
   their own tables (CASE_META / CASE_TAGS, LAW_CARD_META, COMPANY_CARD_META).
   ========================================================================== */
const SITE_META={
 title:"EU vs GAFAMN Tracker — EU proceedings against Google, Apple, Meta, Amazon, Microsoft & NVIDIA",
 description:"Platform ecosystems regulation in the EU. Tracking proceedings, fines and regulations — 80 proceedings against Google, Apple, Meta, Amazon, Microsoft & NVIDIA.",
 siteName:"EU vs GAFAMN Tracker",
 ogTitle:"EU vs GAFAMN Tracker — Platform ecosystems regulation in the EU",
 url:"https://stalhatz.github.io/platform_ecosystem_tracker/",
 image:"https://stalhatz.github.io/platform_ecosystem_tracker/assets/share.png",
 imageWidth:1200,
 imageHeight:630,
 imageAlt:"EU vs GAFAMN Tracker — Platform ecosystems regulation in the EU. Tracking proceedings, fines and regulations.",
 lastUpdated:"8 December 2026"
};
function applySiteMeta(){
  document.title=SITE_META.title;
  var set=function(sel,val){ var el=document.querySelector(sel); if(el&&val) el.setAttribute("content",val); };
  set('meta[name="description"]',SITE_META.description);
  set('meta[property="og:site_name"]',SITE_META.siteName);
  set('meta[property="og:title"]',SITE_META.ogTitle);
  set('meta[property="og:description"]',SITE_META.description.replace(/^Platform ecosystems regulation in the EU\. /,""));
  set('meta[property="og:url"]',SITE_META.url);
  set('meta[property="og:image"]',SITE_META.image);
  set('meta[property="og:image:alt"]',SITE_META.imageAlt);
  set('meta[name="twitter:title"]',SITE_META.ogTitle);
  set('meta[name="twitter:description"]',SITE_META.description.replace(/^Platform ecosystems regulation in the EU\. /,""));
  set('meta[name="twitter:image"]',SITE_META.image);
  set('meta[name="twitter:image:alt"]',SITE_META.imageAlt);
}
const commission=[
 {co:"Google",sub:"Alphabet",title:"Search self-preferencing",basis:"DMA",legal:"DMA Art. 6(5)",status:"Decided — under appeal",cls:"s-decided",dates:"Opened 25 Mar 2024 · Decision 23 Jul 2026",stake:"€460m fine; comply in 60 days or periodic penalties up to 5% daily turnover",desc:"Ranking of Google's own shopping, hotel, transport and sports results over rivals.",src:"https://ec.europa.eu/commission/presscorner/api/files/document/print/en/ip_26_1670/IP_26_1670_EN.pdf",srcLabel:"Commission IP/26/1670"},
 {co:"Google",sub:"Alphabet",title:"Google Play steering",basis:"DMA",legal:"DMA Art. 5(4)",status:"Decided — under appeal",cls:"s-decided",dates:"Opened 25 Mar 2024 · Decision 23 Jul 2026",stake:"€430m fine (Google DMA total €890m)",desc:"Developers steering users to cheaper offers outside Play; steering fees at issue.",src:"https://ec.europa.eu/commission/presscorner/api/files/document/print/en/ip_26_1670/IP_26_1670_EN.pdf",srcLabel:"Commission IP/26/1670"},
 {co:"Google",sub:"Alphabet",title:"Android AI assistants — specification",basis:"DMA",legal:"DMA Arts. 6(7), 8(2) · DMA.100220",status:"Decided — challenged",cls:"s-monitor",dates:"Proceedings 27 Jan 2026 · Decision 16 Jul 2026",stake:"Most measures due in Android 18 by 1 Aug 2027; hotword by 1 Aug 2028 · Case T-639/26",desc:"Rival AI assistants' access to 11 Android features: voice invocation, screen context, cross-app actions, on-device models.",src:"https://ec.europa.eu/commission/presscorner/detail/en/ip_26_202",srcLabel:"Commission IP/26/202"},
 {co:"Google",sub:"Alphabet",title:"Search-data sharing — specification",basis:"DMA",legal:"DMA Arts. 6(11), 8(2) · DMA.100209",status:"Decided — challenged",cls:"s-monitor",dates:"Proceedings 27 Jan 2026 · Decision 16 Jul 2026",stake:"Sharing to start Jan 2027 · Case T-638/26 (filed 28 Sep 2026)",desc:"Anonymised ranking / query / click / view data to rival search engines incl. AI chatbots, on FRAND terms.",src:"https://ec.europa.eu/commission/presscorner/detail/en/ip_26_202",srcLabel:"Commission IP/26/202"},
 {co:"Google",sub:"Alphabet",title:"Publishers — site reputation abuse / FRAND",basis:"DMA",legal:"DMA — FRAND access to Search",status:"Ongoing — investigation",cls:"s-live",dates:"Opened 13 Nov 2025",stake:"Commission aims to conclude within 12 months",desc:"Whether demoting publishers hosting commercial-partner content breaches FRAND access to Google Search.",src:"https://digital-strategy.ec.europa.eu/en/news/commission-opens-investigation-potential-digital-markets-act-breach-google-demoting-media",srcLabel:"Commission — DMA investigation"},
 {co:"Google",sub:"Alphabet",title:"Adtech self-preferencing",basis:"Antitrust",legal:"Art. 102 TFEU",status:"Decided — remedies phase",cls:"s-monitor",dates:"Opened Jun 2021 · Decision 5 Sep 2025",stake:"€2.95bn fine; remedies outcome not verified",desc:"DFP / AdX dominance since at least 2014. Commission's preliminary view: only a structural remedy (divestiture) would end the conflict. Fine +60% for recidivism.",src:"https://ec.europa.eu/commission/presscorner/api/files/document/print/da/statement_25_2034/STATEMENT_25_2034_EN.pdf",srcLabel:"Commission Statement 25/2034"},
 {co:"Google",sub:"Alphabet",title:"Use of publishers' + YouTube content for AI",basis:"Antitrust",legal:"Art. 102 TFEU · AT.40983",status:"Ongoing — investigation",cls:"s-live",dates:"Opened 9 Dec 2025",stake:"Fine up to 10% worldwide turnover if infringement found; no deadline",desc:"AI Overviews / AI Mode built on publishers' content without compensation or effective opt-out; YouTube videos used to train AI while rivals are barred from that data.",src:"https://www.legal500.com/intelligence/european-union/antitrust-competition-law/the-european-commission-opens-formal-antitrust-investigation-into-google%27s-use-of-online-content-for-ai-purposes",srcLabel:"Legal 500 — AT.40983"},
 {co:"Google",sub:"Alphabet",title:"Android",basis:"Antitrust",legal:"Art. 102 TFEU",status:"Closed — final",cls:"s-closed",dates:"Decision 2018 · ECJ 2 Jul 2026 (C-738/22 P)",stake:"€4.125bn fine now enforceable",desc:"Court of Justice dismissed Google's last appeal on 2 Jul 2026. Follow-on damages exposure remains.",src:"https://curia.europa.eu/site/upload/docs/application/pdf/2026-07/cp260093en.pdf",srcLabel:"Curia Press Release 93/26"},
 {co:"Google",sub:"Alphabet",title:"Google Shopping self-preferencing",basis:"Antitrust",legal:"Art. 102 TFEU · AT.39740",status:"Closed — final",cls:"s-closed",dates:"Decision 27 Jun 2017 · ECJ upheld 10 Sep 2024",stake:"€2.424bn fine; upheld by the Court of Justice in 2024",desc:"Google favoured its own comparison-shopping service in general search results and demoted rivals — the first of the three big Commission antitrust fines against Google, and the whole of the 2017 bar in the fines chart.",src:"https://www.pymnts.com/cpi-posts/google-adsense-for-search-fines-always-come-in-threes/",srcLabel:"CPI summary"},
 {co:"Google",sub:"Alphabet",title:"AdSense for Search",basis:"Antitrust",legal:"Art. 102 TFEU · AT.40411",status:"Closed — fine annulled",cls:"s-closed",dates:"Decision 20 Mar 2019 · Annulled 18 Sep 2024",stake:"€1,494.46m fine annulled by the General Court in Sep 2024 — counted as a condemnation imposed; €0 in the money totals",desc:"Restrictive clauses in Google's AdSense for Search contracts stopped publishers from placing rival search adverts on their sites.",src:"https://ec.europa.eu/commission/presscorner/api/files/document/print/en/ip_19_1770/IP_19_1770_EN.pdf",srcLabel:"Commission IP/19/1770"},
 {co:"Google",sub:"Google Play / Google Search",title:"DSA — nudification apps",basis:"DSA",legal:"DSA — RFI 2 Dec 2026",status:"No formal proceedings — RFI only",cls:"s-none",dates:"RFI 2 Dec 2026",stake:"Fines under the AI Act of up to €35m / 7% worldwide turnover for the banned systems themselves",desc:"Commission asked how nudification apps are available and disseminated via Google Play and Google Search, whether gender-based-violence and minors risks were assessed, and what mitigation measures stop downloads.",src:"https://digital-strategy.ec.europa.eu/en/news/eu-ban-ai-nudification-apps-starts-apply",srcLabel:"Commission — nudification apps"},
 {co:"Apple",sub:"",title:"App Store steering",basis:"DMA",legal:"DMA Art. 5(4) · DMA.100109",status:"Decided — under appeal",cls:"s-decided",dates:"Opened 25 Mar 2024 · Decision 23 Apr 2025 · Appeal filed 7 Jul 2025",stake:"€500m fine; comply in 60 days or periodic penalties",desc:"Whether developers can inform users of, and steer them to, cheaper offers outside the App Store free of charge.",src:"https://ec.europa.eu/commission/presscorner/api/files/document/print/en/ip_25_1085/IP_25_1085_EN.pdf",srcLabel:"Commission IP/25/1085"},
 {co:"Apple",sub:"",title:"Alternative app distribution",basis:"DMA",legal:"DMA Art. 6(4)",status:"Ongoing — preliminary findings",cls:"s-live",dates:"Prelim. findings 23 Apr 2025 · New Apple terms from 1 Oct 2026",stake:"No formal closing decision found; Commission monitoring",desc:"Core Technology Fee, eligibility and scare screens. New terms: App Store commission 30%→26%, CTF replaced by 5% Core Technology Commission (announced 18 Aug 2026).",src:"https://digital-markets-act.ec.europa.eu/commission-closes-investigation-apples-user-choice-obligations-and-issues-preliminary-findings-rules-2025-04-23_en",srcLabel:"DMA Portal — 23 Apr 2025"},
 {co:"Apple",sub:"",title:"iOS / iPadOS interoperability — specifications",basis:"DMA",legal:"DMA Arts. 6(7), 8(2) · DMA.100203 / 100204",status:"Decided — under appeal",cls:"s-decided",dates:"Opened 19 Sep 2024 · Decisions 19 Mar 2025 · Appeals T-354/25, T-359/25",stake:"Deadlines running, incl. per-feature deadline 1 Jun 2027 reported",desc:"Third-party watches, headphones and TVs' access to iOS notifications, NFC, Wi-Fi, Bluetooth pairing and background execution — free and on equal terms.",src:"https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=CELEX:52025DMA100204",srcLabel:"EUR-Lex DMA.100204"},
 {co:"Apple",sub:"",title:"Music streaming anti-steering",basis:"Antitrust",legal:"Art. 102 TFEU · AT.40437",status:"Decided — under appeal",cls:"s-decided",dates:"Opened 16 Jun 2020 · Decision 4 Mar 2024 · Hearing 9–10 Dec 2026",stake:"€1.84bn fine (€40.984m + €1.8bn lump sum) · Case T-286/24",desc:"Pre-DMA App Store rules barring music apps from telling users about cheaper subscriptions outside the app (Spotify complaint, 2019).",src:"https://topdisputes.com/disputes/apple-eu-music-streaming-fine",srcLabel:"Case summary — AT.40437"},
 {co:"Apple",sub:"",title:"User-choice obligations",basis:"DMA",legal:"DMA — browser choice, defaults, uninstall",status:"Closed 23 Apr 2025",cls:"s-closed",dates:"Opened 25 Mar 2024 · Closed 23 Apr 2025",stake:"No negative finding",desc:"Closed after Apple engaged on a compliance solution for browser choice screen, defaults and deleting pre-installed apps.",src:"https://digital-markets-act.ec.europa.eu/commission-closes-investigation-apples-user-choice-obligations-and-issues-preliminary-findings-rules-2025-04-23_en",srcLabel:"DMA Portal"},
 {co:"Apple",sub:"",title:"Gatekeeper designation (App Store, iOS)",basis:"DMA",legal:"DMA designation (6 Sep 2023)",status:"Closed — designation upheld",cls:"s-closed",dates:"General Court dismissed challenge 8 Jul 2026",stake:"Any ECJ appeal status not verified",desc:"Whether Apple is a DMA gatekeeper at all — upheld by the General Court.",src:"https://www.macobserver.com/news/apple-eu-gatekeeper-status-july-ruling-appeal-deadline/",srcLabel:"Mac Observer — Jul 2026 ruling"},
 {co:"Apple",sub:"App Store",title:"DSA — nudification apps",basis:"DSA",legal:"DSA — RFI 2 Dec 2026",status:"No formal proceedings — RFI only",cls:"s-none",dates:"RFI 2 Dec 2026",stake:"Fines under the AI Act of up to €35m / 7% worldwide turnover for the banned systems themselves",desc:"Commission asked how nudification apps are available and disseminated via the App Store, whether gender-based-violence and minors risks were assessed, and what mitigation measures stop downloads.",src:"https://digital-strategy.ec.europa.eu/en/news/eu-ban-ai-nudification-apps-starts-apply",srcLabel:"Commission — nudification apps"},
 {co:"Meta",sub:"Facebook / Instagram",title:"“Consent or pay”",basis:"DMA",legal:"DMA Art. 5(2) · DMA.100055",status:"Decided — under appeal",cls:"s-decided",dates:"Opened 25 Mar 2024 · Decision 23 Apr 2025 · Appeal filed 4 Jul 2025",stake:"€200m fine (Mar–Nov 2024 only); replacement model still under assessment",desc:"Whether users had a genuine less-data-intensive equivalent to personalised ads. Revised model from Jan 2026 still being assessed — further penalties possible.",src:"https://ec.europa.eu/commission/presscorner/api/files/document/print/en/ip_25_1085/IP_25_1085_EN.pdf",srcLabel:"Commission IP/25/1085"},
 {co:"Meta",sub:"Facebook / Instagram",title:"DSA — elections, advertising & data access",basis:"DSA",legal:"DSA Arts. 16, 20, 25, 34, 35, 40",status:"Ongoing — partially resolved",cls:"s-live",dates:"Opened 30 Apr 2024 · Commitments 30 Nov 2026 · Prelim. findings 3 Dec 2026 (scam ads)",stake:"Fine up to 6% worldwide turnover if breach confirmed",desc:"Commitments made binding 30 Nov 2026 on notice-and-action / complaints (IP/26/2616) and two strands closed. Ads, disinformation and election-monitoring strands continue — incl. millions of scam ads.",src:"https://ec.europa.eu/commission/presscorner/detail/en/ip_26_2616",srcLabel:"Commission IP/26/2616"},
 {co:"Meta",sub:"Facebook / Instagram",title:"DSA — protection of minors",basis:"DSA",legal:"DSA Arts. 28, 34, 35",status:"Ongoing — preliminary findings",cls:"s-live",dates:"Opened 16 May 2024 · Findings 29 Apr & 10 Jul 2026",stake:"Age verification & addictive design at issue",desc:"29 Apr 2026: under-13s not effectively prevented from accessing services. 10 Jul 2026: addictive design — infinite scroll, autoplay, push notifications, engagement-driven recommenders.",src:"https://digital-strategy.ec.europa.eu/en/policies/list-designated-vlops-and-vloses",srcLabel:"Commission DSA supervision page"},
 {co:"Meta",sub:"Facebook / Instagram",title:"DSA — nudification apps",basis:"DSA",legal:"DSA — RFI 2 Dec 2026",status:"No formal proceedings — RFI only",cls:"s-none",dates:"RFI 2 Dec 2026",stake:"Fines under the AI Act of up to €35m / 7% worldwide turnover for the banned systems themselves",desc:"Commission asked how nudification apps are available and disseminated via Facebook and Instagram, whether gender-based-violence and minors risks were assessed, and what mitigation measures stop downloads.",src:"https://digital-strategy.ec.europa.eu/en/news/eu-ban-ai-nudification-apps-starts-apply",srcLabel:"Commission — nudification apps"},
 {co:"Meta",sub:"WhatsApp",title:"WhatsApp — rival AI assistants",basis:"Antitrust",legal:"Art. 102 TFEU · Interim measures Reg. 1/2003 Art. 8",status:"Ongoing — interim measures in force",cls:"s-live",dates:"Opened 4 Dec 2025 · SO 9 Feb 2026 · Interim measures 9 Jun 2026",stake:"Free access restored on pre-15 Oct 2025 terms until final decision",desc:"Whether WhatsApp abused dominance by refusing access / charging a fee in practice equivalent to a ban for rival general-purpose AI assistants.",src:"https://ec.europa.eu/commission/presscorner/api/files/document/print/en/ip_26_1276/IP_26_1276_EN.pdf",srcLabel:"Commission IP/26/1276"},
 {co:"Meta",sub:"Facebook Marketplace",title:"Marketplace tying / unfair terms",basis:"Antitrust",legal:"Art. 102 TFEU · AT.40684",status:"Decided — under appeal",cls:"s-decided",dates:"Opened 4 Jun 2021 · Decision 14 Nov 2024 · Appeal filed 28 Jan 2025",stake:"€797.72m fine",desc:"Tying Marketplace to Facebook; use of rivals' advertising data; order to stop the conduct. No final merits judgment found as of Aug 2026.",src:"https://blog.rottenwifi.com/eu-fines-meta-e797-72-million-over-facebook-marketplace-antitrust-infringement/",srcLabel:"Case summary — AT.40684"},
 {co:"Meta",sub:"Facebook / WhatsApp",title:"WhatsApp merger — misleading information",basis:"Merger",legal:"Merger Reg. Art. 14(1)",status:"Closed — final",cls:"s-closed",dates:"Decision May 2017",stake:"€110m fine for incorrect / misleading information in the 2014 WhatsApp takeover review",desc:"Facebook told the Commission it could not automatically match Facebook and WhatsApp user accounts, then did exactly that in 2016. The merger clearance itself was not revoked.",src:"https://ec.europa.eu/commission/presscorner/api/files/document/print/en/ip_17_1369/IP_17_1369_EN.pdf",srcLabel:"Commission IP/17/1369"},
 {co:"Amazon",sub:"Marketplace",title:"Marketplace self-preferencing / ranking",basis:"DMA",legal:"DMA Art. 6(5)",status:"Ongoing — investigatory steps only",cls:"s-live",dates:"Announced 25 Mar 2024",stake:"No formal non-compliance case opened (confirmed 15 Jul 2025)",desc:"Whether Amazon favours its own products in Marketplace ranking. Not yet a formal DMA investigation.",src:"https://www.europarl.europa.eu/doceo/document/E-10-2025-002348-ASW_EN.html",srcLabel:"Commission answer — 15 Jul 2025"},
 {co:"Amazon",sub:"Marketplace",title:"Pricing practices",basis:"DMA",legal:"DMA Art. 5(3)",status:"Ongoing — under assessment",cls:"s-live",dates:"Under assessment (2025)",stake:"Coordinated with Bundeskartellamt",desc:"Automated pricing / price-control mechanisms on Marketplace.",src:"https://www.europarl.europa.eu/doceo/document/E-10-2025-002348-ASW_EN.html",srcLabel:"Commission answer — 15 Jul 2025"},
 {co:"Amazon",sub:"AWS",title:"AWS — cloud gatekeeper designation",basis:"DMA",legal:"DMA Arts. 3, 17 — market investigation",status:"Ongoing — preliminary view",cls:"s-live",dates:"Opened 18 Nov 2025 · Prelim. view 25 Jun 2026 (IP/26/1444)",stake:"Final decision expected Dec 2026 (Reuters) — not published as of 3 Dec 2026",desc:"First qualitative (non-threshold) DMA designation. If designated: 6 months to comply; fine up to 10% for non-compliance.",src:"https://www.reuters.com/legal/litigation/amazon-microsoft-cloud-units-fall-under-new-onerous-big-tech-gatekeeper-rules-2026-11-30/",srcLabel:"Reuters — 30 Nov 2026"},
 {co:"Amazon",sub:"Marketplace",title:"Marketplace / Buy Box — seller data, Prime",basis:"Antitrust",legal:"Art. 102 TFEU · AT.40462 / AT.40703",status:"Decided — monitoring running",cls:"s-monitor",dates:"Commitments binding 20 Dec 2022",stake:"Trustee reports bi-annually; 5 yrs general, 7 yrs Prime/Buy Box",desc:"Non-public seller data not to be used for Amazon retail; equal Buy Box / Prime treatment; second competing offer.",src:"https://ec.europa.eu/commission/presscorner/detail/en/ip_22_7777",srcLabel:"Commission IP/22/7777"},
 {co:"Amazon",sub:"Amazon Store",title:"DSA — Amazon Store (VLOP)",basis:"DSA",legal:"DSA — VLOP designated 25 Apr 2023",status:"No formal proceedings",cls:"s-none",dates:"RFIs: 15 Nov 2023, 18 Jan 2024, 5 Jul 2024",stake:"VLOP designation challenge rejected by General Court (Nov 2025, reported)",desc:"Only requests for information under the DSA — no formal proceedings.",src:"https://digital-strategy.ec.europa.eu/en/policies/list-designated-vlops-and-vloses",srcLabel:"Commission DSA supervision page"},
 {co:"Microsoft",sub:"Azure",title:"Azure — cloud gatekeeper designation",basis:"DMA",legal:"DMA Arts. 3, 17 — market investigation",status:"Ongoing — preliminary view",cls:"s-live",dates:"Opened 18 Nov 2025 · Prelim. view 25 Jun 2026 (IP/26/1444)",stake:"Final decision not published as of 3 Dec 2026; 3rd investigation to ~May 2027 on DMA-cloud fit",desc:"Same timetable as AWS. See AWS card for designation consequences.",src:"https://www.reuters.com/legal/litigation/amazon-microsoft-cloud-units-fall-under-new-onerous-big-tech-gatekeeper-rules-2026-11-30/",srcLabel:"Reuters — 30 Nov 2026"},
 {co:"Microsoft",sub:"Teams",title:"Teams tying",basis:"Antitrust",legal:"Art. 102 TFEU · AT.40721 / AT.40873",status:"Closed by commitments",cls:"s-closed",dates:"Opened 27 Jul 2023 · Closed 12 Sep 2025 (IP/25/2048)",stake:"No fine; commitments 7 yrs (interoperability 10 yrs), monitoring running",desc:"Tying Teams to Office / Microsoft 365. Commitments: unbundled suites at lower price, pricing separation, interoperability.",src:"https://ec.europa.eu/commission/presscorner/api/files/document/print/en/ip_25_2048/IP_25_2048_EN.pdf",srcLabel:"Commission IP/25/2048"},
 {co:"Microsoft",sub:"Bing / LinkedIn",title:"DSA — Bing (VLOSE), LinkedIn (VLOP)",basis:"DSA",legal:"DSA — designated 25 Apr 2023",status:"No formal proceedings",cls:"s-none",dates:"RFIs only (2024–Sep 2025)",stake:"—",desc:"No formal DSA proceedings. Only requests for information.",src:"https://digital-strategy.ec.europa.eu/en/policies/list-designated-vlops-and-vloses",srcLabel:"Commission DSA supervision page"},
 {co:"Microsoft",sub:"Windows / LinkedIn",title:"DMA — gatekeeper services",basis:"DMA",legal:"DMA — designated 6 Sep 2023",status:"No formal investigation found",cls:"s-none",dates:"—",stake:"BEUC complaint (Nov 2026) is not a proceeding",desc:"No formal DMA non-compliance investigation found. BEUC alleged consent dark patterns / Edge-Bing defaults — a complaint, not a case.",src:"https://www.theregister.com/legal/2026/11/20/big-techs-compliance-with-eu-market-rules-is-performative-consumer-group-says/5311066",srcLabel:"The Register — BEUC, Nov 2026"},
 {co:"Microsoft",sub:"",title:"Interoperability — non-compliance penalty",basis:"Antitrust",legal:"Art. 102 TFEU",status:"Closed — final",cls:"s-closed",dates:"Decision 27 Feb 2008 · Reduced to €860m 27 Jun 2012",stake:"€860m penalty (originally €899m) for not complying with the 2004 interoperability decision",desc:"Microsoft had not provided rivals with complete, accurate interoperability information on reasonable terms, as the 2004 decision required. This penalty is the 2008 bar in the fines chart.",src:"https://www.jonesday.com/en/insights/2013/03/antitrust-alert--european-commission-fines-microsoft-561-million-for-breach-of-commitments",srcLabel:"Jones Day"},
 {co:"Microsoft",sub:"",title:"Browser-choice commitments breach",basis:"Antitrust",legal:"Art. 102 TFEU · commitments decision",status:"Closed — final",cls:"s-closed",dates:"Decision 6 Mar 2013",stake:"€561m fine for breaching the 2009 browser-choice commitments",desc:"Windows users were not shown the promised browser-choice screen between May 2011 and July 2012 — the first fine for failing to honour binding commitments. This fine is the 2013 bar in the fines chart.",src:"https://www.jonesday.com/en/insights/2013/03/antitrust-alert--european-commission-fines-microsoft-561-million-for-breach-of-commitments",srcLabel:"Jones Day"},
 {co:"NVIDIA",sub:"",title:"Run:ai merger — referral challenge",basis:"Merger",legal:"Merger Reg. Art. 22 · M.11766 · T-15/25",status:"Ongoing — litigation only",cls:"s-live",dates:"Referral accepted 31 Oct 2024 · Deal cleared 20 Dec 2024 · Suit filed 10 Jan 2025",stake:"Precedent for below-threshold AI/chip deals after Illumina/Grail (3 Sep 2024)",desc:"NVIDIA challenges the Commission's acceptance of Italy's Art. 22 referral. The deal itself is closed/cleared; T-15/25 pending, no judgment found as of Dec 2026.",src:"https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=OJ:C_202501124",srcLabel:"EUR-Lex — T-15/25"},
 {co:"NVIDIA",sub:"",title:"Hugging Face acquisition",basis:"Merger",legal:"EU merger control — possible Art. 22 referral",status:"No formal investigation found",cls:"s-none",dates:"Agreement 2 Sep 2026 · Expected close H1 2027",stake:"Civil-society letter 24 Nov 2026 urged Phase II / Art. 22 referral",desc:"No formal Commission investigation/notification found as of Dec 2026. Letter cites ~86% AI-chip share and risk of steering Hugging Face toward NVIDIA hardware/CUDA.",src:"https://www.openmarketsinstitute.eu/publications/letter-european-competition-authorities-nvidia-huggingface-investigation",srcLabel:"Open Markets — 24 Nov 2026 letter"},
 {co:"NVIDIA",sub:"",title:"GPUs / CUDA — alleged dominance",basis:"Antitrust",legal:"Art. 102 TFEU (possible)",status:"No formal proceeding found",cls:"s-none",dates:"Informal fact-finding reported Sep–Dec 2024",stake:"No finding, no fine",desc:"Informal RFIs / questionnaires on GPU/networking bundling. NVIDIA's 10-Q (quarter ended 26 Jul 2026) discloses broad RFIs on GPU sales and supply allocation. Claims of a formal investigation are not corroborated.",src:"https://www.autobound.ai/companies/nvidia/10-q/nvidia-faces-information-requests-and-antitrust-inquiries-49dc416f",srcLabel:"NVIDIA 10-Q summary"},
 {co:"NVIDIA",sub:"France — national",title:"France: GPU / CUDA probe",basis:"Antitrust",legal:"French competition law (Art. 102 equivalent)",status:"Ongoing — national investigation",cls:"s-live",dates:"Raid Sep 2023 · Rapporteur 9 Jul 2026: “nearing the end”",stake:"Fine up to 10% worldwide turnover if infringement found; no SO yet",desc:"Autorité de la concurrence probe into CUDA dependence and investments in AI cloud providers (e.g. CoreWeave). No statement of objections yet, no timeline given.",src:"https://www.reuters.com/world/french-competition-authoritys-nvidia-probe-nearing-end-2026-07-09/",srcLabel:"Reuters — 9 Jul 2026"},
];
const dpa=[
 {co:"Google",dpa:"DPC (Ireland)",title:"Location data (Web & App Activity, Location History)",basis:"GDPR",legal:"GDPR — lawfulness, transparency, retention",status:"Decided — €403m fine",cls:"s-decided",dates:"Inquiry Feb 2020 · Decision 21 Sep 2026",stake:"Compliance order within 6 months (to ~Mar 2027); challenged in Irish High Court (reported)",desc:"Processing 25 May 2018–4 Feb 2020, after BEUC complaints. DPC fines list marks collection “Not Confirmed”.",src:"https://www.dataprotection.ie/en/news-media/latest-news/data-protection-commission-fines-google-eu403-million-following-inquiry-googles-processing-location",srcLabel:"Ireland DPC — 21 Sep 2026"},
 {co:"Google",dpa:"DPC (Ireland)",title:"PaLM 2 — DPIA inquiry",basis:"GDPR",legal:"GDPR Art. 35 (DPIA) · s.110 inquiry",status:"Ongoing — no decision",cls:"s-live",dates:"Opened 12 Sep 2024",stake:"Listed as open in DPC AI report (Sep 2026)",desc:"Whether a data-protection impact assessment was required / carried out before processing for PaLM 2.",src:"https://datapacts.com/law/ireland/dpc/",srcLabel:"DPC tracker summary"},
 {co:"Google",dpa:"DPC (Ireland)",title:"Real-time bidding / adtech",basis:"GDPR",legal:"GDPR — programmatic advertising",status:"Ongoing — draft prioritised",cls:"s-live",dates:"Opened May 2019",stake:"Art. 60 cooperation to start Q1 / early Q2 2027 (DPC, via MLex 18 Nov 2026)",desc:"Use of personal data in real-time bidding. Draft decision to be prioritised.",src:"https://www.mlex.com/mlex/data-privacy-security/articles/2551732/google-meta-x-to-see-irish-watchdog-push-to-finalize-gdpr-draft-decisions",srcLabel:"MLex — 18 Nov 2026"},
 {co:"Meta",dpa:"DPC (Ireland)",title:"Right of access — “hive” warehouse",basis:"GDPR",legal:"GDPR — right of access (Veale complaint)",status:"Ongoing — draft prioritised",cls:"s-live",dates:"Inquiry since 2018",stake:"Draft decision prioritised (MLex, Nov 2026)",desc:"Complaint incl. data held in Meta's internal “hive” warehouse.",src:"https://www.mlex.com/mlex/data-privacy-security/articles/2551732/google-meta-x-to-see-irish-watchdog-push-to-finalize-gdpr-draft-decisions",srcLabel:"MLex — 18 Nov 2026"},
 {co:"Meta",dpa:"DPC (Ireland)",title:"AI training on public posts + Meta AI",basis:"GDPR",legal:"GDPR — legitimate interest, opt-out",status:"Supervision / monitoring",cls:"s-monitor",dates:"Paused Jun 2024 · Resumed 27 May 2025",stake:"Training allowed under monitoring; no formal inquiry decision",desc:"Training on public Facebook/Instagram content of EU/EEA adults. noyb filed 11 complaints 6 Jun 2024 (AT, BE, FR, DE, EL, IT, IE, NL, NO, PL, ES) — no outcome recorded.",src:"https://datapacts.com/cases/meta-eu-training/",srcLabel:"Meta AI training tracker"},
 {co:"Microsoft",sub:"LinkedIn",dpa:"DPC (Ireland)",title:"LinkedIn — behavioural advertising",basis:"GDPR",legal:"GDPR — legal basis, transparency, fairness",status:"Decided — under appeal",cls:"s-decided",dates:"Complaint 2018 · Decision 22 Oct 2024",stake:"€310m fine",desc:"Targeted ads legal basis and transparency (La Quadrature du Net complaint).",src:"https://www.dataprotection.ie/en/dpc-guidance/decisions/fines",srcLabel:"DPC fines list"},
 {co:"Meta",dpa:"AEPD (Spain)",title:"Sensitive data for advertising without consent",basis:"Other",legal:"Spanish data-protection law (pre-GDPR)",status:"Closed — final",cls:"s-closed",dates:"Decision Sep 2017",stake:"€1.2m fine",desc:"Facebook used data on users' ideology, sex, religious beliefs, personal tastes and browsing — gathered on and off Facebook — for advertising without their consent.",src:"https://techcrunch.com/2017/09/11/facebook-fined-e1-2m-for-privacy-violations-in-spain/",srcLabel:"TechCrunch"},
 {co:"Google",dpa:"CNIL (France)",title:"Transparency / personalised ads — first big GDPR fine",basis:"GDPR",legal:"GDPR — transparency, information, consent",status:"Closed — upheld on appeal",cls:"s-closed",dates:"Decision 21 Jan 2019",stake:"€50m fine",desc:"Information about how Google processed data for personalised advertising was scattered and hard to find, and the consent obtained for ads personalisation was not valid.",src:"https://www.usitc.gov/publications/332/working_papers/id-096-_taking_a_bite_out_of_cookies_final_paper-compliant_0.pdf",srcLabel:"USITC working paper"},
 {co:"Meta",dpa:"Garante (Italy)",title:"Cambridge Analytica",basis:"GDPR",legal:"Italian Privacy Code / GDPR",status:"Closed — final",cls:"s-closed",dates:"Decision Jun 2019",stake:"€1m fine",desc:"Facebook's handling of Italian users' data in the Cambridge Analytica case, including data gathered through third-party apps.",src:"http://merlin.obs.coe.int/article/8662",srcLabel:"IRIS Merlin"},
 {co:"Google",dpa:"IMY (Sweden)",title:"Right to be forgotten — delisting notices",basis:"GDPR",legal:"GDPR — right to erasure",status:"Closed — final",cls:"s-closed",dates:"Decision Mar 2020 · Final amount Dec 2022",stake:"SEK 50m fine (≈ €4.7m), final Dec 2022",desc:"Google's handling of search delisting requests under the right to be forgotten — including notifying website owners — breached the GDPR.",src:"https://iapp.org/news/a/swedish-dpa-fines-google-in-rtbf-case/",srcLabel:"IAPP"},
 {co:"Google",dpa:"CNIL (France)",title:"Advertising cookies without consent",basis:"ePrivacy",legal:"French Data Protection Act Art. 82 (ePrivacy)",status:"Closed — confirmed by Conseil d'État",cls:"s-closed",dates:"Decision Dec 2020",stake:"€100m fine",desc:"google.fr placed advertising cookies on visitors' devices without consent, and its information banner did not adequately explain them.",src:"https://www.usitc.gov/publications/332/working_papers/id-096-_taking_a_bite_out_of_cookies_final_paper-compliant_0.pdf",srcLabel:"USITC working paper"},
 {co:"Amazon",dpa:"CNIL (France)",title:"Advertising cookies without consent",basis:"ePrivacy",legal:"French Data Protection Act Art. 82 (ePrivacy)",status:"Closed — final",cls:"s-closed",dates:"Decision Dec 2020",stake:"€35m fine",desc:"amazon.fr placed advertising cookies on visitors' devices without consent and without adequate information.",src:"https://www.usitc.gov/publications/332/working_papers/id-096-_taking_a_bite_out_of_cookies_final_paper-compliant_0.pdf",srcLabel:"USITC working paper"},
 {co:"Meta",dpa:"DPC (Ireland)",title:"WhatsApp — transparency",basis:"GDPR",legal:"GDPR — transparency",status:"Decided — under appeal",cls:"s-decided",dates:"Decision Sep 2021",stake:"€225m fine",desc:"WhatsApp did not tell users clearly how it processed their data, or how that data was shared within the Meta group.",src:"https://privacyterms.io/how-much-has-meta-paid-in-gdpr-fines",srcLabel:"PrivacyTerms compilation"},
 {co:"Google",dpa:"CNIL (France)",title:"Refusing cookies harder than accepting",basis:"ePrivacy",legal:"French Data Protection Act Art. 82 (ePrivacy)",status:"Decided",cls:"s-decided",dates:"Decision 31 Dec 2021",stake:"€150m fine; appeal status not verified",desc:"On google.fr and YouTube, refusing cookies took several clicks while accepting them took one.",src:"https://www.usitc.gov/publications/332/working_papers/id-096-_taking_a_bite_out_of_cookies_final_paper-compliant_0.pdf",srcLabel:"USITC working paper"},
 {co:"Meta",dpa:"CNIL (France)",title:"Refusing cookies harder than accepting",basis:"ePrivacy",legal:"French Data Protection Act Art. 82 (ePrivacy)",status:"Decided",cls:"s-decided",dates:"Decision 31 Dec 2021",stake:"€60m fine; appeal status not verified",desc:"On facebook.com, refusing cookies was made harder than accepting them.",src:"https://www.usitc.gov/publications/332/working_papers/id-096-_taking_a_bite_out_of_cookies_final_paper-compliant_0.pdf",srcLabel:"USITC working paper"},
 {co:"Meta",dpa:"DPC (Ireland)",title:"Twelve data breaches — security & accountability",basis:"GDPR",legal:"GDPR — security of processing & accountability",status:"Closed — fine collected",cls:"s-closed",dates:"Decision Mar 2022",stake:"€17m fine — collected",desc:"12 personal-data breaches in the second half of 2018, affecting up to 30m Facebook users; failures in record-keeping and in the technical and organisational measures protecting the data.",src:"https://www.dataprotection.ie/en/dpc-guidance/decisions/fines",srcLabel:"DPC fines list — 19 Nov 2026"},
 {co:"Meta",dpa:"DPC (Ireland)",title:"Instagram — children's data public by default",basis:"GDPR",legal:"GDPR — data protection by design & by default",status:"Decided — under appeal",cls:"s-decided",dates:"Decision Sep 2022",stake:"€405m fine",desc:"Children running Instagram business accounts had their email addresses and phone numbers publicly displayed by default, and teen accounts' settings were not protective enough.",src:"https://www.dataprotection.ie/en/dpc-guidance/decisions/fines",srcLabel:"DPC fines list — 19 Nov 2026"},
 {co:"Meta",dpa:"DPC (Ireland)",title:"Facebook — data scraping",basis:"GDPR",legal:"GDPR — data protection by design",status:"Decided — under appeal",cls:"s-decided",dates:"Decision Nov 2022",stake:"€265m fine",desc:"Phone numbers and other data of 533m Facebook users were scraped and posted on a hacking forum in 2021; Meta had not applied adequate safeguards against that scraping.",src:"https://www.dataprotection.ie/en/dpc-guidance/decisions/fines",srcLabel:"DPC fines list — 19 Nov 2026"},
 {co:"Google",dpa:"AEPD (Spain)",title:"Erasure requests forwarded to Lumen",basis:"GDPR",legal:"GDPR — right to erasure",status:"Decided — under appeal",cls:"s-decided",dates:"Decision May 2022",stake:"€10m fine",desc:"When users exercised their right to erasure, Google sent the requests — including data identifying the requester — to the Lumen Project database, where they were published.",src:"https://www.cliffordchance.com/insights/resources/blogs/talking-tech/en/articles/2022/05/spanish-data-protection-agency-imposes-10-million-euro-fine-on-g.html",srcLabel:"Clifford Chance"},
 {co:"Microsoft",dpa:"CNIL (France)",title:"Bing — cookies without consent",basis:"ePrivacy",legal:"French Data Protection Act Art. 82 (ePrivacy)",status:"Decided",cls:"s-decided",dates:"Decision Dec 2022",stake:"€60m fine; appeal status not verified",desc:"Bing placed advertising cookies on visitors' devices without consent, and refusing them took more effort than accepting them.",src:"https://www.linklaters.com/insights/data-protected/data-protected---france",srcLabel:"Linklaters"},
 {co:"Apple",dpa:"CNIL (France)",title:"App Store — ad identifiers without consent",basis:"ePrivacy",legal:"French Data Protection Act Art. 82 (ePrivacy)",status:"Decided — challenged",cls:"s-decided",dates:"Decision Dec 2022",stake:"€8m fine; later status not verified",desc:"Apple used device identifiers to personalise advertising in the App Store without obtaining users' consent first.",src:"https://www.linklaters.com/insights/data-protected/data-protected---france",srcLabel:"Linklaters"},
 {co:"Meta",dpa:"DPC (Ireland)",title:"Facebook — no valid legal basis for behavioural ads",basis:"GDPR",legal:"GDPR — legal basis for processing",status:"Decided — under appeal",cls:"s-decided",dates:"Decision 4 Jan 2023 (adopted 31 Dec 2022)",stake:"€210m fine",desc:"Facebook could not rely on its contract with users to justify behavioural advertising; no valid legal basis had been shown.",src:"https://techcrunch.com/2023/01/04/facebook-instagram-gdpr-forced-consent-final-decisions/amp/",srcLabel:"TechCrunch"},
 {co:"Meta",dpa:"DPC (Ireland)",title:"Instagram — no valid legal basis for behavioural ads",basis:"GDPR",legal:"GDPR — legal basis for processing",status:"Decided — under appeal",cls:"s-decided",dates:"Decision 4 Jan 2023 (adopted 31 Dec 2022)",stake:"€180m fine",desc:"The companion decision to the Facebook case: Instagram likewise had no valid legal basis for behavioural advertising.",src:"https://techcrunch.com/2023/01/04/facebook-instagram-gdpr-forced-consent-final-decisions/amp/",srcLabel:"TechCrunch"},
 {co:"Meta",dpa:"DPC (Ireland)",title:"WhatsApp — legal basis / transparency",basis:"GDPR",legal:"GDPR — legal basis, transparency",status:"Decided — under appeal",cls:"s-decided",dates:"Decision Jan 2023",stake:"€5.5m fine",desc:"Further DPC findings against WhatsApp on the legal basis for processing and on transparency, following the €225m WhatsApp decision of 2021.",src:"https://privacyterms.io/how-much-has-meta-paid-in-gdpr-fines",srcLabel:"PrivacyTerms compilation"},
 {co:"Meta",dpa:"DPC (Ireland)",title:"EU–US data transfers (Schrems II)",basis:"GDPR",legal:"GDPR — international transfers",status:"Decided — under appeal",cls:"s-decided",dates:"Decision May 2023",stake:"€1.2bn fine — the largest GDPR fine to date",desc:"Meta's transfers of EU users' data to the United States breached the GDPR after Schrems II, and transfers were ordered suspended. Across all its decisions the DPC has fined Meta €4.45bn in total, only ~€20m of it collected (DPC fines page, updated 19 Nov 2026).",src:"https://www.dataprotection.ie/en/dpc-guidance/decisions/fines",srcLabel:"DPC fines list"},
 {co:"Amazon",dpa:"CNIL (France)",title:"Excessive employee monitoring — Amazon France Logistique",basis:"GDPR",legal:"GDPR — employee monitoring, data minimisation",status:"Closed — final",cls:"s-closed",dates:"Decision Dec 2023 · Reduced Dec 2025",stake:"€15m fine (final; orig. €32m)",desc:"Scanner data on Amazon warehouse workers in France was recorded and kept in ways the CNIL found excessively intrusive; the Conseil d'État reduced the fine to €15m in Dec 2025.",src:"https://www.cnil.fr/fr/node/164843",srcLabel:"CNIL"},
 {co:"Meta",dpa:"DPC (Ireland)",title:"Plaintext storage of user passwords",basis:"GDPR",legal:"GDPR — security of processing",status:"Decided — under appeal",cls:"s-decided",dates:"Decision Sep 2024",stake:"€91m fine",desc:"Meta had stored some users' passwords in plaintext on its internal systems, without adequate security measures or timely notification.",src:"https://www.dataprotection.ie/en/dpc-guidance/decisions/fines",srcLabel:"DPC fines list"},
 {co:"Meta",dpa:"DPC (Ireland)",title:"“View As” breach",basis:"GDPR",legal:"GDPR — security, data protection by design",status:"Decided — under appeal",cls:"s-decided",dates:"Decision Dec 2024",stake:"€251m fine",desc:"The 2018 “View As” vulnerability let attackers steal access tokens for some 29m Facebook accounts, including about 3m in the EU.",src:"https://www.dataprotection.ie/en/dpc-guidance/decisions/fines",srcLabel:"DPC fines list"},
 {co:"Google",dpa:"CNIL (France)",title:"Gmail ads as emails + cookies / dark patterns",basis:"ePrivacy",legal:"CPCE Art. L.34-5 · French DPA Art. 82",status:"Decided — injunction closed",cls:"s-monitor",dates:"Complaint 24 Aug 2022 · Decision 1 Sep 2025 · Injunction closed 23 Sep 2026",stake:"€325m fine (€200m LLC + €125m Ireland); appeal of fine not verified",desc:"Gmail ads displayed as emails without consent + account-creation cookies without free/informed consent. Injunction closed after Google changed account path and Gmail ad format.",src:"https://www.cnil.fr/en/closure-injunction-google",srcLabel:"CNIL — injunction closure"},
 {co:"Apple",dpa:"Criminal proceedings (France) (not CNIL)",title:"Siri recordings — criminal investigation",basis:"Other",legal:"Criminal complaint (LDH)",status:"Ongoing",cls:"s-live",dates:"Complaint 13 Feb 2025 · Investigation opened (OFAC)",stake:"Apple denies wrongdoing",desc:"Alleged unlawful collection of voice recordings (whistleblower Thomas Le Bonniec). Not a DPA proceeding. Apple says Siri data never used for marketing/sold; audio retained only on opt-in since 2019.",src:"https://www.channelnews.com.au/apple-faces-probe-over-siri-recordings/",srcLabel:"Press report — Siri probe"},
 {co:"Meta",dpa:"Garante (Italy)",title:"Facebook “Get camera roll suggestions” — gallery access",basis:"ePrivacy",legal:"Art. 122 Italian Privacy Code (ePrivacy)",status:"Decided — €805m fine",cls:"s-decided",dates:"Complaint 10 Jul 2025 · Decision 13 Nov 2026 (Prov. 815)",stake:"Report in 30 days; separate consent + off by default in 60 days; report in 90 days. Meta said it would appeal.",desc:"Access to photos/videos/metadata on ~20m Italian Android users' phones without specific consent, on by default since 2023. ePrivacy route meant no one-stop-shop — Italy could act despite Irish base. AI training was not examined.",src:"https://www.recordinglaw.com/news/garante-meta-photo-gallery-805-million-fine/",srcLabel:"Garante decision via press report"},
 {co:"Amazon",dpa:"Garante (Italy)",title:"Warehouse employee monitoring (Passo Corese)",basis:"GDPR",legal:"GDPR — employee monitoring",status:"Decided — urgent measure",cls:"s-decided",dates:"Inspections 9–12 Feb 2026 · Order 24 Feb 2026 (Prov. 107)",stake:"Processing restricted immediately at all sites using platform; no fine in that order",desc:"Platform free-text notes on health, strike/union participation and family life (retained employment + up to 10 yrs); 4 cameras near toilets/break areas; ~1,800 employees.",src:"https://gdprhub.eu/index.php/Garante_per_la_protezione_dei_dati_personali_(Italy)_-_10224096",srcLabel:"GDPRhub — Prov. 107"},
 {co:"Amazon",dpa:"CNPD (Luxembourg)",title:"Behavioural advertising",basis:"GDPR",legal:"GDPR Art. 6(1)(f)",status:"Decided — annulled & remitted",cls:"s-monitor",dates:"Complaint 2018 · Fine 15 Jul 2021 · Annulled 12 Mar 2026 (52757C)",stake:"Remitted to CNPD for possible new penalty",desc:"Court upheld substance of breaches but found CNPD had not assessed intent/negligence or lesser sanctions. Amazon now relies on consent, which CNPD considers compliant.",src:"https://delano.lu/article/eu746m-fine-cnpd-decision-against-amazon-overturned",srcLabel:"Delano — 12 Mar 2026"},
 {co:"Microsoft",dpa:"APD/GBA (Belgium)",title:"Teams job interviews — US transfers (SCCs / TIA)",basis:"GDPR",legal:"GDPR Arts. 44, 46(2)(c)",status:"Decided — reprimand to agencies",cls:"s-monitor",dates:"Complaint 2021 · Decision 278/2026, 9 Oct 2026",stake:"No fine; no finding against Microsoft itself",desc:"Reprimand to two Belgian public agencies (controllers) for transfers without a transfer impact assessment in 2020–21. No TIA now needed for transfers covered by EU–US Data Privacy Framework.",src:"https://www.jdsupra.com/legalnews/belgian-data-protection-authority-eu-5012155/",srcLabel:"JD Supra — Belgian APD decision"},
 {co:"Meta",dpa:"AP (Netherlands)",title:"Ray-Ban Meta smart glasses",basis:"Other",legal:"AP guidance + civil case",status:"No DPA proceeding",cls:"s-none",dates:"AP warning 19 Nov 2026 · Civil suit filed 26 Nov 2026",stake:"Civil ruling expected mid-Dec 2026",desc:"AP warned consumers not to buy smart/AI camera glasses for daily use (guidance, not enforcement). Consumentenbond + Offlimits sued Meta/EssilorLuxottica in Amsterdam, Netherlands — a civil kort geding, not a DPA case.",src:"https://dailyfoxnews.com/news/34920/dutch-groups-ask-court-to-halt-meta-smart-glasses-sales-over-privacy-concerns",srcLabel:"Press report — Nov 2026"},
 {co:"Amazon",dpa:"AEPD / Court (Spain)",title:"Amazon Flex — criminal-record certificates",basis:"GDPR",legal:"GDPR Art. 10",status:"Decided — fine annulled",cls:"s-closed",dates:"AEPD fine €2m · Court judgment 359/2026, 8 Jul 2026",stake:"Fine annulled",desc:"Audiencia Nacional held a certificate attesting to absence of convictions is not Art. 10 data.",src:"https://www.medialaws.eu/criminal-record-certificates-and-the-limits-of-article-10-gdpr-the-amazon-flex-case/",srcLabel:"MediaLaws — Amazon Flex case"},
 {co:"Meta",dpa:"Court (Spain) (not AEPD)",title:"Behavioural ads — publishers' claim",basis:"Other",legal:"GDPR-compliant consent / competition",status:"Decided — first instance (court)",cls:"s-decided",dates:"Madrid Commercial Court, 20 Nov 2025",stake:"€479m to 87 Spanish publishers; appeal status not recorded in source",desc:"Court award, not a DPA fine: ads without GDPR-compliant consent gave Meta an advantage over Spanish publishers.",src:"https://thegermanyeye.com/meta-fined-spain-data-privacy-competition-29635",srcLabel:"Press report — Madrid court"},
 {co:"Apple",dpa:"DSB (Austria) (via noyb)",title:"Data-subject rights complaint (noyb C017)",basis:"GDPR",legal:"GDPR — data-subject rights",status:"Pending",cls:"s-live",dates:"Filed 18 Jan 2019",stake:"Referred to Ireland (DPC) as lead; no decision found",desc:"Pending 4+ years per noyb tracker.",src:"https://noyb.eu/index%2ephp/en/project/cases?page=%2C3&controller=&order=noyb_case_controller&sort=asc",srcLabel:"noyb case tracker"},
 {co:"Microsoft",sub:"LinkedIn",dpa:"DSB (Austria) (via noyb)",title:"Data-subject rights complaint (noyb C104)",basis:"GDPR",legal:"GDPR — data-subject rights",status:"Pending",cls:"s-live",dates:"Filed 5 May 2026",stake:"Pending 6–12 months per noyb tracker",desc:"LinkedIn Ireland complaint via Austrian DSB.",src:"https://noyb.eu/index%2ephp/en/project/cases?page=%2C3&controller=&order=noyb_case_controller&sort=asc",srcLabel:"noyb case tracker"},
 {co:"Amazon",dpa:"Bundeskartellamt (Germany) (not a DPA)",title:"Price-control mechanisms — competition, not DPA",basis:"Other",legal:"German competition law",status:"Decided — under appeal",cls:"s-decided",dates:"Decision 5 Feb 2026",stake:"Ban + ~€59m disgorgement ordered",desc:"Included to avoid confusion: Germany has no major DPA case against the six found. This is the Bundeskartellamt (competition), plus a separate civil vzbv suit vs Meta on smart glasses (Dec 2026).",src:"https://www.bundeskartellamt.de/EN/Digital_economy/proceedings_against_large_digital_companies/Amazon/Amazon_node.html",srcLabel:"Bundeskartellamt — Amazon"},
];
const LAWS={
 "DMA":{name:"Digital Markets Act — Regulation (EU) 2022/1925",vote:"European Parliament final vote 5 July 2022: 588 in favour · 11 against · 31 abstentions",url:"https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:02022R1925-20221012&qid=1789817464185",urlLabel:"Law on EUR-Lex",voteUrl:"https://www.europarl.europa.eu/pdfs/news/expert/2022/7/press_release/20220701IPR34364/20220701IPR34364_en.pdf",voteLabel:"Parliament vote"},
 "DSA":{name:"Digital Services Act — Regulation (EU) 2022/2065",vote:"European Parliament final vote 5 July 2022: 539 in favour · 54 against · 30 abstentions",url:"https://eur-lex.europa.eu/eli/reg/2022/2065",urlLabel:"Law on EUR-Lex",voteUrl:"https://www.europarl.europa.eu/pdfs/news/expert/2022/7/press_release/20220701IPR34364/20220701IPR34364_en.pdf",voteLabel:"Parliament vote"},
 "GDPR":{name:"GDPR — Regulation (EU) 2016/679",vote:"European Parliament adopted the GDPR on 14 April 2016, approving the Council position at second reading (P8_TA(2016)0125)",url:"https://www.europarl.europa.eu/doceo/document/TA-8-2016-0125_EN.html",urlLabel:"Parliament adopted text (GDPR)",voteUrl:"",voteLabel:""},
 "ePrivacy":{name:"ePrivacy Directive 2002/58/EC, as transposed nationally (e.g. Art. 82 of France's Loi Informatique et Libertés, Art. 122 of Italy's Privacy Code)",vote:"Directive adopted in 2002 under the co-decision procedure — no single Parliament adoption tally is recorded on this page",url:"https://eur-lex.europa.eu/eli/dir/2002/58/oj",urlLabel:"Directive on EUR-Lex",voteUrl:"",voteLabel:""},
 "Antitrust":{name:"Article 102 TFEU · enforcement under Regulation (EC) No 1/2003",vote:"Treaty article — no European Parliament plenary adoption vote; Parliament’s role is scrutiny and questions",url:"",urlLabel:"",voteUrl:"",voteLabel:""},
 "Merger":{name:"Merger Regulation (EC) No 139/2004 — incl. Art. 22 referrals",vote:"Council regulation — no European Parliament plenary adoption vote of the DMA/DSA kind",url:"",urlLabel:"",voteUrl:"",voteLabel:""},
 "Other":{name:"National or other basis — as named on the card",vote:"No single European Parliament vote applies to this basis",url:"",urlLabel:"",voteUrl:"",voteLabel:""}
};
const STATUS_TAG={"s-live":"ongoing","s-decided":"decided","s-closed":"closed / final","s-monitor":"monitoring","s-none":"no formal proceedings"};
/* ---------- Dates (A) & law references (C) ---------- */
const MONTH_NUM={jan:1,feb:2,mar:3,apr:4,may:5,jun:6,jul:7,aug:8,sep:9,oct:10,nov:11,dec:12};
const MONTH_RE="(?:Jan(?:uary)?|Feb(?:ruary)?|Mar(?:ch)?|Apr(?:il)?|May|Jun(?:e)?|Jul(?:y)?|Aug(?:ust)?|Sep(?:tember)?|Oct(?:ober)?|Nov(?:ember)?|Dec(?:ember)?)";
const DATE_FULL_RE=new RegExp("\\b(\\d{1,2})\\s+("+MONTH_RE+")\\s+(\\d{4})\\b","gi");
const DATE_MY_RE=new RegExp("\\b("+MONTH_RE+")\\s+(\\d{4})\\b","gi");
function _p2(n){ return String(n).padStart(2,"0"); }
function _monNum(s){ return MONTH_NUM[s.slice(0,3).toLowerCase()]||0; }
function dateTag(day,monStr,year){
  const m=_monNum(monStr); if(!m) return day+" "+monStr+" "+year;
  return '<time class="date" datetime="'+year+'-'+_p2(m)+'-'+_p2(day)+'">'+_p2(day)+'/'+_p2(m)+'/'+year+'</time>';
}
function dateTagMY(monStr,year){
  const m=_monNum(monStr); if(!m) return monStr+" "+year;
  return '<time class="date" datetime="'+year+'-'+_p2(m)+'">'+_p2(m)+'/'+year+'</time>';
}
/* Format dates inside an HTML string (modal bodies built from data). */
function fmtDatesHTML(s){
  if(s==null) return s;
  let out=String(s).replace(DATE_FULL_RE,function(_,d,mo,y){ return dateTag(d,mo,y); });
  out=out.replace(DATE_MY_RE,function(_,mo,y){
    /* leave a bare month+year that is really part of a larger phrase like "May 2025" — that IS a date, so format it */
    return dateTagMY(mo,y);
  });
  return out;
}
/* Format dates already in the static page: walk text nodes only, so markup,
   attributes and existing links are never touched. */
function fmtDatesInDOM(root){
  if(!root) return;
  const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:function(n){
    if(!n.nodeValue||!/\d/.test(n.nodeValue)) return NodeFilter.FILTER_REJECT;
    if(n.parentElement&&n.parentElement.closest('script,style,a,button,select,option,svg')) return NodeFilter.FILTER_REJECT;
    DATE_FULL_RE.lastIndex=0; DATE_MY_RE.lastIndex=0;
    return (DATE_FULL_RE.test(n.nodeValue)||DATE_MY_RE.test(n.nodeValue))?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_REJECT;
  }});
  const nodes=[]; while(walker.nextNode()) nodes.push(walker.currentNode);
  nodes.forEach(function(n){
    const html=fmtDatesHTML(n.nodeValue.replace(/&/g,"&amp;").replace(/</g,"&lt;"));
    if(html===n.nodeValue) return;
    const tpl=document.createElement("template"); tpl.innerHTML=html;
    n.parentNode.replaceChild(tpl.content,n);
  });
}
/* Law-reference linking (C): a reference opens the matching legislation card. */
const REG_KEY={"2022/1925":"dma","2022/2065":"dsa","2016/679":"gdpr","2022/2380":"usbc","2024/1689":"aiact","2023/2854":"dataact","2019/790":"copyright","2022/868":"dga","2022/2555":"nis2","2024/2847":"cra","2019/1150":"p2b","2019/2161":"omnibus"};
const BASIS_KEY={"DMA":"dma","DSA":"dsa","GDPR":"gdpr","ePrivacy":"eprivacydir","Antitrust":"antitrust","Merger":"merger","Other":"other"};
function lawRefBtn(text,key){ const label=String(text).replace(/<[^>]*>/g,"").replace(/"/g,"&quot;"); return '<button type="button" class="law-ref" data-law-link="'+key+'" aria-label="Open the legislation card: '+label+'">'+text+'</button>'; }
function linkifyLawHTML(s){
  if(s==null) return s;
  let out=String(s);
  out=out.replace(/\b(?:Regulation|Directive) \((?:EU|EC)\) (?:No\.?\s*)?(\d{4}\/\d{3,4})/g,function(m,num){ const k=REG_KEY[num]; return k?lawRefBtn(m,k):m; });
  out=out.replace(/\bArticle 102 TFEU\b|\bArt\. 102 TFEU\b/g,function(m){ return lawRefBtn(m,"antitrust"); });
  out=out.replace(/\bRegulation \(EC\) No 139\/2004\b/g,function(m){ return lawRefBtn(m,"merger"); });
  out=out.replace(/§\s?19a GWB|§19a/g,function(m){ return lawRefBtn(m,"de19a"); });
  out=out.replace(/\b(DMA|DSA|GDPR) (Arts?\.?\s*[\d]+(?:\([\d a-z]+\))?(?:\s*(?:,|and|&|–|-)\s*[\d]+(?:\([\d a-z]+\))?)*)/g,function(m,code,rest){ const k=code==="DMA"?"dma":code==="DSA"?"dsa":"gdpr"; return lawRefBtn(m,k); });
  return out;
}
function enrichHTML(s){ return linkifyLawHTML(fmtDatesHTML(s)); }
/* ==========================================================================
   TAGS & CASE METADATA — EXPLICIT TABLES (table-ized, no longer derived)
   --------------------------------------------------------------------------
   Tags used to exist only as a side-effect of code: tagsFor() scanned each
   case's title / description / legal reference / stake for keywords at page
   load and guessed the tag list, and yearsFor() / countryFor() likewise
   parsed the dates and authority strings on the fly. That guessing is now
   a one-off migration, already run: its output is baked below as data.

   TAGS      — the 37 normalised tags (the old TAG_CANON merge of
               'Merger' / 'merger' into the single tag 'merger' is baked
               in: there is one 'merger' row, kind 'basis / topic').
   CASE_TAGS — case_tags join table: 'Company|Title' -> the case's tags,
               exactly as the old derivation produced them for all 80
               cases. To change a case's tags, edit its row here.
   CASE_META — per-case metadata that was likewise parsed at runtime:
               year (the single chart year), country (from the authority
               field) and fineYear (the year of the fine decision this
               card represents, where it is one of the 40 in FINES).
   tagsFor() / yearsFor() / countryFor() below now read these tables
   first; the old keyword / parsing rules remain only as a fallback for
   a future case added without a row here.
   ========================================================================== */
const TAGS=[
 {name:"Antitrust",kind:"basis"},
 {name:"DMA",kind:"basis"},
 {name:"DSA",kind:"basis"},
 {name:"GDPR",kind:"basis"},
 {name:"ePrivacy",kind:"basis"},
 {name:"Other",kind:"basis"},
 {name:"merger",kind:"basis / topic"},
 {name:"Amazon",kind:"company"},
 {name:"Apple",kind:"company"},
 {name:"Google",kind:"company"},
 {name:"Meta",kind:"company"},
 {name:"Microsoft",kind:"company"},
 {name:"NVIDIA",kind:"company"},
 {name:"closed / final",kind:"status"},
 {name:"decided",kind:"status"},
 {name:"monitoring",kind:"status"},
 {name:"no formal proceedings",kind:"status"},
 {name:"ongoing",kind:"status"},
 {name:"advertising",kind:"topic"},
 {name:"AI",kind:"topic"},
 {name:"cloud",kind:"topic"},
 {name:"consent",kind:"topic"},
 {name:"cookies",kind:"topic"},
 {name:"dark patterns",kind:"topic"},
 {name:"data access",kind:"topic"},
 {name:"data sharing",kind:"topic"},
 {name:"data transfers",kind:"topic"},
 {name:"elections / scams",kind:"topic"},
 {name:"employee monitoring",kind:"topic"},
 {name:"gatekeeper designation",kind:"topic"},
 {name:"interoperability",kind:"topic"},
 {name:"location data",kind:"topic"},
 {name:"minors",kind:"topic"},
 {name:"self-preferencing",kind:"topic"},
 {name:"specification",kind:"topic"},
 {name:"steering",kind:"topic"},
 {name:"tying / bundling",kind:"topic"},
];
const CASE_TAGS={
 "Google|Search self-preferencing":["DMA", "Google", "decided", "self-preferencing"],
 "Google|Google Play steering":["DMA", "Google", "decided", "steering"],
 "Google|Android AI assistants — specification":["DMA", "Google", "monitoring", "specification", "AI"],
 "Google|Search-data sharing — specification":["DMA", "Google", "monitoring", "specification", "AI", "data sharing"],
 "Google|Publishers — site reputation abuse / FRAND":["DMA", "Google", "ongoing"],
 "Google|Adtech self-preferencing":["Antitrust", "Google", "monitoring", "self-preferencing", "advertising"],
 "Google|Use of publishers' + YouTube content for AI":["Antitrust", "Google", "ongoing", "AI"],
 "Google|Android":["Antitrust", "Google", "closed / final"],
 "Google|Google Shopping self-preferencing":["Antitrust", "Google", "closed / final", "self-preferencing"],
 "Google|AdSense for Search":["Antitrust", "Google", "closed / final", "advertising"],
 "Google|DSA — nudification apps":["DSA", "Google", "no formal proceedings", "minors", "AI"],
 "Apple|App Store steering":["DMA", "Apple", "decided", "steering"],
 "Apple|Alternative app distribution":["DMA", "Apple", "ongoing"],
 "Apple|iOS / iPadOS interoperability — specifications":["DMA", "Apple", "decided", "interoperability", "specification"],
 "Apple|Music streaming anti-steering":["Antitrust", "Apple", "decided", "steering"],
 "Apple|User-choice obligations":["DMA", "Apple", "closed / final"],
 "Apple|Gatekeeper designation (App Store, iOS)":["DMA", "Apple", "closed / final", "gatekeeper designation"],
 "Apple|DSA — nudification apps":["DSA", "Apple", "no formal proceedings", "minors", "AI"],
 "Meta|“Consent or pay”":["DMA", "Meta", "decided", "advertising", "consent"],
 "Meta|DSA — elections, advertising & data access":["DSA", "Meta", "ongoing", "advertising", "data access", "elections / scams"],
 "Meta|DSA — protection of minors":["DSA", "Meta", "ongoing", "minors"],
 "Meta|DSA — nudification apps":["DSA", "Meta", "no formal proceedings", "minors", "AI"],
 "Meta|WhatsApp — rival AI assistants":["Antitrust", "Meta", "ongoing", "AI"],
 "Meta|Marketplace tying / unfair terms":["Antitrust", "Meta", "decided", "advertising", "tying / bundling"],
 "Meta|WhatsApp merger — misleading information":["merger", "Meta", "closed / final"],
 "Amazon|Marketplace self-preferencing / ranking":["DMA", "Amazon", "ongoing", "self-preferencing"],
 "Amazon|Pricing practices":["DMA", "Amazon", "ongoing"],
 "Amazon|AWS — cloud gatekeeper designation":["DMA", "Amazon", "ongoing", "gatekeeper designation", "cloud"],
 "Amazon|Marketplace / Buy Box — seller data, Prime":["Antitrust", "Amazon", "monitoring"],
 "Amazon|DSA — Amazon Store (VLOP)":["DSA", "Amazon", "no formal proceedings"],
 "Microsoft|Azure — cloud gatekeeper designation":["DMA", "Microsoft", "ongoing", "gatekeeper designation", "cloud"],
 "Microsoft|Teams tying":["Antitrust", "Microsoft", "closed / final", "interoperability", "tying / bundling"],
 "Microsoft|DSA — Bing (VLOSE), LinkedIn (VLOP)":["DSA", "Microsoft", "no formal proceedings"],
 "Microsoft|DMA — gatekeeper services":["DMA", "Microsoft", "no formal proceedings", "gatekeeper designation", "dark patterns", "consent"],
 "Microsoft|Interoperability — non-compliance penalty":["Antitrust", "Microsoft", "closed / final", "interoperability"],
 "Microsoft|Browser-choice commitments breach":["Antitrust", "Microsoft", "closed / final"],
 "NVIDIA|Run:ai merger — referral challenge":["merger", "NVIDIA", "ongoing", "AI"],
 "NVIDIA|Hugging Face acquisition":["merger", "NVIDIA", "no formal proceedings", "steering", "AI"],
 "NVIDIA|GPUs / CUDA — alleged dominance":["Antitrust", "NVIDIA", "no formal proceedings", "location data", "tying / bundling"],
 "NVIDIA|France: GPU / CUDA probe":["Antitrust", "NVIDIA", "ongoing", "AI", "cloud"],
 "Google|Location data (Web & App Activity, Location History)":["GDPR", "Google", "decided", "location data"],
 "Google|PaLM 2 — DPIA inquiry":["GDPR", "Google", "ongoing", "AI"],
 "Google|Real-time bidding / adtech":["GDPR", "Google", "ongoing", "advertising"],
 "Meta|Right of access — “hive” warehouse":["GDPR", "Meta", "ongoing", "data access", "employee monitoring"],
 "Meta|AI training on public posts + Meta AI":["GDPR", "Meta", "monitoring", "AI"],
 "Microsoft|LinkedIn — behavioural advertising":["GDPR", "Microsoft", "decided", "advertising"],
 "Meta|Sensitive data for advertising without consent":["Other", "Meta", "closed / final", "advertising", "consent"],
 "Google|Transparency / personalised ads — first big GDPR fine":["GDPR", "Google", "closed / final", "advertising", "consent"],
 "Meta|Cambridge Analytica":["GDPR", "Meta", "closed / final"],
 "Google|Right to be forgotten — delisting notices":["GDPR", "Google", "closed / final"],
 "Google|Advertising cookies without consent":["ePrivacy", "Google", "closed / final", "advertising", "cookies", "consent"],
 "Amazon|Advertising cookies without consent":["ePrivacy", "Amazon", "closed / final", "advertising", "cookies", "consent"],
 "Meta|WhatsApp — transparency":["GDPR", "Meta", "decided"],
 "Google|Refusing cookies harder than accepting":["ePrivacy", "Google", "decided", "cookies"],
 "Meta|Refusing cookies harder than accepting":["ePrivacy", "Meta", "decided", "cookies"],
 "Meta|Twelve data breaches — security & accountability":["GDPR", "Meta", "closed / final"],
 "Meta|Instagram — children's data public by default":["GDPR", "Meta", "decided", "minors"],
 "Meta|Facebook — data scraping":["GDPR", "Meta", "decided"],
 "Google|Erasure requests forwarded to Lumen":["GDPR", "Google", "decided"],
 "Microsoft|Bing — cookies without consent":["ePrivacy", "Microsoft", "decided", "advertising", "cookies", "consent"],
 "Apple|App Store — ad identifiers without consent":["ePrivacy", "Apple", "decided", "advertising", "consent"],
 "Meta|Facebook — no valid legal basis for behavioural ads":["GDPR", "Meta", "decided", "advertising"],
 "Meta|Instagram — no valid legal basis for behavioural ads":["GDPR", "Meta", "decided", "advertising"],
 "Meta|WhatsApp — legal basis / transparency":["GDPR", "Meta", "decided"],
 "Meta|EU–US data transfers (Schrems II)":["GDPR", "Meta", "decided", "data transfers"],
 "Amazon|Excessive employee monitoring — Amazon France Logistique":["GDPR", "Amazon", "closed / final", "employee monitoring"],
 "Meta|Plaintext storage of user passwords":["GDPR", "Meta", "decided"],
 "Meta|“View As” breach":["GDPR", "Meta", "decided"],
 "Google|Gmail ads as emails + cookies / dark patterns":["ePrivacy", "Google", "monitoring", "advertising", "cookies", "dark patterns", "consent"],
 "Apple|Siri recordings — criminal investigation":["Other", "Apple", "ongoing"],
 "Meta|Facebook “Get camera roll suggestions” — gallery access":["ePrivacy", "Meta", "decided", "AI", "consent"],
 "Amazon|Warehouse employee monitoring (Passo Corese)":["GDPR", "Amazon", "decided", "employee monitoring"],
 "Amazon|Behavioural advertising":["GDPR", "Amazon", "monitoring", "advertising", "consent"],
 "Microsoft|Teams job interviews — US transfers (SCCs / TIA)":["GDPR", "Microsoft", "monitoring", "data transfers"],
 "Meta|Ray-Ban Meta smart glasses":["Other", "Meta", "no formal proceedings", "AI"],
 "Amazon|Amazon Flex — criminal-record certificates":["GDPR", "Amazon", "closed / final"],
 "Meta|Behavioural ads — publishers' claim":["Other", "Meta", "decided", "advertising", "consent"],
 "Apple|Data-subject rights complaint (noyb C017)":["GDPR", "Apple", "ongoing"],
 "Microsoft|Data-subject rights complaint (noyb C104)":["GDPR", "Microsoft", "ongoing"],
 "Amazon|Price-control mechanisms — competition, not DPA":["Other", "Amazon", "decided"],
};
const CASE_META={
 "Google|Search self-preferencing":{year:"2026",fineYear:2026},
 "Google|Google Play steering":{year:"2026",fineYear:2026},
 "Google|Android AI assistants — specification":{year:"2026"},
 "Google|Search-data sharing — specification":{year:"2026"},
 "Google|Publishers — site reputation abuse / FRAND":{year:"2025"},
 "Google|Adtech self-preferencing":{year:"2025",fineYear:2025},
 "Google|Use of publishers' + YouTube content for AI":{year:"2025"},
 "Google|Android":{year:"2018",fineYear:2018},
 "Google|Google Shopping self-preferencing":{year:"2017",fineYear:2017},
 "Google|AdSense for Search":{year:"2019",fineYear:2019},
 "Google|DSA — nudification apps":{year:"2026"},
 "Apple|App Store steering":{year:"2025",fineYear:2025},
 "Apple|Alternative app distribution":{year:"2025"},
 "Apple|iOS / iPadOS interoperability — specifications":{year:"2025"},
 "Apple|Music streaming anti-steering":{year:"2024",fineYear:2024},
 "Apple|User-choice obligations":{year:"2024"},
 "Apple|Gatekeeper designation (App Store, iOS)":{year:"2026"},
 "Apple|DSA — nudification apps":{year:"2026"},
 "Meta|“Consent or pay”":{year:"2025",fineYear:2025},
 "Meta|DSA — elections, advertising & data access":{year:"2024"},
 "Meta|DSA — protection of minors":{year:"2024"},
 "Meta|DSA — nudification apps":{year:"2026"},
 "Meta|WhatsApp — rival AI assistants":{year:"2025"},
 "Meta|Marketplace tying / unfair terms":{year:"2024",fineYear:2024},
 "Meta|WhatsApp merger — misleading information":{year:"2017",fineYear:2017},
 "Amazon|Marketplace self-preferencing / ranking":{year:"2024"},
 "Amazon|Pricing practices":{year:"2025"},
 "Amazon|AWS — cloud gatekeeper designation":{year:"2025"},
 "Amazon|Marketplace / Buy Box — seller data, Prime":{year:"2022"},
 "Amazon|DSA — Amazon Store (VLOP)":{year:"2023"},
 "Microsoft|Azure — cloud gatekeeper designation":{year:"2025"},
 "Microsoft|Teams tying":{year:"2023"},
 "Microsoft|DSA — Bing (VLOSE), LinkedIn (VLOP)":{year:"2024"},
 "Microsoft|DMA — gatekeeper services":{year:""},
 "Microsoft|Interoperability — non-compliance penalty":{year:"2008",fineYear:2008},
 "Microsoft|Browser-choice commitments breach":{year:"2013",fineYear:2013},
 "NVIDIA|Run:ai merger — referral challenge":{year:"2024"},
 "NVIDIA|Hugging Face acquisition":{year:"2026"},
 "NVIDIA|GPUs / CUDA — alleged dominance":{year:"2024"},
 "NVIDIA|France: GPU / CUDA probe":{year:"2023",country:"France"},
 "Google|Location data (Web & App Activity, Location History)":{year:"2026",country:"Ireland",fineYear:2026},
 "Google|PaLM 2 — DPIA inquiry":{year:"2024",country:"Ireland"},
 "Google|Real-time bidding / adtech":{year:"2019",country:"Ireland"},
 "Meta|Right of access — “hive” warehouse":{year:"2018",country:"Ireland"},
 "Meta|AI training on public posts + Meta AI":{year:"2024",country:"Ireland"},
 "Microsoft|LinkedIn — behavioural advertising":{year:"2024",country:"Ireland",fineYear:2024},
 "Meta|Sensitive data for advertising without consent":{year:"2017",country:"Spain",fineYear:2017},
 "Google|Transparency / personalised ads — first big GDPR fine":{year:"2019",country:"France",fineYear:2019},
 "Meta|Cambridge Analytica":{year:"2019",country:"Italy",fineYear:2019},
 "Google|Right to be forgotten — delisting notices":{year:"2020",country:"Sweden",fineYear:2020},
 "Google|Advertising cookies without consent":{year:"2020",country:"France",fineYear:2020},
 "Amazon|Advertising cookies without consent":{year:"2020",country:"France",fineYear:2020},
 "Meta|WhatsApp — transparency":{year:"2021",country:"Ireland",fineYear:2021},
 "Google|Refusing cookies harder than accepting":{year:"2021",country:"France",fineYear:2021},
 "Meta|Refusing cookies harder than accepting":{year:"2021",country:"France",fineYear:2021},
 "Meta|Twelve data breaches — security & accountability":{year:"2022",country:"Ireland",fineYear:2022},
 "Meta|Instagram — children's data public by default":{year:"2022",country:"Ireland",fineYear:2022},
 "Meta|Facebook — data scraping":{year:"2022",country:"Ireland",fineYear:2022},
 "Google|Erasure requests forwarded to Lumen":{year:"2022",country:"Spain",fineYear:2022},
 "Microsoft|Bing — cookies without consent":{year:"2022",country:"France",fineYear:2022},
 "Apple|App Store — ad identifiers without consent":{year:"2022",country:"France",fineYear:2022},
 "Meta|Facebook — no valid legal basis for behavioural ads":{year:"2023",country:"Ireland",fineYear:2023},
 "Meta|Instagram — no valid legal basis for behavioural ads":{year:"2023",country:"Ireland",fineYear:2023},
 "Meta|WhatsApp — legal basis / transparency":{year:"2023",country:"Ireland",fineYear:2023},
 "Meta|EU–US data transfers (Schrems II)":{year:"2023",country:"Ireland",fineYear:2023},
 "Amazon|Excessive employee monitoring — Amazon France Logistique":{year:"2023",country:"France",fineYear:2023},
 "Meta|Plaintext storage of user passwords":{year:"2024",country:"Ireland",fineYear:2024},
 "Meta|“View As” breach":{year:"2024",country:"Ireland",fineYear:2024},
 "Google|Gmail ads as emails + cookies / dark patterns":{year:"2025",country:"France",fineYear:2025},
 "Apple|Siri recordings — criminal investigation":{year:"2025",country:"France"},
 "Meta|Facebook “Get camera roll suggestions” — gallery access":{year:"2026",country:"Italy",fineYear:2026},
 "Amazon|Warehouse employee monitoring (Passo Corese)":{year:"2026",country:"Italy"},
 "Amazon|Behavioural advertising":{year:"2021",country:"Luxembourg",fineYear:2021},
 "Microsoft|Teams job interviews — US transfers (SCCs / TIA)":{year:"2026",country:"Belgium"},
 "Meta|Ray-Ban Meta smart glasses":{year:"2026",country:"Netherlands"},
 "Amazon|Amazon Flex — criminal-record certificates":{year:"2026",country:"Spain"},
 "Meta|Behavioural ads — publishers' claim":{year:"2025",country:"Spain"},
 "Apple|Data-subject rights complaint (noyb C017)":{year:"2019",country:"Austria"},
 "Microsoft|Data-subject rights complaint (noyb C104)":{year:"2026",country:"Austria"},
 "Amazon|Price-control mechanisms — competition, not DPA":{year:"2026",country:"Germany"},
};
/* Tag normalisation: tags are merged case-insensitively, so a tag that
   arrives in two casings is one tag, not two. The basis "Merger" and the
   keyword tag "merger" used to both land on the same three cards, so the
   Tag dropdown listed "Merger (3)" and "merger (3)" as separate filters
   for the same cards. The canonical form is "merger" (TAG_CANON, keyed by
   the lower-cased tag); every other tag keeps its established spelling —
   "DMA", "DSA", "GDPR", "ePrivacy", "Antitrust", company names, "AI" —
   because an audit of all 80 cards (37 distinct tags) found no other
   case-variant pair. This changes tags only: c.basis itself stays
   "Merger", so the separate Basis dropdown / filter is untouched. */
const TAG_CANON={"merger":"merger"};
function canonTag(tag){
  return TAG_CANON[String(tag).toLowerCase()]||tag;
}
function tagsFor(c){
  const explicit=CASE_TAGS[c.co+'|'+c.title];
  if(explicit) return explicit.slice();
  const byLower=new Map();
  const put=(tag)=>{
    if(!tag) return;
    const key=String(tag).toLowerCase();
    if(!byLower.has(key)) byLower.set(key,canonTag(tag));
  };
  put(c.basis); put(c.co);
  if(STATUS_TAG[c.cls]) put(STATUS_TAG[c.cls]);
  const s=(c.title+" "+c.desc+" "+c.legal+" "+c.stake).toLowerCase();
  const add=(cond,tag)=>{ if(cond) put(tag); };
  add(s.includes("self-preferenc"),"self-preferencing");
  add(s.includes("steering"),"steering");
  add(s.includes("interoperab"),"interoperability");
  add(s.includes("specification"),"specification");
  add(s.includes("gatekeeper"),"gatekeeper designation");
  add(s.includes("minor")||s.includes("under-13")||s.includes("children"),"minors");
  add(s.includes("advertis")||s.includes(" ads")||s.includes("adtech"),"advertising");
  add(/\bai\b/.test(s)||s.includes("artificial intelligence"),"AI");
  add(s.includes("cookie"),"cookies");
  add(s.includes("location"),"location data");
  add(s.includes("transfer"),"data transfers");
  add(s.includes("tying")||s.includes("tied")||s.includes("bundl"),"tying / bundling");
  add(s.includes("cloud")||s.includes("aws")||s.includes("azure"),"cloud");
  add(s.includes("merger")||s.includes("acquisition")||s.includes("run:ai")||s.includes("hugging face"),"merger");
  add(s.includes("dark pattern"),"dark patterns");
  add(s.includes("consent"),"consent");
  add(s.includes("data access")||s.includes("right of access")||s.includes("access —")||s.includes("researcher"),"data access");
  add(s.includes("search-data")||s.includes("search data")||s.includes("data sharing")||s.includes("data-sharing"),"data sharing");
  add(s.includes("employee")||s.includes("warehouse"),"employee monitoring");
  add(s.includes("election")||s.includes("disinformation")||s.includes("scam"),"elections / scams");
  return Array.from(byLower.values());
}
function yearsFor(c){
  /* The single chart year a card belongs to. Matching every year mentioned
     in a card's dates made the chart clicks meaningless: a fine decided in
     2024 whose complaint was filed in 2018 showed up in both years, and a
     case opened in 2024 but decided in 2026 counted twice — so a year bar
     returned 20+ cards against 4–5 charted fines. Now each card has ONE
     primary year: the year of its Decision (or Fine) where the dates name
     one — which for every fine card is exactly its year in the FINES table
     behind the charts — and otherwise the first plausible year in its
     dates (its opening / filing year). Press-release and case numbers
     that look like years ("IP/25/2048", "T-354/25") are stripped first,
     and only 2007–2030 counts. */
  const _meta=CASE_META[c.co+'|'+c.title];
  if(_meta&&_meta.year) return [_meta.year];
  const s=String(c.dates||"").replace(/\bIP\/\d+\/\d+\b/g," ").replace(/\b[TC]-\d+\/\d+\b/g," ");
  const dec=s.match(/\bDecisions?\b[^·]*?((?:19|20)\d{2})/)||s.match(/\bFine\b[^·]*?((?:19|20)\d{2})/);
  if(dec) return [dec[1]];
  const ys=s.match(/(?:19|20)\d{2}/g)||[];
  for(let i=0;i<ys.length;i++){ const n=Number(ys[i]); if(n>=2007&&n<=2030) return [ys[i]]; }
  return [];
}
/* The fine decision each fine card represents, keyed "Company|Title" to
   its year in FINES — one entry per FINES row (40). A click on a coloured
   chart segment filters to these cards only, so the cards shown are
   exactly the decisions that make up that segment: e.g. the 2023 DPA
   segment is the five decisions listed for 2023 below, no more, no fewer.
   Audited against FINES for every year, 2007–2026 (Dec 2026): every
   FINES row now has its own card — the former aggregated "Historic fines
   still under appeal" card, which lumped the 2023 Facebook / Instagram /
   transfers fines together with two 2024 fines and omitted the 2023
   WhatsApp and Amazon fines entirely, has been split into its five
   constituent decisions, and the missing cards for 2017 (Spain), 2019
   (CNIL €50m, AdSense, Cambridge Analytica), 2020 (Sweden, CNIL cookies
   ×2) and 2021 (WhatsApp €225m, CNIL cookies ×2) have been added. */
const FINE_YEAR={
 "Microsoft|Interoperability — non-compliance penalty":2008,
 "Microsoft|Browser-choice commitments breach":2013,
 "Meta|WhatsApp merger — misleading information":2017,
 "Google|Google Shopping self-preferencing":2017,
 "Meta|Sensitive data for advertising without consent":2017,
 "Google|Android":2018,
 "Google|Transparency / personalised ads — first big GDPR fine":2019,
 "Google|AdSense for Search":2019,
 "Meta|Cambridge Analytica":2019,
 "Google|Right to be forgotten — delisting notices":2020,
 "Google|Advertising cookies without consent":2020,
 "Amazon|Advertising cookies without consent":2020,
 "Amazon|Behavioural advertising":2021,
 "Meta|WhatsApp — transparency":2021,
 "Google|Refusing cookies harder than accepting":2021,
 "Meta|Refusing cookies harder than accepting":2021,
 "Meta|Twelve data breaches — security & accountability":2022,
 "Google|Erasure requests forwarded to Lumen":2022,
 "Meta|Instagram — children's data public by default":2022,
 "Meta|Facebook — data scraping":2022,
 "Microsoft|Bing — cookies without consent":2022,
 "Apple|App Store — ad identifiers without consent":2022,
 "Meta|Facebook — no valid legal basis for behavioural ads":2023,
 "Meta|Instagram — no valid legal basis for behavioural ads":2023,
 "Meta|WhatsApp — legal basis / transparency":2023,
 "Meta|EU–US data transfers (Schrems II)":2023,
 "Amazon|Excessive employee monitoring — Amazon France Logistique":2023,
 "Apple|Music streaming anti-steering":2024,
 "Meta|Plaintext storage of user passwords":2024,
 "Microsoft|LinkedIn — behavioural advertising":2024,
 "Meta|Marketplace tying / unfair terms":2024,
 "Meta|“View As” breach":2024,
 "Apple|App Store steering":2025,
 "Meta|“Consent or pay”":2025,
 "Google|Gmail ads as emails + cookies / dark patterns":2025,
 "Google|Adtech self-preferencing":2025,
 "Google|Search self-preferencing":2026,
 "Google|Google Play steering":2026,
 "Google|Location data (Web & App Activity, Location History)":2026,
 "Meta|Facebook “Get camera roll suggestions” — gallery access":2026
};
const CO_LOGO={Google:"google",Apple:"apple",Meta:"meta",Amazon:"amazon",Microsoft:"microsoft",NVIDIA:"nvidia"};
/* Split a compound status ("Ongoing — investigatory steps only") into two
   pills: the main state in the status colour, the qualifier as a quieter
   second pill. The full status text is kept as the group's accessible name,
   and the modal's prose / facts rows still use the full unsplit string. */
function statusPillsHTML(status,cls){
  const s=String(status||'');
  const m=s.match(/^(.*?)\s*(?:—|;)\s*(.+)$/);
  if(m && m[1] && m[2]){
    const subLong=m[2].length>28?' status-long':'';
    return '<span class="status-group" role="img" aria-label="'+s.replace(/"/g,'&quot;')+'"><span class="status '+(cls||'')+'" aria-hidden="true">'+m[1]+'</span><span class="status status-sub'+subLong+'" aria-hidden="true">'+m[2]+'</span></span>';
  }
  return '<span class="status-group"><span class="status '+(cls||'')+(s.length>28?' status-long':'')+'">'+s+'</span></span>';
}
const CARD_REGISTRY=[];
const COUNTRY_NAMES=["Austria","Belgium","Bulgaria","Croatia","Cyprus","Czechia","Denmark","Estonia","Finland","France","Germany","Greece","Hungary","Ireland","Italy","Latvia","Lithuania","Luxembourg","Malta","Netherlands","Poland","Portugal","Romania","Slovakia","Slovenia","Spain","Sweden"];
function countryFor(c){
  /* DPA cases carry their authority in c.dpa, named as an entity with its
     country in parentheses ("DPC (Ireland)"); Commission cases carry it
     in c.sub ("France — national"), country before the em dash. CASE_META
     covers every case, so this parsing is only a fallback. */
  const _meta=CASE_META[c.co+'|'+c.title];
  if(_meta) return _meta.country||"";
  const raw=String(c.dpa||c.sub||"");
  const paren=raw.match(/\(([^)]+)\)/);
  if(paren && COUNTRY_NAMES.includes(paren[1].trim())) return paren[1].trim();
  const prefix=raw.split(" — ")[0].trim();
  return COUNTRY_NAMES.includes(prefix)?prefix:"";
}
function card(c,enforcer){
  const idx=CARD_REGISTRY.length; CARD_REGISTRY.push(c);
  const tags=tagsFor(c), years=yearsFor(c);
  const country=countryFor(c);
  const search=(c.co+' '+(c.sub||'')+' '+(c.dpa||'')+' '+c.title+' '+c.legal+' '+c.desc+' '+c.stake+' '+tags.join(' ')).toLowerCase();
  const firstYear=years.length?years[0]:'';
  const logo=CO_LOGO[c.co]||'google';
  const _cmeta=CASE_META[c.co+'|'+c.title];
  const fineYear=(_cmeta&&_cmeta.fineYear)||FINE_YEAR[c.co+'|'+c.title]||'';
  return `<article class="card" style="--logo:url('assets/logo-${logo}.png')" data-card-idx="${idx}" tabindex="0" role="button" aria-label="Open the full story: ${c.co} — ${c.title}" data-co="${c.co}" data-basis="${c.basis}" data-enforcer="${enforcer||''}" data-country="${country}" data-tags="${tags.join('|')}" data-years="${years.join(',')}" data-fineyear="${fineYear}" data-search="${search}">
    <div class="card-top"><div class="card-id"><span class="co-badge"><img src="assets/logo-${logo}.png" alt=""></span><div class="company">${c.co}</div></div>${statusPillsHTML(c.status,c.cls)}</div>
    <h3>${c.title}</h3>
    <p class="card-teaser">${c.desc}</p>
    <div class="card-foot"><span class="basis-line">${c.basis}${firstYear?' &middot; '+firstYear:''}</span><span class="read-more">Read the case &rarr;</span></div>
  </article>`;
}
/* Case-specific modal explanations — one entry per case, keyed "Company|Title".
   Each text explains THIS case: what the company actually did, to whom,
   and how. There is deliberately no shared boilerplate by legal basis:
   the generic basis paragraphs that used to fill every modal the same
   way have been removed, so two cases on the same regulation read
   differently because the conduct was different. */
const CASE_DETAIL={
 "Google|Search self-preferencing":"In ordinary Google results, Google's own Shopping, hotel, travel and sports units appear at the top in rich boxes with photos, prices and ratings, while rival comparison services appear only as plain blue links further down — if they appear prominently at all. A user comparing prices therefore clicks Google's unit even when a rival lists a better or cheaper offer, and rival services lose the traffic they need to survive, not because their results are worse but because of where and how Google displays its own.",
 "Google|Google Play steering":"A developer selling subscriptions or digital content through an Android app had to use Google Play's billing and pay Google's commission, and was barred from telling users inside the app that the same purchase was cheaper on the developer's own website. Google also charged steering-related fees even when the user did leave Play to buy. The case is about that gag: whether a developer may simply inform its own customers of a cheaper price elsewhere, free of charge.",
 "Google|Android AI assistants — specification":"Gemini can be summoned by voice from any screen, read what is on the screen, act inside other apps and use Google's on-device models. Rival assistants such as ChatGPT or Perplexity could not reach most of those hooks, so they worked as ordinary apps while Gemini worked as part of the phone itself. The specification proceedings do not fine Google: they list, feature by feature — voice invocation, screen context, cross-app actions, background execution and others — what must be opened to rivals, and by when in Android 18.",
 "Google|Search-data sharing — specification":"Google's ranking is trained on billions of real searches: what people typed, what they clicked, what they ignored and how long they stayed. No rival can recreate that history from scratch, however good its own technology is. The specification requires Google to share anonymised query, click, view and ranking data with rival search engines, including AI chatbots that answer from search, on fair and non-discriminatory terms from January 2027 — so a competitor can learn from real search behaviour without seeing who searched for what.",
 "Google|Publishers — site reputation abuse / FRAND":"Many news publishers host third-party commercial content — voucher codes, product guides, sponsored sections — to fund journalism. Google treated that practice under its 'site reputation abuse' policy and sharply demoted the affected publishers in Search, cutting the traffic their businesses depend on, with little warning or room to argue the individual case. The investigation asks whether that enforcement breaches Google's duty to give publishers fair, reasonable and non-discriminatory access to Search, the shop window most publishers cannot do without.",
 "Google|Adtech self-preferencing":"Google sits on every side of the online advertising auction at once. It runs the dominant tool publishers use to sell ad space, the dominant exchange where that space is auctioned, and the dominant tools advertisers use to buy. The Commission found it used that position to favour its own exchange: rival exchanges were given less information, later bids and worse chances to win, while publishers — newspapers and websites that live off advertising — earned less than a neutral auction would have paid them. That built-in conflict of interest, running since at least 2014 and aggravated by earlier infringements, is why the Commission's preliminary view was that only breaking up part of the adtech business would end it.",
 "Google|Use of publishers' + YouTube content for AI":"Two uses of other people's work are at issue. First, AI Overviews and AI Mode answer questions at the top of Google Search using publishers' articles, so the user gets the answer without ever visiting the publisher — and a publisher that refuses the use also disappears from ordinary search results, which for most sites means disappearing altogether. Second, videos uploaded to YouTube are used to train Google's AI models, while rival AI companies are prohibited from using the same YouTube material to train theirs. Publishers and creators supply the raw material either way; the case asks whether Google may take it on those terms because it controls the door.",
 "Google|Android":"To sell a phone with the Play Store — which no Android maker can realistically do without — manufacturers had to pre-install Google Search and Chrome, set Google as the default search engine, and were paid not to pre-install any rival search app. They were also blocked from selling devices running modified 'forked' versions of Android. The effect was that Google's search and browser arrived already chosen on almost every Android phone in Europe, and rivals had to persuade users to switch away from a default most people never change.",
 "Google|Google Shopping self-preferencing":"When a user searched for a product, Google placed its own comparison-shopping service at the top of the results page in an attractive box with images and prices, while rival comparison services — which Google's algorithms treated as a different, lower category — were systematically demoted to the fourth page and beyond, where almost nobody clicks. Traffic to rivals collapsed even though consumers often preferred them. This 2017 decision was the first of the Commission's three landmark Google antitrust fines and the test case for self-preferencing as an abuse.",
 "Google|AdSense for Search":"Websites that wanted a search box with advertising used Google's AdSense for Search. Google's contracts with those publishers contained clauses that stopped them placing rival search adverts on the same pages, required Google's ads to take the most prominent positions, or required Google's written approval before changing how a rival's ads were displayed. Publishers were locked in and rival search-advertising providers were shut out of some of the most valuable pages on the web. The General Court annulled the fine in September 2024, so the condemnation stands in the count of decisions imposed but contributes nothing to the money totals.",
 "Google|DSA — nudification apps":"So-called nudification apps and services use AI to strip the clothes from a photo of a real person, producing a fake nude image of someone who never posed for one — overwhelmingly women and girls, and sometimes minors, with the images then used for humiliation and sextortion. From 2 December 2026 such systems are banned in the EU. This is not yet a case against Google: the Commission has asked, formally, how these apps are found and downloaded through Google Play and Google Search, whether Google assessed the risks of gender-based violence and harm to minors before listing them, and what it actually does to keep them off its services.",
 "Apple|App Store steering":"An app developer on iPhone could not tell its own users, inside the app or by linking out, that a subscription or purchase was cheaper on the developer's website — Apple required the sale to happen inside the App Store, where it takes its commission, or not be mentioned at all. A user who would gladly have paid less on the web never learned the option existed. The €500m decision is about that silence: developers must be allowed to inform users of, and steer them to, cheaper offers outside the App Store free of charge.",
 "Apple|Alternative app distribution":"The DMA forced Apple to allow app stores other than its own and apps downloaded from the web. Apple complied in form but attached conditions the Commission is examining: a Core Technology Fee charged per install even for apps distributed elsewhere, strict eligibility criteria for rival stores, and warning 'scare screens' shown when a user tries to leave Apple's store. The question is whether those frictions make the new freedom unusable in practice. Apple's replacement terms from October 2026 — a lower headline commission and a new 5% Core Technology Commission in place of the per-install fee — are part of the same argument.",
 "Apple|iOS / iPadOS interoperability — specifications":"An Apple Watch pairs with an iPhone in seconds, shows notifications, answers calls and stays connected in the background. A rival smartwatch, a competitor's headphones or a third-party TV historically got a degraded version of each of those connections — slower pairing, missing notifications, restricted Wi-Fi, Bluetooth and NFC access — not because of any technical limit but because Apple reserved the full interfaces for itself. The two specification decisions list the features one by one and require Apple to give third parties the same access, free of charge and on equal terms, with deadlines running feature by feature to June 2027.",
 "Apple|Music streaming anti-steering":"Spotify complained in 2019 that it had to pay Apple's commission on subscriptions sold in its iPhone app — a cost Apple Music, Apple's own competing service, does not bear — and that Apple simultaneously forbade Spotify from telling users inside the app that subscribing on Spotify's website was cheaper. Spotify eventually stopped selling subscriptions in the app at all rather than raise its price above Apple Music's. The €1.84bn fine, most of it a lump-sum addition because a percentage-of-turnover fine alone was not considered deterrent for a company of Apple's size, covers that combination of a tax on the rival and a gag on telling users about it.",
 "Apple|User-choice obligations":"This strand concerned the choices an iPhone presents by default: the browser choice screen shown to users, which apps are set as defaults for browsing, mail and other functions, and whether pre-installed Apple apps can be deleted at all. Apple engaged with the Commission during the investigation and implemented a compliance solution covering all three, so the case was closed in April 2025 with no finding of non-compliance and no fine — the one DMA strand against Apple that ended by agreement rather than decision.",
 "Apple|Gatekeeper designation (App Store, iOS)":"Before any duty can bite, Apple has to be a gatekeeper at all. Apple challenged its September 2023 designation for the App Store and iOS, arguing among other things about how its services and user numbers should be counted. The General Court dismissed the challenge in July 2026, so the designation — and with it every DMA obligation and every other Apple case on this page that depends on it — stands. Any further appeal to the Court of Justice had not been verified when this card was last checked.",
 "Apple|DSA — nudification apps":"So-called nudification apps use AI to produce a fake nude image from an ordinary photo of a real person, without that person's consent — a form of image-based abuse directed mostly at women and girls, including minors. Such systems have been banned in the EU since 2 December 2026. For Apple this is a request for information, not a finding: the Commission has asked how these apps are available through the App Store, whether Apple assessed the risks, including gender-based violence and risks to minors, in its DSA risk assessments, and what measures it takes to stop the downloads.",
 "Meta|“Consent or pay”":"From November 2023, a Facebook or Instagram user in Europe who refused consent to Meta combining their data across its services and tracking them for behavioural advertising was offered one alternative: pay a monthly subscription. There was no free option with less personalised advertising. The Commission found that binary choice is not a genuine choice under the DMA — consent extracted by 'agree to tracking or pay' is not freely given — and fined Meta €200m for the period March to November 2024. Meta's revised model from January 2026 is still being assessed, so further penalties remain possible.",
 "Meta|DSA — elections, advertising & data access":"This is not one complaint but the Commission's whole DSA supervision file on Facebook and Instagram, opened in April 2024: how reports of illegal content are handled and appealed, deceptive design in the interfaces, the transparency of advertising, and whether vetted researchers can get the platform data the DSA promises them. Parts have since settled — in November 2026 Meta's commitments on notice-and-action and complaints were made legally binding and two strands were closed — while the advertising, disinformation and election-monitoring strands continue, and in December 2026 the Commission issued preliminary findings on millions of scam advertisements carried on the services.",
 "Meta|DSA — protection of minors":"Two findings make up this case. In April 2026 the Commission found preliminarily that children under 13 — below Meta's own minimum age — are not effectively prevented from opening Facebook and Instagram accounts, because age checks rely largely on what the user declares. In July 2026 it added the design of the services themselves: infinite scroll, autoplay, push notifications timed to pull teenagers back, and recommender systems optimised for engagement rather than for a young user's welfare. Under the DSA a very large platform must assess and mitigate exactly these systemic risks to minors; the findings say Meta's measures fall short on both the door and the room behind it.",
 "Meta|DSA — nudification apps":"Nudification services turn an ordinary photo — a school photo, a profile picture — into a fake nude image of a real person without consent, and are used to humiliate and blackmail, mostly women and girls. They have been banned in the EU since 2 December 2026. The Commission's request asks Meta how such apps and services are disseminated through Facebook and Instagram, including through advertising on them, whether that risk featured in Meta's DSA risk assessments on gender-based violence and minors, and what mitigation it applies. It is a request for information only: no proceedings have been opened and no breach has been found.",
 "Meta|WhatsApp — rival AI assistants":"In October 2025 Meta changed the terms for the WhatsApp Business platform in a way that, in practice, barred general-purpose AI assistants — the ChatGPTs and Perplexitys of the world — from reaching users through WhatsApp, while Meta's own assistant, Meta AI, is built into WhatsApp free. Businesses that had built on WhatsApp to offer a rival assistant faced a fee structure the Commission's statement of objections treats as equivalent to a ban. Because WhatsApp is the default messaging channel for much of Europe, interim measures in June 2026 restored free access on the pre-October 2025 terms until the final decision, an unusually fast intervention that signals how time-sensitive the Commission considers the foreclosure.",
 "Meta|Marketplace tying / unfair terms":"Every Facebook user automatically has access to Facebook Marketplace, whether they asked for a classifieds service or not — a distribution advantage no standalone rival can match. Separately, competing classified-ad services that advertised on Facebook were, the Commission found, watched: Meta used data from rivals' advertising on its own platform to develop and improve Marketplace against them, and imposed unfair trading conditions on those rivals. The €797.72m fine covers both halves — tying Marketplace to the social network everyone already has, and competing against advertisers using information only the platform owner could see.",
 "Meta|WhatsApp merger — misleading information":"When Facebook bought WhatsApp in 2014, it told the Commission during the merger review that it would be technically impossible to automatically and reliably match Facebook user accounts with WhatsApp user accounts. In 2016 WhatsApp updated its terms and did precisely that, linking users' phone numbers to their Facebook identities so the data could be combined, including for advertising. The €110m fine is not for the matching itself but for misleading the regulator during the review — the merger clearance was left in place, a distinction that has shaped how sceptically later acquirers' technical assurances are read.",
 "Amazon|Marketplace self-preferencing / ranking":"A seller on Amazon Marketplace depends entirely on how Amazon ranks products in search, because the top results take almost all the sales. The question under assessment since March 2024 is whether that ranking systematically favours Amazon's own retail offers and sellers using Amazon's logistics over independent sellers offering the same product at the same or a better price. No formal non-compliance case has been opened — the Commission confirmed in July 2025 that this remains at the stage of investigatory steps — so there is as yet no finding that the ranking is rigged, only an open file.",
 "Amazon|Pricing practices":"Amazon's systems continuously check the prices sellers charge elsewhere on the internet. A seller found offering the same product more cheaply on another site or its own shop can lose the prominent Buy Box, be demoted, or have the listing removed — which in practice means a seller cannot afford to be cheaper anywhere than on Amazon, and prices across the web are pulled up to Amazon's level. The assessment, coordinated with Germany's Bundeskartellamt, which pursued the same mechanisms under national law, asks whether that amounts to Amazon controlling prices it is not a party to.",
 "Amazon|AWS — cloud gatekeeper designation":"Cloud computing was not written into the DMA's original list of gatekeeper services, and Amazon Web Services does not cross the Act's numerical thresholds in the usual way. The Commission opened a market investigation in November 2025 to designate AWS qualitatively instead, on the ground that businesses that build on AWS face high switching costs — data, tools and staff skills locked into one provider's formats — so AWS can act as a gateway between businesses and their customers regardless of the headline numbers. Its preliminary view in June 2026 was that designation is warranted; a final decision was expected in December 2026.",
 "Amazon|Marketplace / Buy Box — seller data, Prime":"Amazon wears two hats on its own marketplace: it runs the market, seeing every third-party seller's non-public data — sales volumes, prices, returns — and it competes in that market as a retailer. The commitments made binding in December 2022 address both conflicts. Amazon may not use non-public seller data for its own retail decisions; the Buy Box that most purchases flow through must treat sellers equally, with a second competing offer shown where it benefits consumers; and Prime eligibility and labelling may not discriminate in favour of Amazon or its logistics customers. A monitoring trustee reports twice a year, for five years generally and seven for Buy Box and Prime.",
 "Amazon|DSA — Amazon Store (VLOP)":"Amazon Store is designated a very large online platform under the DSA, which brings duties on recommender transparency, advertising repositories, protection of minors and risk assessment. So far the Commission's engagement consists of three formal requests for information — November 2023, January 2024 and July 2024 — and Amazon's challenge to the designation itself, which the General Court rejected in November 2025 as reported. No formal proceedings have been opened: this card exists so that the absence of a case is recorded as a checked fact, not an oversight.",
 "Microsoft|Azure — cloud gatekeeper designation":"Microsoft Azure is in the same position as AWS, on the same timetable: a market investigation opened in November 2025 into a qualitative DMA designation for a cloud service that does not meet the standard thresholds, because enterprise customers are deeply locked in once their systems, data and certifications sit on Azure. The Commission's preliminary view of June 2026 pointed towards designation, which would give Azure six months to comply with gatekeeper duties and expose Microsoft to fines of up to 10% of worldwide turnover for non-compliance. A third, longer investigation, running to about May 2027, examines whether the DMA is even the right instrument for cloud.",
 "Microsoft|Teams tying":"Slack complained that Microsoft gave Teams away bundled with Office and Microsoft 365 — the word-processing, spreadsheet and email suites most businesses already pay for and cannot realistically drop — so a rival collaboration tool was competing against a product that arrived pre-installed, automatically launched and effectively free at the point of use. Microsoft first unbundled Teams in Europe and then worldwide during the investigation. The case closed without a fine in September 2025 on binding commitments: suites without Teams at a lower price, a maintained price gap, and interoperability and data-portability for rivals, lasting seven years, ten for interoperability.",
 "Microsoft|DSA — Bing (VLOSE), LinkedIn (VLOP)":"Bing is designated a very large online search engine and LinkedIn a very large online platform under the DSA. The Commission has sent both services requests for information — during 2024 and into September 2025, covering among other things generative-AI risks in Bing around elections and LinkedIn's recommender and advertising systems — but has opened no formal proceedings against either. The card records a nil return after checking, so that 'no case' is a finding and not a gap in the research.",
 "Microsoft|DMA — gatekeeper services":"Microsoft was designated a gatekeeper in September 2023 for Windows and LinkedIn. Unlike Apple, Meta and Google, it has faced no formal DMA non-compliance investigation that could be found. A November 2026 complaint by the consumer organisation BEUC, alleging consent dark patterns and Edge and Bing defaults across the gatekeepers, is a complaint from an outside body, not a proceeding — it is noted on the card precisely so it is not mistaken for one.",
 "Microsoft|Interoperability — non-compliance penalty":"In 2004 the Commission ordered Microsoft to disclose, on reasonable terms, the interoperability information rival makers of work-group servers needed for their machines to talk fully with Windows PCs and servers — the dominant desktop system their customers already owned. Microsoft supplied incomplete and inaccurate information and charged royalties the Commission considered unreasonable, so the sharing the decision required did not happen in practice for years. The 2008 penalty of €899m, reduced to €860m by the General Court in 2012, punished that non-compliance for the period to October 2007; it is a penalty for defying an earlier decision, not a second fine for the original abuse.",
 "Microsoft|Browser-choice commitments breach":"In 2009 Microsoft committed, to settle the browser-tying case, to show every Windows user in Europe a choice screen offering rival browsers — Chrome, Firefox and others — alongside Internet Explorer. A Windows 7 service pack then shipped without the screen, and it stayed missing from May 2011 to July 2012, affecting an estimated 15 million users who were never offered the choice Microsoft had promised. The €561m fine of March 2013 was the first time the Commission fined a company for breaching binding commitments, and Microsoft attributed the omission to a technical error.",
 "NVIDIA|Run:ai merger — referral challenge":"Run:ai, an Israeli startup whose software orchestrates expensive GPU capacity, was acquired by NVIDIA for a sum below the EU's normal merger-notification thresholds, so no filing was required. Italy asked the Commission to review it anyway under Article 22, the referral route for deals that may affect competition in the referring country. NVIDIA's court case, T-15/25, is not about whether the deal harms competition — the Commission cleared the deal itself in December 2024 — but about whether the referral was lawful at all after the Court of Justice's Illumina/Grail judgment narrowed that route. The answer will govern how many below-threshold AI and chip deals can be called in.",
 "NVIDIA|Hugging Face acquisition":"Hugging Face is the central library where AI developers publish and download open models, datasets and tools — infrastructure the whole sector, including NVIDIA's competitors, builds on. NVIDIA agreed in September 2026 to acquire it for $12.93bn. The concern set out in a November 2026 civil-society letter urging a Phase II investigation or an Article 22 referral is that the hub could gradually be steered towards NVIDIA's hardware and its CUDA software, on which an estimated 86% AI-chip share already rests. No formal Commission investigation or notification had been found by December 2026, and the deal is not expected to close before the first half of 2027.",
 "NVIDIA|GPUs / CUDA — alleged dominance":"NVIDIA's advantage is not only its GPUs but CUDA, the software layer developers have written AI code in for over a decade, which runs only on NVIDIA chips — switching hardware means rewriting the software. Reports through late 2024 described informal Commission fact-finding on whether GPUs are bundled with NVIDIA's networking equipment and how scarce GPUs are allocated between customers. NVIDIA's own quarterly filing for the period to July 2026 discloses broad information requests on GPU sales and supply allocation. No formal proceeding, statement of objections or finding exists; claims in some reporting of a formal investigation are not corroborated, which is why this card is marked as none found.",
 "NVIDIA|France: GPU / CUDA probe":"France's Autorité de la concurrence raided NVIDIA's French offices in September 2023 and has been investigating the graphics-card sector since, focusing on the same CUDA dependence as the informal EU-level inquiries and on NVIDIA's investments in AI cloud providers such as CoreWeave, which buy its chips in volume and rent the capacity on. In July 2026 the Autorité's rapporteur said the probe was 'nearing the end', but no statement of objections — the document that turns an investigation into a formal case — had been issued, and no timetable was given. The maximum exposure, if an infringement is eventually found, is 10% of worldwide turnover.",
 "Google|Location data (Web & App Activity, Location History)":"Two Google settings did the damage. 'Location History' was off by default and widely understood to be the location switch; a separate setting, 'Web & App Activity', was on and also stored location-stamped activity, so Google continued collecting where a phone had been even from users who believed they had turned location off. The DPC's inquiry, opened in February 2020 after consumer complaints coordinated by BEUC and covering May 2018 to February 2020, examined the lawfulness of that processing, how transparently it was explained, and how long the data was kept. The €403m fine of September 2026 came with an order to bring the processing into compliance within about six months; Google has challenged it in the Irish High Court as reported.",
 "Google|PaLM 2 — DPIA inquiry":"PaLM 2 is the large language model behind a generation of Google's AI features. Before training or deploying a system like that on personal data, a company must in certain circumstances carry out a data protection impact assessment — a documented examination of what personal data is involved, why it is needed and what could go wrong for the people in it. The DPC's September 2024 inquiry under section 110 asks the threshold question: was such an assessment required here, and if so, was one actually carried out to the required standard before the processing began? There is no decision yet; the DPC's September 2026 AI report still lists the inquiry as open.",
 "Google|Real-time bidding / adtech":"Real-time bidding is the split-second auction that fills most ad slots on the web. To run it, bid requests broadcasting information about the visitor — pages read, location, device, inferred interests — are sent to large numbers of advertising companies, most of whom will never show that person an ad, and the person has no practical way to know who received a profile of them. The DPC opened this inquiry in May 2019 into Google's use of personal data in that system. It has become one of the longest-running GDPR files in Ireland: as of November 2026 the DPC, via MLex, said a draft decision would be prioritised, with cooperation with other EU authorities expected to start in early 2027.",
 "Meta|Right of access — “hive” warehouse":"When a Facebook user exercises the right of access — 'give me a copy of the personal data you hold on me' — Meta supplies a download built for users. The complaint behind this inquiry, from researcher Johnny Ryan's circle and pursued in the name of Michael Veale's access request, concerns what that download leaves out: data held in Meta's internal 'hive' data warehouse, the vast internal store from which the company itself analyses user behaviour. If the warehouse copy is not accessible, the access right shows the user only the shop window, not the stockroom. The inquiry has run since 2018; MLex reported in November 2026 that a draft decision is being prioritised.",
 "Meta|AI training on public posts + Meta AI":"In June 2024 Meta announced it would train its AI models on the public posts, photos and captions of adult Facebook and Instagram users in Europe, relying on 'legitimate interests' rather than consent, with an opt-out form for objectors. The DPC pressed pause within weeks after noyb filed eleven complaints across Europe on 6 June 2024, and Meta delayed the European launch. Training resumed on 27 May 2025 with the DPC monitoring rather than prohibiting it, and Meta AI itself rolled out under the same supervision. No formal inquiry has produced a decision: the position is that the training is allowed, watched, and still argued about — the complaints have no recorded outcome.",
 "Microsoft|LinkedIn — behavioural advertising":"LinkedIn used its members' data — profile information and behaviour on the platform — to target advertising at them, relying on legal bases including consent, contract and legitimate interests. The 2018 complaint by the French digital-rights group La Quadrature du Net said none of those bases was validly established and that members were not told clearly what was being done with their data or why. The DPC agreed on the substance in October 2024: the consent obtained was not properly informed or freely given, the contractual and legitimate-interests claims did not hold, and the transparency information was inadequate. The €310m fine is under appeal by LinkedIn.",
 "Meta|Sensitive data for advertising without consent":"Spain's AEPD found in September 2017 that Facebook was building advertising profiles out of the most sensitive categories of information there are: users' ideology, sex, religious beliefs and personal tastes, plus their browsing on sites outside Facebook that carried its social plug-ins. That information was collected and used to target advertising without the users' consent, including data about people browsing pages with a Like button who were not necessarily logged in, or even members. The €1.2m fine was imposed under Spain's pre-GDPR data-protection law, which is why the amount is small by later standards — the conduct predates the GDPR's turnover-based fines.",
 "Google|Transparency / personalised ads — first big GDPR fine":"NOYB and La Quadrature du Net complained on the day the GDPR took effect that Google forced Android users through a take-it-or-leave-it consent flow. The CNIL agreed in January 2019: essential information about how personal data would be used for personalised advertising was diluted across several documents, clicks away, with purposes described in generic and sometimes contradictory terms, and the consent collected at account creation was neither specific nor unambiguous — pre-ticked and bundled into accepting the whole service. At €50m it was the first GDPR fine of real scale, and France could decide it directly because Google's one-stop-shop arrangements were not yet in place. It was upheld on appeal.",
 "Meta|Cambridge Analytica":"Cambridge Analytica is the case where Facebook handed a third party far more than the third party ever needed. An academic, Aleksandr Kogan, offered Facebook users a personality-quiz app, 'thisisyourdigitallife'. About 270,000 people installed it worldwide — but under Facebook's app permissions at the time, installing it also gave Kogan access to the profile data of the installer's Facebook friends, who had never installed anything, never seen a consent screen and had no idea their data was being collected. In Italy the Garante's case concerned the Italian slice of that harvest: data on Italian users gathered both directly and through third-party apps of this kind, then passed on and used for political profiling in the Cambridge Analytica operation. Facebook had made its users' data available on a scale wholly disproportionate to a quiz — the friends of a user are not the user's to give away. Italy fined Facebook €1m in June 2019 for the Italian handling of the affair.",
 "Google|Right to be forgotten — delisting notices":"When a person successfully asks Google to delist a search result about them under the right to be forgotten, Google's practice was to notify the owner of the website that the link had been removed — a notice that in practice identified the person and the content, inviting the site to republish or draw attention to exactly what had just been delisted, and deterring people from asking at all. Sweden's IMY also found faults in how Google assessed and handled delisting requests themselves. The fine, set at SEK 50m (about €4.7m) and finalised in December 2022 after litigation over the amount, is about that notification practice defeating the right the delisting was meant to protect.",
 "Google|Advertising cookies without consent":"Anyone visiting google.fr in 2020 had advertising cookies placed on their device the moment the page loaded, before clicking anything — including visitors who clicked the information banner's button merely to acknowledge it, which Google treated as acceptance. The banner itself did not explain that cookies would be used for advertising or how to refuse them. Under France's transposition of the ePrivacy rules, Article 82 of the French Data Protection Act, a cookie that is not strictly necessary may only be placed after consent, and there had been none. The €100m fine of December 2020 was confirmed by the Conseil d'État.",
 "Amazon|Advertising cookies without consent":"The Amazon case is the twin of the Google one decided the same month. Visiting amazon.fr placed dozens of advertising cookies on the visitor's device automatically, before any choice was made, and the information banner shown on arrival did not adequately describe what those cookies were for or tell the visitor they could refuse. Because the cookies were for advertising rather than for making the site function, French law required consent first. The CNIL fined Amazon €35m in December 2020; the smaller figure than Google's reflects the scale and turnover the authority attributed to the practice, not a different legal test.",
 "Meta|WhatsApp — transparency":"WhatsApp's privacy information in 2021 ran to long, legalistic policies that the DPC found did not actually tell users, in intelligible form, what data WhatsApp processes, for what purposes, on what legal basis, and — the point users most wanted answered after the controversial 2021 terms update — what is shared with its parent Facebook and the rest of the Meta group and why. The DPC also found the information given to non-users, whose numbers sit in other people's address books on WhatsApp's servers, particularly deficient. The €225m fine was raised substantially from the DPC's original draft after other EU authorities objected through the GDPR consistency mechanism; it is under appeal.",
 "Google|Refusing cookies harder than accepting":"On google.fr and YouTube, accepting cookies took a single click on 'I agree'. Refusing them took several: the user had to open a personalisation menu and work through multiple steps and toggles to reach the same result. The CNIL held in December 2021 that consent built on that asymmetry is not freely given — a refusal must be as easy as an acceptance, one click for one click — and fined Google €150m, then the largest cookie fine it had imposed. The decision is the origin of the 'reject all' button now standard on consent banners across Europe.",
 "Meta|Refusing cookies harder than accepting":"Facebook's cookie banner had the same defect as Google's, decided the same day, 31 December 2021: one click to accept all cookies, a longer path through settings to refuse them. The CNIL reasoned that users nudged by sheer friction into accepting have not consented freely, so every cookie placed on the strength of that click was placed without valid consent. Meta was fined €60m. Together with the parallel Google decision, the pair established the symmetry rule — refusing must be as simple as accepting — that reshaped consent-banner design well beyond France.",
 "Meta|Twelve data breaches — security & accountability":"Between June and December 2018 Facebook notified the DPC of twelve separate personal-data breaches, together affecting up to 30 million users — bugs and incidents that exposed account data Meta was obliged to keep secure. The DPC's inquiry was less about any single breach than about the pattern and the paperwork: whether Meta had appropriate technical and organisational measures in place before the breaches, and whether it had documented its processing and its decisions as the GDPR's accountability principle requires, so that a regulator can reconstruct what happened. The €17m fine of March 2022 has been collected; it is one of the few Meta GDPR fines marked as paid rather than under appeal.",
 "Meta|Instagram — children's data public by default":"Teenagers who wanted Instagram's business or creator tools — often simply to see follower statistics — had to switch to a business account, and that switch made their contact details public by default: a child's email address and phone number displayed on their profile for anyone to see. The DPC also found that Instagram accounts of children were set to public rather than private by default for a period, exposing their posts to strangers unless the child changed a setting they may never have noticed. The €405m fine of September 2022, for data protection by design and by default failures, is under appeal.",
 "Meta|Facebook — data scraping":"Facebook's 'import contacts' and related features were designed so that anyone who knew, or could generate, a phone number could query Facebook's systems and pull back the profile attached to it. Attackers automated that lookup at industrial scale, harvesting names, numbers, locations and other profile fields for some 533 million users in 106 countries, and the database was posted on a hacking forum in April 2021, where it remains a resource for phishing and fraud. The DPC fined Meta €265m in November 2022 not for being attacked but for designing the feature without adequate safeguards against exactly this bulk extraction — rate limits and protections that would have made scraping at that scale impractical.",
 "Google|Erasure requests forwarded to Lumen":"When a Spanish user exercised the right to erasure against a Google search result, Google forwarded the removal request to the Lumen Project, an academic database that archives takedown requests — and the forwarded request, containing information identifying the person asking, was then publicly visible in that database. A person trying to have information about themselves removed from the internet thus had their own request, and their identity, published instead. The AEPD fined Google €10m in May 2022 for that disclosure of the requester's data to a third party without a valid basis, alongside a finding on the erasure process itself. The decision is under appeal.",
 "Microsoft|Bing — cookies without consent":"Visitors to Bing, Microsoft's search engine, had advertising cookies deposited before consenting, and the path to refuse them required more effort than the path to accept — the same asymmetry the CNIL had sanctioned at Google and Facebook a year earlier. There was an additional aggravating feature: a user who did refuse was still tracked by a cookie whose purpose included fraud detection in advertising, in a way the CNIL found went beyond what was necessary. The €60m fine of December 2022 applies the French Article 82 cookie rules to Microsoft for the first time at scale.",
 "Apple|App Store — ad identifiers without consent":"Inside Apple's own App Store on iOS, Apple used identifiers stored on the user's device to personalise the advertising shown in the Store — which apps were promoted to whom — without asking the user for consent first. The irony was not lost on commentators: Apple was simultaneously marketing privacy as a selling point and requiring other developers, through its App Tracking Transparency prompt, to ask permission for the equivalent tracking in their own apps. The CNIL's €8m fine of December 2022 rests on the French cookie rule, Article 82, which covers identifiers read from a device just as it covers cookies placed on one.",
 "Meta|Facebook — no valid legal basis for behavioural ads":"For years Facebook's terms said, in effect, that by using the service you contract for personalised advertising, so behavioural ads needed no separate consent — the 'contract' legal basis. Following binding dispute resolution by the European Data Protection Board after complaints originating with noyb, the DPC decided in January 2023 that personalised advertising is not necessary to perform the contract a user actually signed up for — a social network — and that Meta had therefore been running behavioural advertising on Facebook with no valid legal basis at all. The €210m fine, and the order to find a lawful basis within three months, is what ultimately pushed Meta first towards consent and then towards the 'consent or pay' model examined in the DMA case.",
 "Meta|Instagram — no valid legal basis for behavioural ads":"This is the Instagram half of the same January 2023 decision pair, on identical reasoning: Instagram's terms dressed behavioural advertising up as part of the contract with the user, the EDPB rejected that characterisation, and the DPC found Instagram, like Facebook, had no valid legal basis for processing users' data for behavioural advertising — the profiling of what a user watches, lingers on and likes in order to sell their attention to advertisers. The fine is €180m, lower than Facebook's €210m, reflecting the services' different scales. Both decisions are under appeal, and both are the legal backdrop to Meta's subsequent consent-or-pay redesign.",
 "Meta|WhatsApp — legal basis / transparency":"The €5.5m WhatsApp decision of January 2023 is the smaller follow-up to the €225m transparency fine of 2021, on the neighbouring ground: not only what WhatsApp told users, but the legal basis it claimed for processing their data in order to provide and improve the service — again the contract basis, again found wanting after EDPB intervention, because processing for service improvement and security features as described was not shown to be strictly necessary for the messaging contract itself. It is a modest fine because it covers a narrower slice of processing than the 2021 case, not because the finding is minor.",
 "Meta|EU–US data transfers (Schrems II)":"Meta's business requires European users' data to flow to the United States, where it is processed by Meta Platforms Inc. After the Court of Justice's Schrems II judgment struck down the EU–US Privacy Shield — because US surveillance law does not give Europeans protection essentially equivalent to the GDPR — Meta continued the transfers on standard contractual clauses. The DPC, again following a binding EDPB decision, found in May 2023 that those clauses did not cure the problem and that the transfers themselves infringed the GDPR. The result is the largest GDPR fine ever imposed, €1.2bn, plus an order to suspend the transfers. It is under appeal. Across all its Irish decisions the DPC has fined Meta €4.45bn in total, of which only about €20m had been collected by November 2026.",
 "Amazon|Excessive employee monitoring — Amazon France Logistique":"In Amazon's French warehouses, every worker's hand scanner records activity continuously, including each interruption of scanning longer than a short threshold, and the data was kept for 31 days and used to monitor speed, quality and inactivity worker by worker. The CNIL found in December 2023 that this granularity was excessive: managing a warehouse does not require a minute-by-minute record of every individual, the inactivity alerts put workers under constant pressure, and the retention and the information given to staff fell short as well. The fine, originally €32m, was reduced by the Conseil d'État to €15m in December 2025, which is the final figure.",
 "Meta|Plaintext storage of user passwords":"In March 2019 Meta disclosed that passwords for hundreds of millions of Facebook users, and tens of thousands of Instagram users, had been logged and stored on its internal systems in plain text — readable by employees with access to those systems, instead of being hashed as basic security practice requires, a fault dating back in some systems to 2012. The DPC's €91m fine of September 2024 covers two failures: the security failure of storing credentials unprotected at all, and the notification failure — Meta did not inform the DPC or affected users as promptly and completely as the GDPR requires once it discovered the problem. The decision is under appeal.",
 "Meta|“View As” breach":"Facebook's 'View As' feature let a user see their profile as a stranger would. In September 2018 attackers combined bugs in that feature with access-token theft to take over accounts: they could pivot from one account to its friends and extract the tokens that keep a user logged in, ultimately affecting some 29 million accounts worldwide, about 3 million of them in the EU, with names, contact details and, for many, recent searches and locations exposed. The DPC's €251m fine of December 2024 addresses both the security and design failures that let a privacy feature become the attack route, and shortcomings in what Meta told the regulator and users about the breach.",
 "Google|Gmail ads as emails + cookies / dark patterns":"Two practices were fined together in September 2025. In Gmail, advertising messages were inserted directly into users' inboxes formatted to look like ordinary emails, under the tabs where real mail arrives — direct electronic marketing, the CNIL held, which under the French postal and electronic communications code requires prior consent that Gmail users never gave. And when a user created a Google account, the consent obtained for advertising cookies was neither free nor informed because of dark patterns in the sign-up path. The fine totals €325m, split €200m on Google LLC and €125m on Google Ireland. Google subsequently changed the account path and the Gmail ad format, and the CNIL closed its injunction in September 2026.",
 "Apple|Siri recordings — criminal investigation":"This is not a data-protection authority case at all. A former Apple subcontractor, Thomas Le Bonniec, who had been employed to listen to and grade Siri recordings in Ireland, alleged that recordings — including intimate and confidential moments captured when Siri activated by accident — were routinely recorded and listened to without users' knowledge. The French League of Human Rights filed a criminal complaint in February 2025 and France's anti-corruption and financial-crime office OFAC opened an investigation, as reported. Apple denies wrongdoing and says Siri data has never been used for marketing or sold, and that audio is only retained from users who opt in, a change made in 2019 after the grading programme was exposed.",
 "Meta|Facebook “Get camera roll suggestions” — gallery access":"A Facebook feature called 'Get camera roll suggestions' asked, in effect, for the run of the user's phone. The Garante found that on the phones of some 20 million Italian Android users the feature was on by default from 2023 and gave Facebook access to photos, videos and their metadata — the contents of a person's camera roll, most of which they never chose to post — without the specific consent Italian ePrivacy law requires for access to information stored on a user's device. Because the case ran under Article 122 of the Italian Privacy Code rather than the GDPR's one-stop-shop, Italy could act itself despite Meta's Irish establishment, and did: an €805m fine in November 2026, with orders to obtain separate consent and switch the feature off by default. Meta said it would appeal. AI training was not examined in the decision.",
 "Amazon|Warehouse employee monitoring (Passo Corese)":"At Amazon's Passo Corese site in Italy, and on the same platform elsewhere, managers could record free-text notes on individual warehouse workers that the Garante found included health information, participation in strikes and union activity, and details of family life — kept for the duration of employment and up to ten years afterwards. Four cameras were also positioned near toilets and break areas, and the system covered about 1,800 employees. The February 2026 order is an urgent restrictive measure, not a fine: processing through the platform was restricted immediately at every site using it, pending Amazon bringing the monitoring within the limits of proportionality that employment law and the GDPR impose.",
 "Amazon|Behavioural advertising":"Luxembourg's CNPD fined Amazon €746m in July 2021, then the largest GDPR fine, after a 2018 La Quadrature du Net complaint, finding that Amazon's behavioural-advertising system processed personal data without a valid legal basis. In March 2026 the Luxembourg administrative court annulled the fine and sent the case back: it upheld the substance of the breaches but held that the CNPD had not assessed whether Amazon acted intentionally or negligently, nor considered whether a lesser sanction would do — steps a fine of that size requires. The case is remitted for a possible new, properly reasoned penalty. Amazon in the meantime takes advertising consent, which the CNPD considers compliant, so the practical fight is now about the punishment for the old system, not the system itself.",
 "Microsoft|Teams job interviews — US transfers (SCCs / TIA)":"Two Belgian public employment agencies conducted job interviews over Microsoft Teams in 2020–21, which meant candidates' personal data was transferred to Microsoft in the United States. The Belgian authority's October 2026 decision reprimanded the agencies — the controllers who chose the tool — for making those transfers on standard contractual clauses without first carrying out a transfer impact assessment of US surveillance law, as Schrems II requires. There is no fine and no finding against Microsoft itself, whose product was the conduit rather than the defendant. No such assessment is now needed for transfers covered by the EU–US Data Privacy Framework.",
 "Meta|Ray-Ban Meta smart glasses":"Ray-Ban Meta smart glasses look like ordinary spectacles but contain a camera and microphone that can record people who have no way of knowing they are being filmed, and whose images may be processed for Meta's AI. The Dutch authority's contribution in November 2026 was a warning to consumers not to buy camera glasses for daily use — guidance, not enforcement, and not a proceeding. The legal action is civil: the Consumentenbond consumer association and Offlimits sued Meta and EssilorLuxottica in Amsterdam on 26 November 2026 in summary proceedings to halt sales, with a ruling expected in mid-December 2026.",
 "Amazon|Amazon Flex — criminal-record certificates":"Amazon Flex delivers parcels through self-employed drivers. Spain's AEPD fined Amazon €2m for requiring would-be drivers to provide a certificate showing they had no criminal record, treating that requirement as processing of criminal-conviction data, which Article 10 of the GDPR reserves to official authority or specific legal authorisation. Spain's Audiencia Nacional annulled the fine in July 2026 on a point of definition: a certificate attesting that a person has no convictions is not itself data about a conviction, so Article 10 was never engaged. The case is included because it is a GDPR fine that no longer stands, and the money view counts it at zero.",
 "Meta|Behavioural ads — publishers' claim":"This €479m is a court's damages award, not a regulator's fine. Eighty-seven Spanish publishers sued Meta in the Madrid Commercial Court arguing that for years Meta sold behavioural advertising built on user data processed without GDPR-compliant consent, giving it an unlawful competitive advantage over publishers who had to sell advertising the lawful way and lost revenue as advertisers moved spend to Meta. The court agreed at first instance in November 2025 and quantified the publishers' loss at €479m. The card records it as a court decision because it is routinely misreported as a data-protection fine; its appeal status was not recorded in the source.",
 "Apple|Data-subject rights complaint (noyb C017)":"This file has been waiting since 18 January 2019. It is one of noyb's original data-subject-rights complaints against the streaming and platform companies — that Apple did not properly honour rights of access and related requests concerning the data it holds on users. Because Apple's EU establishment is in Ireland, the Austrian authority referred the complaint to the Irish DPC as lead supervisor under the one-stop-shop, and no decision had been found when the tracker was last checked — a seven-year pendency that is itself the most notable fact about the case, and a standard exhibit in criticism of cross-border GDPR enforcement.",
 "Microsoft|Data-subject rights complaint (noyb C104)":"A data-subject-rights complaint about LinkedIn Ireland, filed through the Austrian DSB on 5 May 2026 and tracked by noyb as case C104. Like the Apple complaint above it travels the one-stop-shop road to Ireland, since LinkedIn's European establishment is there. The noyb tracker estimates a pendency of six to twelve months and no decision had been issued. The card is deliberately thin: at this stage there is a complaint, a controller and a right in issue, and inventing more detail than the source contains would misrepresent a case that has not yet been examined.",
 "Amazon|Price-control mechanisms — competition, not DPA":"This card is a signpost against a false inference. Searches for a German data-protection case against the six come up largely empty — no major DPA case was found — and the German Amazon decision that does exist, of 5 February 2026, is a competition decision by the Bundeskartellamt about the same price-control mechanisms assessed by the Commission under the DMA: a ban plus about €59m in disgorgement of profits, which Amazon has appealed. It sits in the DPA list only to prevent the German gap being read as a research failure, and it is labelled competition, not data protection, throughout. A separate civil suit by the consumer federation vzbv against Meta over smart glasses, from December 2026, is likewise not a DPA case.",
};
function ensurePeriod(s){ s=String(s||'').trim(); return s && !/[.!?]$/.test(s) ? s+'.' : s; }
/* ---------- Modal references ----------
   The facts grid is the at-a-glance area of a modal, so its values stay
   short: a date, basis or source note that used to be inlined in
   parentheses inside a fact value now lives as a numbered note in an
   expandable References field at the very bottom of the modal. A fact
   carries its note as a third element — [label, value, note] —
   renderFactsWithRefs() turns each note into an exponent-style
   superscript number on the value and collects the notes in order, and
   modalRefsHTML() renders the field: the numbered notes first, then
   the modal's sources, which likewise no longer sit in an inline
   "Sources: …" line. Notes are plain text (HTML entities allowed);
   they pass through enrichHTML, so their dates get the compact form. */
function renderFactsWithRefs(facts){
  const notes=[];
  const rows=(facts||[]).map(function(f){
    let val=enrichHTML(f[1]);
    if(f[2]){ notes.push(f[2]); val+='<sup class="ref-mark">'+notes.length+'</sup>'; }
    return '<dt>'+f[0]+'</dt><dd>'+val+'</dd>';
  }).join('');
  return {html: rows?'<dl class="facts-grid">'+rows+'</dl>':'', notes:notes};
}
function modalRefsHTML(notes,sources,checked){
  notes=notes||[]; sources=sources||[];
  if(!notes.length && !sources.length && !checked) return '';
  const bits=[];
  if(notes.length) bits.push(notes.length+' note'+(notes.length===1?'':'s'));
  if(sources.length) bits.push(sources.length+' source'+(sources.length===1?'':'s'));
  let h='<details class="modal-refs"><summary>References'+(bits.length?' <span class="refs-count">'+bits.join(' · ')+'</span>':'')+'</summary><div class="refs-body">';
  if(checked) h+='<p class="refs-checked">'+fmtDatesHTML(checked)+'</p>';
  if(notes.length) h+='<ol class="refs-list">'+notes.map(function(n){ return '<li>'+(String(n).indexOf('<')===-1?enrichHTML(n):n)+'</li>'; }).join('')+'</ol>';
  if(sources.length) h+='<p class="refs-sources-label">Sources</p><ul class="refs-sources">'+sources.map(function(s){ return '<li><a href="'+s[1]+'" target="_blank" rel="noopener">'+s[0]+'</a></li>'; }).join('')+'</ul>';
  return h+'</div></details>';
}
/* ---------- History-aware views & modals (Back button) ----------
   Opening a modal pushes a history entry, so Back closes the modal instead
   of leaving the page; closing with × / overlay / Esc goes back through that
   same entry. Switching views also pushes an entry, so Back steps back
   through views and then out of any modal in the right order. */
let currentView='overview';
let modalOpenState=null; /* {type:'case',idx} | {type:'law',key} | null */
let suppressPop=false;
function _pushState(state){ try{ history.pushState(state,''); }catch(e){} }
function _replaceState(state){ try{ history.replaceState(state,''); }catch(e){} }
function showModalDOM(){
  document.getElementById('modalOverlay').classList.add('open');
  const mc=document.getElementById('modalClose'); if(mc) mc.focus();
}
function hideModalDOM(){
  document.getElementById('modalOverlay').classList.remove('open');
  modalOpenState=null;
}
/* Internal close: no history change (used by popstate & in-modal navigation). */
function closeModalInternal(){ hideModalDOM(); }
/* User-initiated close: hide the modal immediately — never leave the visible
   close dependent on a popstate event arriving (in a sandboxed iframe a
   history step can be delayed or swallowed, which made the × look dead).
   Then, if this modal owns the current history entry, step back so the
   stack stays consistent; the resulting popstate lands on a no-modal entry
   and its hide is a harmless no-op, with view sync still applied. */
function closeCardModal(){
  const hadModal=!!modalOpenState;
  hideModalDOM();
  if(hadModal && history.state && history.state.modal){ try{ history.back(); }catch(e){} }
}
function openCardModal(idx,opts){
  opts=opts||{};
  const c=CARD_REGISTRY[idx]; if(!c) return;
  const tags=tagsFor(c);
  const L=LAWS[c.basis]||LAWS["Other"];
  const key=BASIS_KEY[c.basis]||"other";
  const detailText=CASE_DETAIL[c.co+'|'+c.title]||'';
  const lawProse=detailText?enrichHTML(detailText):'';
  var _modalEl=document.querySelector('.modal'); if(_modalEl) _modalEl.style.setProperty('--modal-logo',"url('assets/logo-"+(CO_LOGO[c.co]||'google')+".png')");
  setModalFlag(null);
  document.getElementById('modalBody').innerHTML=
    '<div class="company" style="display:flex;align-items:center;gap:10px"><span class="co-badge"><img src="assets/logo-'+(CO_LOGO[c.co]||'google')+'.png" alt=""></span><span>'+c.co+(c.sub?' &middot; '+c.sub:'')+'</span></div>'+
    '<div style="margin-top:8px">'+statusPillsHTML(c.status,c.cls)+'</div>'+
    '<h3 id="modalTitle">'+enrichHTML(c.title)+'</h3>'+
    '<p class="modal-lead">'+enrichHTML(ensurePeriod(c.desc))+'<sup class="ref-mark">1</sup></p>'+
    (lawProse?'<p class="modal-prose">'+lawProse+'</p>':'')+
    '<dl class="facts-grid"><dt>Basis</dt><dd>'+lawRefBtn(c.basis,key)+'</dd><dt>Provision</dt><dd>'+lawRefBtn(c.legal,key)+'</dd>'+(c.dpa?'<dt>Authority</dt><dd>'+c.dpa+'</dd>':'')+'<dt>Status</dt><dd>'+c.status+'</dd><dt>Dates</dt><dd>'+fmtDatesHTML(c.dates)+'</dd><dt>At stake</dt><dd>'+fmtDatesHTML(c.stake)+'</dd></dl>'+
    '<div class="tags" style="margin:12px 0 0">'+tags.map(t=>'<button type="button" class="tagbtn" data-tag="'+t+'">'+t+'</button>').join('')+'</div>'+
    modalRefsHTML(['Case source: <a href="'+c.src+'" target="_blank" rel="noopener">'+c.srcLabel+'</a>'],null,null);
  modalOpenState={type:'case',idx:idx};
  showModalDOM();
  if(!opts.fromPop) _pushState({view:currentView,modal:{type:'case',idx:idx}});
}
document.getElementById('commissionGrid').innerHTML = commission.map(c=>card(c,'EC')).join('');
document.getElementById('dpaGrid').innerHTML = dpa.map(c=>card(c,'DPA')).join('');
const q=document.getElementById('q'), coSel=document.getElementById('company'), basisSel=document.getElementById('basis'), countEl=document.getElementById('count');
const selectedTags=new Set();
let chartYear=null;
let chartType=null; /* null | "EC" | "DPA" — the enforcer filter, set ONLY by the legend toggle buttons above the charts (both off = all enforcers). Clicking a year bar never sets it: a year bar always means the whole year, EC + DPA together. */
let coverageCountry=null;
function renderTagCloud(){
  const counts={};
  document.querySelectorAll('.card').forEach(el=>{ (el.dataset.tags||"").split('|').filter(Boolean).forEach(t=>{counts[t]=(counts[t]||0)+1;}); });
  const tags=Object.keys(counts).sort((a,b)=>counts[b]-counts[a]||a.localeCompare(b));
  const sel=document.getElementById('tagSelect');
  const cur=sel.value;
  sel.innerHTML='<option value="">Add a tag filter&hellip;</option>'+tags.filter(t=>!selectedTags.has(t)).map(t=>'<option value="'+t+'">'+t+' ('+counts[t]+')</option>').join('');
  sel.value='';
}
function renderActiveFilters(){
  const parts=[];
  selectedTags.forEach(t=>{ parts.push({kind:'tag',val:t,label:'Tag: '+t}); });
  if(chartYear) parts.push({kind:'year',val:String(chartYear),label:'Chart year: '+chartYear});
  if(chartType) parts.push({kind:'enforcer',val:chartType,label:'Enforcer: '+(chartType==='EC'?'European Commission only':'Data Protection Authorities only')});
  if(coverageCountry) parts.push({kind:'country',val:coverageCountry,label:'Country: '+coverageCountry});
  if(coSel.value) parts.push({kind:'company',val:coSel.value,label:'Company: '+coSel.value});
  if(basisSel.value) parts.push({kind:'basis',val:basisSel.value,label:'Basis: '+basisSel.value});
  const box=document.getElementById('activeFilters');
  if(!parts.length){ box.innerHTML='<span class="count">No tag, year, company, country or basis filter active — showing all cards that match search.</span>'; return; }
  box.innerHTML='<span style="font-size:12px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:var(--muted)">Active filters</span>'+parts.map(p=>'<span class="filter-chip">'+p.label+'<button type="button" data-clear-kind="'+p.kind+'" data-clear-val="'+p.val+'" aria-label="Remove filter '+p.label+'">×</button></span>').join('')+'<button type="button" class="btn" id="clearAllFilters">Clear all filters</button>';
  const clr=document.getElementById('clearAllFilters');
  if(clr) clr.addEventListener('click',clearAll);
}
function syncTagButtons(){
  document.querySelectorAll('.tagbtn').forEach(b=>{ b.classList.toggle('active',selectedTags.has(b.dataset.tag)); });
}
/* The Overview selection bar under the charts: it appears while a
   Ctrl+Click / long-press chart selection is active, names what is selected, and
   offers the deliberate jump (View cases) and the way out (Clear) —
   so a selection built up on Overview is never a dead end. Only the
   chart dimensions (year / enforcer / company) drive it. */
/* The legend toggle buttons mirror chartType: exactly one can be on at
   a time, both off means all enforcers. aria-pressed drives the filled
   selected styling in styles.css. */
function syncLegendButtons(){
  document.querySelectorAll('.legend-btn[data-enforcer]').forEach(b=>{
    b.setAttribute('aria-pressed', chartType===b.dataset.enforcer ? 'true' : 'false');
  });
}
function updateChartSelectionBar(){
  const bar=document.getElementById('chartSelection');
  if(!bar) return;
  const parts=[];
  if(chartYear) parts.push(String(chartYear));
  if(chartType) parts.push(chartType==='EC'?'European Commission only':'Data Protection Authorities only');
  if(coSel.value) parts.push(coSel.value);
  if(!parts.length){ bar.hidden=true; return; }
  bar.hidden=false;
  const txt=document.getElementById('chartSelectionText');
  if(txt) txt.textContent='Selected: '+parts.join(' + ');
}
function apply(){
  const query=q.value.trim().toLowerCase(), co=coSel.value, basis=basisSel.value;
  let n=0;
  document.querySelectorAll('.card').forEach(el=>{
    const cardTags=(el.dataset.tags||"").split('|');
    const cardYears=(el.dataset.years||"").split(',');
    const okQ=!query||el.dataset.search.includes(query);
    const okC=!co||el.dataset.co===co;
    const okB=!basis||el.dataset.basis===basis;
    const okT=selectedTags.size===0||Array.from(selectedTags).every(t=>cardTags.includes(t));
    const okY=!chartYear||cardYears.includes(String(chartYear));
    /* The enforcer filter is independent of the year: set only by the
       legend buttons, it keeps just that enforcer's cards, in any year. */
    const okEnf=!chartType||el.dataset.enforcer===chartType;
    const okCountry=!coverageCountry||el.dataset.country===coverageCountry;
    const show=okQ&&okC&&okB&&okT&&okY&&okEnf&&okCountry;
    el.classList.toggle('hidden',!show); if(show)n++;
  });
  /* A group heading (Commission / national DPAs) is only shown while its
     grid still has at least one card matching the active filters. */
  const commN=document.querySelectorAll('#commissionGrid .card:not(.hidden)').length;
  const dpaN=document.querySelectorAll('#dpaGrid .card:not(.hidden)').length;
  const chEl=document.getElementById('commissionHeading'); if(chEl) chEl.classList.toggle('hidden',commN===0);
  const dhEl=document.getElementById('dpaHeading'); if(dhEl) dhEl.classList.toggle('hidden',dpaN===0);
  countEl.textContent = n+' shown';
  const totalCards=document.querySelectorAll('.card').length;
  const rb=document.getElementById('resultsBar');
  if(rb){ rb.innerHTML='<span><strong>'+n+' of '+totalCards+' cards shown</strong></span><span class="rb-note">'+(n===totalCards?'No filters active.':'Filters are applied below \u2014 clear them from the chips above the list.')+'</span>'; }
  const es=document.getElementById('emptyState'); if(es) es.classList.toggle('hidden', n!==0);
  renderActiveFilters(); syncTagButtons(); renderTagCloud(); updateChartSelectionBar(); syncLegendButtons();
  if(window.__refreshChartSelection) window.__refreshChartSelection();
}
function toggleTag(t){
  if(selectedTags.has(t)) selectedTags.delete(t); else selectedTags.add(t);
  renderTagCloud(); apply();
}
function clearAll(){
  q.value=''; coSel.value=''; basisSel.value=''; selectedTags.clear(); chartYear=null; chartType=null; coverageCountry=null;
  renderTagCloud(); apply();
}
/* Follow a law reference to its legislation card: switch to Laws, highlight
   the card, and open its modal. From inside a modal, replace that modal's
   history entry so Back returns to the page underneath, not the old modal. */
function goToLaw(key,opts){
  opts=opts||{};
  const wasModal=!!modalOpenState;
  if(wasModal) hideModalDOM();
  if(currentView!=='laws') showView('laws',{replace:wasModal,noScroll:true});
  else if(wasModal) _replaceState({view:'laws'});
  const cardEl=document.querySelector('[data-law="'+key+'"]');
  if(cardEl){
    cardEl.scrollIntoView({behavior:'smooth',block:'center'});
    cardEl.classList.add('law-highlight');
    setTimeout(()=>cardEl.classList.remove('law-highlight'),2200);
  }
  if(!opts.cardOnly && typeof openLawModal==='function'){
    setTimeout(()=>openLawModal(key), wasModal||currentView==='laws'?60:260);
  }
}
document.addEventListener('click',e=>{
  const cf=e.target.closest('[data-country-filter]');
  if(cf){ coverageCountry=cf.dataset.countryFilter; apply(); scrollToCards(); return; }
  const lr=e.target.closest('[data-law-link]');
  if(lr){ e.preventDefault(); e.stopPropagation(); goToLaw(lr.dataset.lawLink); return; }
  const db=e.target.closest('[data-details]');
  if(db){ openCardModal(Number(db.dataset.details)); return; }
  const cardEl=e.target.closest('.card[data-card-idx]');
  if(cardEl && !e.target.closest('a,button')){ openCardModal(Number(cardEl.dataset.cardIdx)); return; }
  const tb=e.target.closest('.tagbtn');
  if(tb && tb.dataset.tag){ const inModal=!!tb.closest('#modalOverlay'); toggleTag(tb.dataset.tag); if(inModal){ hideModalDOM(); showView('cases',{replace:true}); } return; }
  const lf=e.target.closest('.law-filter');
  if(lf){ e.stopPropagation(); const wasModal=!!modalOpenState; if(wasModal) hideModalDOM(); basisSel.value=lf.dataset.lawBasis; apply(); showView('cases',{replace:wasModal}); return; }
  const cb=e.target.closest('[data-clear-kind]');
  if(cb){
    const k=cb.dataset.clearKind;
    if(k==='tag') selectedTags.delete(cb.dataset.clearVal);
    if(k==='year'){ chartYear=null; }
    if(k==='enforcer'){ chartType=null; }
    if(k==='country') coverageCountry=null;
    if(k==='company') coSel.value='';
    if(k==='basis') basisSel.value='';
    renderTagCloud(); apply();
  }
});
[q,coSel,basisSel].forEach(el=>el.addEventListener('input',apply));
document.getElementById('reset').addEventListener('click',clearAll);
window.__tracker={
  getYear:()=>chartYear,
  getType:()=>chartType,
  getCompany:()=>coSel.value,
  getCountry:()=>coverageCountry,
  /* Ctrl+Click (Cmd+Click on Mac), or a long-press on a touch screen:
     select / deselect only — the selection is outlined on both charts
     and the filters combine (year + enforcer + company), but the reader
     stays on Overview. Selecting an already selected bar again
     deselects that dimension. */
  /* A year bar always means the whole year (EC + DPA together): toggling
     or jumping a year never touches the legend's enforcer filter, and
     the enforcer filter never changes which year is selected. */
  toggleYear(y){ chartYear=(chartYear===y?null:y); apply(); },
  /* Legacy segment entry points: a click anywhere on a year bar —
     coloured segment included — is a whole-year click now, so these
     ignore the segment's enforcer and behave exactly like the plain
     year calls. Enforcer selection lives only in toggleEnforcer. */
  toggleYearType(y,t){ this.toggleYear(y); },
  toggleCompany(co){ coSel.value=(coSel.value===co?'':co); apply(); },
  /* The legend buttons: click an enforcer to show only that enforcer
     in both charts and the cards; click it again to go back to all
     enforcers. Selecting one enforcer replaces the other. */
  toggleEnforcer(t){ chartType=(chartType===t?null:t); apply(); },
  setEnforcer(t){ chartType=t||null; apply(); },
  /* Straight click: take the reader to the cards showing exactly what the
     clicked bar shows. The clicked dimension is set (never toggled off by
     a plain click — deselecting is Ctrl+Click's / long-press's job),
     any selection already made on the other chart is kept, so the two
     combine, and the view jumps to Cases. */
  jumpYear(y){ chartYear=y; apply(); scrollToCards(); },
  jumpYearType(y,t){ this.jumpYear(y); },
  jumpCompany(co){ coSel.value=co; apply(); scrollToCards(); },
  /* Legacy names: a plain (keyboard / programmatic) activation is a jump. */
  setYear(y){ this.jumpYear(y); },
  setYearType(y,t){ this.jumpYearType(y,t); },
  setCompany(co){ this.jumpCompany(co); },
  setCountry(country){ coverageCountry=(coverageCountry===country?null:country); apply(); if(coverageCountry) scrollToCards(); }
};
function showView(name,opts){
  opts=opts||{};
  const changed=name!==currentView;
  /* Returning to Overview always resets the filter state — every filter:
     search, company, basis, tags, chart year / enforcer, country. This
     runs for every route into Overview: the nav link, the brand and
     footer links, and Back / Forward (the popstate handler below calls
     showView with fromPop), so a reader who went to Cases with chart
     filters on and comes back — however they come back — starts clean,
     with both charts back to their unselected state. */
  if(name==='overview' && typeof clearAll==='function') clearAll();
  currentView=name;
  if(modalOpenState && !opts.keepModal) hideModalDOM();
  document.querySelectorAll('.view-panel').forEach(pn=>{ pn.hidden = pn.id!=='view-'+name; });
  document.querySelectorAll('.nav-link').forEach(t=>{ t.classList.toggle('active', t.dataset.view===name); });
  if(!opts.fromPop){
    if(opts.replace) _replaceState({view:name});
    else if(changed) _pushState({view:name});
  }
  if(!opts.noScroll) window.scrollTo({top:0,behavior:'smooth'});
}
window.__showView=showView;
window.addEventListener('popstate',function(e){
  const st=e.state||{};
  if(st.modal){
    /* Back/Forward landed on a modal entry: show that view, then the modal. */
    if(st.view && st.view!==currentView) showView(st.view,{fromPop:true});
    if(st.modal.type==='case') openCardModal(st.modal.idx,{fromPop:true});
    else if(st.modal.type==='law' && typeof openLawModal==='function') openLawModal(st.modal.key,{fromPop:true});
    else if(st.modal.type==='company' && typeof openCompanyModal==='function') openCompanyModal(st.modal.key,{fromPop:true});
    else if(st.modal.type==='organ' && typeof openOrganModal==='function') openOrganModal(st.modal.key,{fromPop:true});
    return;
  }
  /* No modal in this entry: any open modal closes — this is Back closing a modal. */
  if(modalOpenState) hideModalDOM();
  if(st.view && st.view!==currentView) showView(st.view,{fromPop:true});
});
document.querySelectorAll('.nav-link').forEach(t=>t.addEventListener('click',()=>showView(t.dataset.view)));
_replaceState({view:'overview'});
/* Cards open by keyboard too */
document.addEventListener('keydown',function(e){
  if((e.key==='Enter'||e.key===' ') && document.activeElement && document.activeElement.classList.contains('card')){
    e.preventDefault(); openCardModal(Number(document.activeElement.dataset.cardIdx));
  }
});
/* Navbar: transparent over the hero, turning opaque linearly with
   scroll over a deliberately SHORT range — the first 110px of scroll,
   far less than the hero-height spread used before, so the bar is
   fully opaque almost as soon as the reader starts scrolling. There
   is no toggle point and no timed transition: every frame, scroll
   progress --nav-p is scrollY / 110 clamped to 0–1, and the CSS
   derives the background opacity, hairline, shadow, scrim, text
   colours and the bar's height directly from --nav-p, so every pixel
   scrolled within the range changes the bar by that pixel's share —
   no abrupt step — and the change reverses symmetrically on the way
   back up. */
(function(){
  const nav=document.getElementById('siteNav'); if(!nav) return;
  let ticking=false;
  const update=()=>{
    ticking=false;
    const range=110;
    const p=Math.min(1,Math.max(0,window.scrollY/range));
    nav.style.setProperty('--nav-p',p.toFixed(4));
  };
  const onScroll=()=>{ if(!ticking){ ticking=true; requestAnimationFrame(update); } };
  window.addEventListener('scroll',onScroll,{passive:true});
  window.addEventListener('resize',onScroll,{passive:true});
  update();
  /* Burger collapse: measure the real rendered widths — brand + link
     row + a 24px minimum gap — against the bar's inner width. The
     check runs with the bar temporarily expanded, synchronously in
     one task, so nothing flickers; if the two would touch, the bar
     collapses to the burger. Runs on load, on resize, and again once
     webfonts arrive (they change the measured widths). */
  const brandEl=document.getElementById('brandLink');
  const linksEl=document.getElementById('navLinks');
  const burger=document.getElementById('navBurger');
  const inner=nav.querySelector('.site-nav-inner');
  const closeMenu=()=>{ nav.classList.remove('menu-open'); if(burger){ burger.setAttribute('aria-expanded','false'); burger.setAttribute('aria-label','Open menu'); } };
  const checkCollapse=()=>{
    if(!linksEl||!inner||!brandEl) return;
    nav.classList.remove('is-collapsed','menu-open');
    if(burger) burger.setAttribute('aria-expanded','false');
    const cs=getComputedStyle(inner);
    const avail=inner.clientWidth-parseFloat(cs.paddingLeft)-parseFloat(cs.paddingRight);
    /* Sum the links individually: the row itself can wrap, so its own
       width is not the one-line width. Each link is content-sized and
       never shrinks below its text, so the sum is exact. */
    let linksW=0; const btns=linksEl.querySelectorAll('.nav-link');
    btns.forEach(b=>{ linksW+=b.offsetWidth; });
    const gap=parseFloat(getComputedStyle(linksEl).columnGap)||4;
    linksW+=gap*Math.max(0,btns.length-1);
    const needed=brandEl.offsetWidth+linksW+24;
    if(needed>avail) nav.classList.add('is-collapsed');
  };
  checkCollapse();
  /* Re-check on resize only when the width actually changed: mobile
     browsers also fire resize for height-only changes (the URL bar
     showing/hiding while scrolling), and those must not close a menu
     the user has open. Load and font changes re-check unconditionally. */
  let lastW=window.innerWidth;
  window.addEventListener('resize',()=>{ if(window.innerWidth!==lastW){ lastW=window.innerWidth; checkCollapse(); } },{passive:true});
  window.addEventListener('load',checkCollapse);
  if(document.fonts&&document.fonts.ready) document.fonts.ready.then(checkCollapse);
  if(burger) burger.addEventListener('click',()=>{
    const open=nav.classList.toggle('menu-open');
    burger.setAttribute('aria-expanded',open?'true':'false');
    burger.setAttribute('aria-label',open?'Close menu':'Open menu');
  });
  if(linksEl) linksEl.addEventListener('click',e=>{ if(e.target.closest('.nav-link')) closeMenu(); });
  document.addEventListener('click',e=>{ if(nav.classList.contains('menu-open')&&!nav.contains(e.target)) closeMenu(); });
  document.addEventListener('keydown',e=>{ if(e.key==='Escape'&&nav.classList.contains('menu-open')){ closeMenu(); if(burger) burger.focus(); } });
  const brand=document.getElementById('brandLink');
  if(brand) brand.addEventListener('click',function(e){ e.preventDefault(); showView('overview'); });
  const fl=document.getElementById('footerAboutLink');
  if(fl) fl.addEventListener('click',function(e){ e.preventDefault(); showView('about'); });
  const fb=document.getElementById('footerBrandLink');
  if(fb) fb.addEventListener('click',function(e){ e.preventDefault(); showView('overview'); });
  document.querySelectorAll('[data-footer-view]').forEach(function(b){ b.addEventListener('click',function(){ showView(b.dataset.footerView); }); });
  document.querySelectorAll('[data-about-link]').forEach(function(b){ b.addEventListener('click',function(){ showView('about'); }); });
})();
function scrollToCards(){
  /* noScroll:true is essential: showView() otherwise starts its own smooth
     scroll to the top, and the scrollIntoView below then starts a second
     smooth scroll back down 60ms later — the two compete and the page
     visibly scrolls up then down (back-and-forth). With noScroll there is
     exactly one motion: straight to the results bar. */
  showView('cases',{noScroll:true});
  const target=document.getElementById('resultsBar');
  if(target) requestAnimationFrame(()=>requestAnimationFrame(()=>target.scrollIntoView({behavior:'smooth',block:'start'})));
  else window.scrollTo({top:0,behavior:'smooth'});
}
/* Move the (non-sticky) filter bar into the Cases page */
(function(){ const slot=document.getElementById('controlsSlot'); const ctl=document.querySelector('.controls'); if(slot&&ctl) slot.appendChild(ctl); })();
/* Tag combobox */
document.getElementById('tagSelect').addEventListener('change',function(){ if(this.value){ toggleTag(this.value); } this.value=''; });
/* Modal wiring */
document.getElementById('modalClose').addEventListener('click',closeCardModal);
document.getElementById('modalOverlay').addEventListener('click',function(e){ if(e.target===this) closeCardModal(); });
document.addEventListener('keydown',function(e){ if(e.key==='Escape') closeCardModal(); });
const er=document.getElementById('emptyReset'); if(er) er.addEventListener('click',clearAll);
/* --- Laws & votes: full prose for the modal, keyed by data-law on the cards --- */
const LAW_DETAILS={
 dma:{kick:"EU law · basis of the DMA cases",title:"Digital Markets Act — DMA",
  lead:"The Digital Markets Act is the law behind most of the Commission&rsquo;s recent platform cases on this tracker. Instead of proving abuse market by market, it names the largest platforms as gatekeepers and imposes duties on them in advance.",
  prose:["Regulation (EU) 2022/1925 of 14 September 2022 sets the designation test in Article 3 and the duties in Articles 5, 6 and 7 &mdash; among them the bans on self-preferencing and anti-steering that produced the first DMA fines against Apple, Meta and Google. Where a duty needs spelling out for one company, the Commission opens specification proceedings under Article 8(2), as it has for Apple and Google.",
  "Parliament adopted the Act at its final vote on 5 July 2022 by 588 votes to 11, with 31 abstentions &mdash; one of the largest majorities for any digital law on this page. The same sitting adopted the Digital Services Act."],
  facts:[["Regulation","(EU) 2022/1925"],["Final vote","5 July 2022","Adopted in the same sitting as the Digital Services Act."],["Tally","588 for · 11 against · 31 abstentions"]],
  sources:[["Text on EUR-Lex","https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:02022R1925-20221012&qid=1789817464185"],["Parliament vote — press release","https://www.europarl.europa.eu/pdfs/news/expert/2022/7/press_release/20220701IPR34364/20220701IPR34364_en.pdf"]]},
 dsa:{kick:"EU law · basis of the DSA cases",title:"Digital Services Act — DSA",
  lead:"The Digital Services Act is the EU&rsquo;s content and platform-risk law: it governs how the largest online platforms handle illegal content, advertising, recommender systems and risks to their users.",
  prose:["Regulation (EU) 2022/2065 of 19 October 2022 places the heaviest duties on very large online platforms and search engines, supervised directly by the Commission. The articles cited on the case cards &mdash; notice-and-action (Art. 16), dark patterns (Art. 25), protection of minors (Art. 28), risk assessment (Arts. 34&ndash;35) and researcher data access (Art. 40) &mdash; are the ones Meta&rsquo;s DSA proceedings turn on.",
  "Parliament adopted it on 5 July 2022, in the same sitting as the DMA, by 539 votes to 54, with 30 abstentions."],
  facts:[["Regulation","(EU) 2022/2065"],["Final vote","5 July 2022","Adopted in the same sitting as the Digital Markets Act."],["Tally","539 for · 54 against · 30 abstentions"]],
  sources:[["Text on EUR-Lex","https://eur-lex.europa.eu/eli/reg/2022/2065"],["Parliament vote — press release","https://www.europarl.europa.eu/pdfs/news/expert/2022/7/press_release/20220701IPR34364/20220701IPR34364_en.pdf"]]},
 gdpr:{kick:"EU law · basis of the DPA cases",title:"GDPR — General Data Protection Regulation",
  lead:"The GDPR is the EU&rsquo;s general data-protection regulation &mdash; the basis of most of the data-protection cards on this tracker. Each GDPR case rests on this regulation alone; the cookie and device-access cases rest on the ePrivacy Directive instead, and have their own entry.",
  prose:["Regulation (EU) 2016/679 supplies the rules cited on the GDPR cards &mdash; a lawful basis for processing, transparency, data-subject rights, impact assessments (Art. 35), security of processing and the rules on transfers out of the EU (Arts. 44&ndash;49). Cross-border cases are led by the authority of the company&rsquo;s EU main establishment under the one-stop-shop (Art. 56), which is why so many of these cases are Irish.",
  "Parliament adopted the GDPR on 14 April 2016, approving the Council&rsquo;s position at second reading (P8_TA(2016)0125). The adopted text records that approval rather than a counted for/against split, so no tally is given for this vote."],
  facts:[["Regulation","(EU) 2016/679"],["Adopted","14 April 2016","Parliament approved the Council’s position at second reading (P8_TA(2016)0125); the adopted text records that approval rather than a counted for/against split, so no tally is given for this vote."]],
  sources:[["Parliament adopted text — 14 April 2016","https://www.europarl.europa.eu/doceo/document/TA-8-2016-0125_EN.html"]]},
 eprivacydir:{kick:"EU law · basis of the cookie &amp; device-access cases",title:"ePrivacy Directive — 2002/58/EC",
  lead:"The ePrivacy Directive is the older, narrower instrument behind the cookie cases: it governs confidentiality of electronic communications and, in Article 5(3), storing or accessing information on a user&rsquo;s device. Each ePrivacy case on this tracker rests on this directive as transposed nationally &mdash; not on the GDPR.",
  prose:["Because it is a directive, the cookie rule reaches the companies through national provisions &mdash; Article 82 of France&rsquo;s data-protection act for the CNIL fines, Article 122 of Italy&rsquo;s Privacy Code for the Garante&rsquo;s camera-roll decision, and the French postal and electronic communications code for direct marketing by email. That national route is also why the CNIL and the Garante could fine companies whose GDPR lead supervisor sits in Ireland: ePrivacy enforcement is not channelled through the GDPR one-stop-shop.",
  "The directive dates from 2002 and was amended in 2009. Its planned replacement, the ePrivacy Regulation, was proposed in 2017, never adopted and withdrawn in 2025 &mdash; it has its own entry below &mdash; so the 2002 directive remains the governing law for cookies and device access."],
  facts:[["Directive","2002/58/EC","Adopted in 2002 and amended in 2009."],["Key rule","Art. 5(3) — consent for storing / accessing information on a user&rsquo;s device"],["Applied through","National law — e.g. Art. 82 (France), Art. 122 (Italy)"]],
  sources:[["Directive on EUR-Lex","https://eur-lex.europa.eu/eli/dir/2002/58/oj"]]},
 antitrust:{kick:"EU law · basis of the antitrust cases",title:"Antitrust — Article 102 TFEU",
  lead:"Article 102 of the Treaty on the Functioning of the EU is the classic abuse-of-dominance prohibition &mdash; the basis of the Google Shopping, Android, adtech and Marketplace cases.",
  prose:["It forbids a dominant company from abusing its position, for example by favouring its own services, tying products together or shutting rivals out of a market it controls. Enforcement runs under Regulation (EC) No 1/2003 &mdash; including interim measures under its Article 8 &mdash; and sits with the Commission and national competition authorities, not with Parliament.",
  "There is therefore no Parliament adoption vote to record: Article 102 is primary Treaty law. Parliament&rsquo;s role in these cases is scrutiny &mdash; hearings, written questions and the Commission&rsquo;s answers to them, several of which are cited on the case cards."],
  facts:[["Basis","Article 102 TFEU"],["Enforcement","Regulation (EC) No 1/2003","Including interim measures under its Article 8."],["Parliament vote","None — Treaty article"]],
  sources:[]},
 merger:{kick:"EU law · basis of the merger cases",title:"Merger control",
  lead:"Merger control is the system that reviews takeovers before they close &mdash; including, since Illumina/Grail, smaller deals that a member state refers up to the Commission.",
  prose:["Council Regulation (EC) No 139/2004 sets the thresholds and the procedure. Article 22 lets a member state ask the Commission to examine a deal that falls below the EU thresholds but may affect competition in that state &mdash; the route Italy used for NVIDIA&rsquo;s acquisition of Run:ai, and the precedent NVIDIA is now challenging in case T-15/25.",
  "The Merger Regulation is a Council regulation: there was no Parliament plenary adoption vote of the DMA or DSA kind. The pertinent record on the cards is the referral and the litigation, not a tally."],
  facts:[["Regulation","(EC) No 139/2004"],["Key route","Art. 22 member-state referrals","The route Italy used to refer NVIDIA’s acquisition of Run:ai to the Commission."],["Parliament vote","None — Council regulation"]],
  sources:[]},
 other:{kick:"Mixed bases",title:"Other / national law",
  lead:"Some items on the Cases page are not EU regulation cases at all, and their cards say so.",
  prose:["This group covers a French criminal investigation into Siri recordings, Dutch civil litigation over Meta&rsquo;s smart glasses, a Spanish court award to publishers, and the German Bundeskartellamt&rsquo;s competition decision against Amazon. Each card names its actual basis &mdash; national criminal, civil or competition law &mdash; so it is not mistaken for a Commission or data-protection case.",
  "No single Parliament vote applies to this group. The national-laws section below explains the main national frameworks these items rest on."],
  facts:[["Basis","As named on each card","Covers a French criminal investigation, Dutch civil litigation, a Spanish court award and the Bundeskartellamt’s competition decision against Amazon."],["Parliament vote","None applies"]],
  sources:[]},
 usbc:{kick:"European Parliament vote",title:"USB-C common charger — Directive (EU) 2022/2380",
  lead:"This is the vote that made USB-C the common charging port in the EU &mdash; and forced Apple to abandon its proprietary Lightning connector on devices sold here.",
  prose:["Directive (EU) 2022/2380 of 23 November 2022 amended the Radio Equipment Directive to require a USB Type-C receptacle and USB Power Delivery on wired-charging devices up to 100 W, with harmonised fast charging and labels showing charging characteristics; buyers may also choose to buy a device without a charger. It covers phones, tablets, digital cameras, headphones and headsets, handheld videogame consoles, portable speakers, e-readers, keyboards, mice, portable navigation systems and earbuds.",
  "Parliament voted on 4 October 2022: 602 in favour, 13 against, 8 abstentions, with Alex Agius Saliba (S&amp;D, Malta) as rapporteur, following a provisional agreement on 7 June 2022 and Council approval on 24 October 2022. The rules applied from 28 December 2024 for the main categories; laptops follow on 28 April 2026. Apple was the hold-out in coverage at the time; the same rules reach Google, Microsoft and NVIDIA hardware as manufacturers."],
  facts:[["Directive","(EU) 2022/2380"],["Vote","4 October 2022","Rapporteur Alex Agius Saliba (S&D, Malta); a provisional agreement was reached on 7 June 2022 and the Council approved the text on 24 October 2022."],["Tally","602 for · 13 against · 8 abstentions"],["Applies","28 Dec 2024","For the main categories; laptops follow on 28 April 2026."]],
  sources:[["Parliament press release","https://www.europarl.europa.eu/news/en/press-room/20220930IPR41928/long-awaited-common-charger-for-mobile-devices-will-be-a-reality-in-2024"],["Commission — one common charging solution","https://single-market-economy.ec.europa.eu/sectors/electrical-and-electronic-engineering-industries-eei/radio-equipment-directive-red/one-common-charging-solution-all_mt"]]},
 aiact:{kick:"European Parliament vote",title:"AI Act — Regulation (EU) 2024/1689",
  lead:"The AI Act is the EU&rsquo;s risk-based law for artificial intelligence &mdash; the framework behind the scrutiny of the six companies&rsquo; models, assistants and chips.",
  prose:["Regulation (EU) 2024/1689 bans certain AI uses outright, imposes obligations on high-risk systems, and adds transparency and systemic-risk duties for the most powerful general-purpose AI models. That reaches Google, Microsoft, Meta and Amazon as model developers, NVIDIA through models and compute, and Apple through on-device AI.",
  "Parliament adopted it on 13 March 2024 by 523 votes to 46, with 49 abstentions; the Council followed on 21 May 2024. It entered into force on 1 August 2024, with application phased through to mid-2027. No vote targets NVIDIA specifically &mdash; its exposure runs through these general duties.",
  "Regulation (EU) 2026/1744 &mdash; the Digital Omnibus on AI, adopted 8 July 2026 &mdash; amends the AI Act. From 2 December 2026 the Act applies to AI systems that generate non-consensual sexually explicit or intimate content, including &ldquo;nudification&rdquo; apps, and child sexual abuse material: such systems cannot be placed on the market, put into service or used in the EU. Draft guidelines on the changes are open for feedback until 8 January 2027."],
  facts:[["Regulation","(EU) 2024/1689"],["Vote","13 March 2024","The Council followed on 21 May 2024."],["Tally","523 for · 46 against · 49 abstentions"],["In force","1 August 2024","Application is phased through to mid-2027."],["Amended by","(EU) 2026/1744 — Digital Omnibus on AI","From 2 December 2026 the Act applies to AI systems that generate non-consensual sexually explicit or intimate content, including “nudification” apps, and child sexual abuse material."],["Omnibus adopted","8 July 2026"],["Guidelines feedback","Until 8 January 2027"]],
  sources:[["Parliament press release","https://www.europarl.europa.eu/pdfs/news/expert/2024/3/press_release/20240308IPR19015/20240308IPR19015_en.pdf"],["OEIL procedure summary","https://oeil.europarl.europa.eu/oeil/en/document-summary?id=1780523"],["Commission — EU ban on AI nudification apps","https://digital-strategy.ec.europa.eu/en/news/eu-ban-ai-nudification-apps-starts-apply"]]},
 dataact:{kick:"European Parliament vote",title:"Data Act — Regulation (EU) 2023/2854",
  lead:"The Data Act decides who can access and share data generated by connected products &mdash; and how easily customers can leave a cloud provider.",
  prose:["Regulation (EU) 2023/2854 gives users access to data from their connected products, sets rules for sharing it, regulates switching between cloud and data-processing services, and lays down requirements for smart contracts. It matters most directly to Amazon, Microsoft and Google as cloud providers, and to all six as holders of product and cloud data.",
  "Parliament&rsquo;s final adoption vote was on 9 November 2023: 481 in favour, 31 against, 71 abstentions. An earlier partial first-reading vote on 14 March 2023 is not the adoption. The Act entered into force on 11 January 2024 and applies from 12 September 2025; the Council approved it on 27 November 2023."],
  facts:[["Regulation","(EU) 2023/2854"],["Vote","9 November 2023","The final adoption vote; an earlier partial first-reading vote on 14 March 2023 is not the adoption."],["Tally","481 for · 31 against · 71 abstentions"],["Applies","12 September 2025","Entered into force on 11 January 2024; the Council approved it on 27 November 2023."]],
  sources:[["Adopted text — EUR-Lex","https://eur-lex.europa.eu/legal-content/EN/ALL/?uri=EP:P9_TA(2023)0385"],["Adoption report — Mondaq","https://www.mondaq.com:443/data-protection/1393188/european-parliament-adopts-final-version-of-the-data-act"]]},
 copyright:{kick:"European Parliament vote",title:"Copyright Directive — Directive (EU) 2019/790",
  lead:"The Copyright Directive rewrote the economics of online content &mdash; and sits behind Google&rsquo;s long-running disputes with European press publishers.",
  prose:["Directive (EU) 2019/790 created a neighbouring right for press publishers (Article 15) and made platforms liable for user-uploaded copyrighted content unless they license it or act on it (Article 17). It bears directly on Google &mdash; Google News and YouTube &mdash; and on Meta&rsquo;s services. France transposed the publishers&rsquo; right first, in July 2019, which led to the French competition fines against Google described in the national-laws section.",
  "Parliament adopted it on 26 March 2019 in the closest vote on this page: 348 in favour, 274 against, 36 abstentions, as announced in the chamber. After corrections of mistaken votes, the roll-call record stands at 338&ndash;284. The Council approved the text on 15 April 2019 and member states had two years to transpose it."],
  facts:[["Directive","(EU) 2019/790"],["Vote","26 March 2019","The Council approved the text on 15 April 2019, and member states had two years to transpose it."],["Tally","348 for · 274 against · 36 abstentions","As announced in the chamber; after corrections of mistaken votes, the roll-call record stands at 338–284."]],
  sources:[["Parliament press release","https://www.europarl.europa.eu/news/en/press-room/20190321IPR32110/european-parliament-approves-new-copyright-rules-for-the-internet"]]},
 dga:{kick:"European Parliament vote",title:"Data Governance Act — Regulation (EU) 2022/868",
  lead:"The Data Governance Act is the quieter sibling of the Data Act: it governs re-use of public-sector data and the intermediaries who broker data sharing.",
  prose:["Regulation (EU) 2022/868 sets conditions for re-using protected public-sector data, regulates data-intermediation services, and creates a framework for data altruism &mdash; sharing data voluntarily for public-interest purposes. All six companies are affected as data holders, intermediaries or users of training data.",
  "Parliament adopted it on 6 April 2022 by 501 votes to 12, with 40 abstentions. It entered into force on 23 June 2022 and applies from 24 September 2023."],
  facts:[["Regulation","(EU) 2022/868"],["Vote","6 April 2022"],["Tally","501 for · 12 against · 40 abstentions"],["Applies","24 September 2023","Entered into force on 23 June 2022."]],
  sources:[["Procedure record — RegEx","https://regelex.com/procedures/2020-0340"]]},
 nis2:{kick:"European Parliament vote",title:"NIS2 Directive — Directive (EU) 2022/2555",
  lead:"NIS2 is the EU&rsquo;s main cybersecurity law, and it names the sectors these companies operate in: cloud, data centres, online marketplaces and search.",
  prose:["Directive (EU) 2022/2555 requires essential and important entities to manage cyber risk and report incidents, with supervision and sanctions at national level. For the six, it bites hardest on Microsoft, Amazon and Google cloud services and on the platforms&rsquo; own infrastructure.",
  "Parliament adopted it on 10 November 2022 by 577 votes to 6, with 31 abstentions. Member states had to transpose it by 18 October 2024."],
  facts:[["Directive","(EU) 2022/2555","Supervision and sanctions under NIS2 sit at national level."],["Vote","10 November 2022"],["Tally","577 for · 6 against · 31 abstentions"],["Transposition due","18 October 2024"]],
  sources:[["Parliament legislative train","https://www.europarl.europa.eu/legislative-train/theme-a-europe-fit-for-the-digital-age/file-review-of-the-nis-directive"]]},
 cra:{kick:"European Parliament vote",title:"Cyber Resilience Act — Regulation (EU) 2024/2847",
  lead:"The Cyber Resilience Act sets baseline security requirements for products with digital elements &mdash; phones, laptops, operating systems and connected devices.",
  prose:["Regulation (EU) 2024/2847 requires manufacturers to report vulnerabilities, provide security updates &mdash; including automatic updates, kept separate from feature updates &mdash; and meet essential requirements before products reach the market, with ENISA in a supporting role. It reaches Apple, Google, Microsoft and NVIDIA hardware and software, and Amazon&rsquo;s devices.",
  "Parliament adopted it on 12 March 2024 by 517 votes to 12, with 78 abstentions &mdash; the day before the AI Act vote in the same part-session. It entered into force on 10 December 2024, with the main obligations applying from 2027."],
  facts:[["Regulation","(EU) 2024/2847"],["Vote","12 March 2024","Adopted the day before the AI Act vote in the same part-session."],["Tally","517 for · 12 against · 78 abstentions"],["In force","10 December 2024","The main obligations apply from 2027."]],
  sources:[["Parliament press release","https://www.europarl.europa.eu/news/en/press-room/20240308IPR18991/cyber-resilience-act-meps-adopt-plans-to-boost-security-of-digital-products"]]},
 p2b:{kick:"European Parliament vote",title:"Platform-to-Business Regulation — Regulation (EU) 2019/1150",
  lead:"The Platform-to-Business Regulation was the EU&rsquo;s first platform law &mdash; the template the DMA later built on.",
  prose:["Regulation (EU) 2019/1150 requires online intermediation services and search engines to be transparent about their terms, their ranking parameters and their use of business users&rsquo; data, and to offer redress when they restrict or delist a business. It was written with Amazon&rsquo;s Marketplace and Google Search squarely in view.",
  "Parliament adopted it on 17 April 2019, and it applied from 12 July 2020. Parliament&rsquo;s press record of the adoption carries no for/against/abstention split, so no tally is given."],
  facts:[["Regulation","(EU) 2019/1150"],["Adopted","17 April 2019"],["Applies","12 July 2020"],["Tally","None published","Parliament’s press record of the adoption carries no for/against/abstention split, so no tally is given."]],
  sources:[["Text on EUR-Lex","https://eur-lex.europa.eu/eli/reg/2019/1150"]]},
 omnibus:{kick:"European Parliament vote",title:"Omnibus Directive — Directive (EU) 2019/2161",
  lead:"The Omnibus Directive modernised EU consumer law for online marketplaces &mdash; transparency about ranking and reviews, and fines with real teeth.",
  prose:["Directive (EU) 2019/2161 amended the unfair-terms, price-indication, unfair-commercial-practices and consumer-rights directives. Traders and platforms &mdash; Amazon, Google, Apple and Meta among them &mdash; must say when search results are paid placements, how rankings are ordered and whether reviews are genuine, and member states gained stronger sanctioning powers.",
  "Parliament adopted its position on 17 April 2019, the same day as the P2B Regulation. The Directive entered into force on 7 January 2020 and national rules applied from 28 May 2022. As with P2B, no counted tally accompanies the adoption in the sources for this page, so none is given."],
  facts:[["Directive","(EU) 2019/2161"],["Adopted","17 April 2019","Adopted the same day as the Platform-to-Business Regulation."],["National rules apply","28 May 2022","The Directive entered into force on 7 January 2020."],["Tally","None published","No counted tally accompanies the adoption in the sources for this page, so none is given."]],
  sources:[["Text on EUR-Lex","https://eur-lex.europa.eu/eli/dir/2019/2161/oj/eng?ref=therecursive.com"]]},
 eprivacy:{kick:"The vote that never happened",title:"ePrivacy Regulation — proposed, never adopted",
  lead:"There is no ePrivacy Regulation &mdash; and that absence explains several cases on this tracker.",
  prose:["The Commission proposed a regulation to replace the 2002 ePrivacy Directive on 10 January 2017. Parliament&rsquo;s LIBE committee settled its position in October 2017 and plenary confirmed the negotiating mandate, but the Council only agreed its own mandate in February 2021 and the trilogue talks that began on 20 May 2021 stalled. There was never a final plenary adoption vote.",
  "The Commission announced the proposal&rsquo;s withdrawal in its 2025 work programme, and the withdrawal was published in the Official Journal on 6 October 2025. The 2002 Directive&rsquo;s cookie rule (Article 5(3)) therefore remains the governing law &mdash; applied through national provisions such as Article 82 in France, the basis of the CNIL cookie fines on the case cards."],
  facts:[["Proposed","10 January 2017"],["Adoption vote","None — never adopted","Parliament confirmed a negotiating mandate, but there was never a final plenary adoption vote."],["Withdrawn","2025","The withdrawal was published in the Official Journal on 6 October 2025."],["Still governing","ePrivacy Directive 2002/58/EC"]],
  sources:[["Parliament legislative train","https://www.europarl.europa.eu/legislative-train/theme-connected-digital-single-market/file-jd-e-privacy-reform"]]},
 de19a:{kick:"National law · Germany",title:"Germany — §19a GWB, the pre-DMA gatekeeper regime",
  lead:"Germany built its own gatekeeper regime two years before the DMA applied &mdash; and it still runs in parallel with it.",
  prose:["The tenth amendment to the German Competition Act (GWB), in force since January 2021, created §19a: the Bundeskartellamt first designates a company as being of &ldquo;paramount significance for competition across markets&rdquo;, then may prohibit conduct such as self-preferencing, tying and bundling to expand rapidly into new markets, or raising entry barriers by processing competition-relevant data &mdash; without first proving dominance in a single defined market, as Article 102 requires. A designation lasts five years.",
  "All five US gatekeepers have been designated: Alphabet/Google, Amazon, Apple, Meta and Microsoft, with the Amazon and Apple designations confirmed by the Federal Court of Justice. Live §19a work includes Apple&rsquo;s App Tracking Transparency framework, Google&rsquo;s data processing, News Showcase, Maps and Automotive Services, and Meta&rsquo;s Quest headsets. The tool&rsquo;s logic has a longer pedigree: the Bundeskartellamt&rsquo;s 2019 Facebook decision combined competition law with a GDPR assessment, and the Court of Justice confirmed in C-252/21 (4 July 2023) that a competition authority may assess GDPR compliance where necessary to an abuse case, in cooperation with the data-protection authority."],
  facts:[["Law","GWB §19a (10th amendment)"],["In force","January 2021"],["Designated","Alphabet/Google, Amazon, Apple, Meta, Microsoft","The Amazon and Apple designations were confirmed by the Federal Court of Justice."]],
  sources:[["Bundeskartellamt — proceedings against large digital companies","https://www.bundeskartellamt.de/EN/Digital_economy/proceedings_against_large_digital_companies/proceedings_against_large_digital_companies.html"],["CJEU C-252/21 — Meta v Bundeskartellamt","https://www.ipcuria.eu/case?reference=C-252/21"]]},
 fr:{kick:"National law · France",title:"France — Loi Informatique et Libertés &amp; the SREN law",
  lead:"France complements the GDPR in two ways that have produced real fines: its own cookie article, and a national digital law that layers French rules onto the EU&rsquo;s.",
  prose:["Cookie enforcement in France runs under Article 82 of the Loi Informatique et Libertés (Law 78-17 of 1978, as amended to implement the GDPR), which transposes the ePrivacy cookie rule &mdash; not under the GDPR itself. That is why the CNIL could fine Google &euro;150m and Facebook/Meta &euro;60m on 31 December 2021 for making it harder to refuse cookies than to accept them, even though both companies&rsquo; GDPR lead supervisor is Ireland. Earlier cookie fines hit Google (&euro;100m) and Amazon (&euro;35m) in December 2020.",
  "The SREN law (Law 2024-449 of 21 May 2024) adapts French law to the DSA, the Data Act and the DMA, in places going beyond them &mdash; it pre-enacted the Data Act&rsquo;s cloud-switching provisions before they applied at EU level. Separately, the Autorité de la concurrence applies French and EU abuse-of-dominance law in parallel with the Commission: it fined Google &euro;500m in July 2021 and &euro;250m in March 2024 over press publishers&rsquo; neighbouring rights, and &euro;220m in June 2021 for adtech self-preferencing."],
  facts:[["Cookie basis","Art. 82, Loi 78-17","Article 82 transposes the ePrivacy cookie rule; the fines under it are not GDPR fines."],["CNIL fines","Google €150m · Meta €60m","Fines of 31 December 2021, for making it harder to refuse cookies than to accept them."],["SREN","Law 2024-449","Law 2024-449 of 21 May 2024, adapting French law to the DSA, the Data Act and the DMA."]],
  sources:[["CNIL cookie fines — Hunton Andrews Kurth","https://www.hunton.com/privacy-and-cybersecurity-law-blog/cnil-fines-big-tech-companies-210-million-euros-for-cookie-violations"],["SREN law — Orrick","https://www.Orrick.com/en/Insights/2024/06/The-SREN-Law-5-Things-to-Know-About-New-French-Legislation-to-Supplement-the-EU-Data-Act"],["Autorité — Google €250m (2024)","https://www.autoritedelaconcurrence.fr/en/print/pdf/node/10180"]]},
 ie:{kick:"National law · Ireland",title:"Ireland — Data Protection Act 2018",
  lead:"Ireland&rsquo;s divergence is jurisdictional, not substantive: its 2018 Act made the Irish DPC the gateway for most GDPR cases against the six.",
  prose:["The Data Protection Act 2018 (ss. 10&ndash;11) established the Data Protection Commission and filled in the GDPR&rsquo;s national derogations, keeping the default child-consent age of 16 (s. 31). Under the GDPR&rsquo;s one-stop-shop (Article 56), cross-border cases against companies with their EU main establishment in Ireland are led by the DPC &mdash; which covers Meta, Google, Apple and Microsoft, including LinkedIn. That is why so many of the largest GDPR proceedings on this tracker are Irish, and why the DPC&rsquo;s pace is itself a subject of debate.",
  "The largest example is the DPC&rsquo;s &euro;1.2bn fine against Meta in May 2023 over EU&ndash;US data transfers &mdash; at the time the largest GDPR fine ever imposed."],
  facts:[["Act","Data Protection Act 2018"],["Child consent","16 (s. 31)"],["Role","Lead supervisor, GDPR Art. 56","Under the one-stop-shop, the DPC leads cross-border cases against Meta, Google, Apple and Microsoft, including LinkedIn."]],
  sources:[["Ireland DPC — regulator profile","https://klarproof.com/regulators/ireland/dpc/"]]},
 nl:{kick:"National law · Netherlands",title:"Netherlands — Competition Act &amp; the ACM",
  lead:"The Netherlands has no DMA-equivalent statute of its own; its divergence is enforcement &mdash; using national competition law early, against Apple.",
  prose:["Under Article 24 of the Dutch Competition Act, the national equivalent of Article 102, the ACM ordered Apple to let dating-app providers use alternative payment methods in the App Store. The Rotterdam, Netherlands, District Court ruled in 2025 that the ACM had rightly ordered the change; the ACM is to decide on compliance &mdash; and on periodic penalty payments &mdash; by April 2026, taking DMA compliance into account, while Apple&rsquo;s appeal continues to the highest administrative court.",
  "On data protection, the Dutch GDPR Implementation Act (UAVG) keeps the child-consent age at the GDPR default of 16. The ACM now works alongside the Commission &mdash; including on whether Microsoft&rsquo;s and Amazon&rsquo;s cloud services should face DMA obligations."],
  facts:[["Law","Mededingingswet Art. 24"],["Case","ACM v Apple — dating apps","The Rotterdam District Court upheld the ACM’s order in 2025; the ACM is to decide on compliance by April 2026."],["Child consent","16 (UAVG)"]],
  sources:[["ACM — Focus on the digital economy 2026","https://www.acm.nl/system/files/documents/focus-on-the-digital-economy-2026.pdf"]]},
 it:{kick:"National law · Italy",title:"Italy — Law 287/1990 &amp; the AGCM",
  lead:"Italy complements EU law mainly through enforcement: its competition authority applies abuse-of-dominance law to the six aggressively, and in parallel with the Commission.",
  prose:["Under Law 287/1990, the AGCM fined Amazon &euro;1.128bn in December 2021 for tying Prime visibility and the Buy Box advantage to its Fulfilment by Amazon logistics service &mdash; a fine later reduced to &euro;752.4m on appeal. It fined Google &euro;102m over Android Auto&rsquo;s exclusion of Enel X&rsquo;s app, and Apple and Amazon a combined &euro;200m+ in November 2021 over a deal restricting Apple and Beats resellers.",
  "On the data side, Italy&rsquo;s Privacy Code sets the child-consent age at 14 (Art. 2-quinquies) &mdash; and, as the case cards show, its ePrivacy article (Art. 122) is what allowed the Garante to fine Meta &euro;805m in November 2026 despite Meta&rsquo;s Irish establishment."],
  facts:[["Law","Law 287/1990 (AGCM)"],["Headline case","Amazon €1.128bn","AGCM decision of December 2021, for tying Prime visibility and the Buy Box advantage to Fulfilment by Amazon; the fine was later reduced to €752.4m on appeal."],["Child consent","14 (Privacy Code)","Article 2-quinquies of the Privacy Code."]],
  sources:[["Reuters — European regulators crack down on Big Tech","https://www.reuters.com/technology/european-regulators-crack-down-big-tech-2026-02-06/"]]},
 es:{kick:"National law · Spain",title:"Spain — LOPDGDD",
  lead:"Spain&rsquo;s GDPR law goes beyond the regulation itself: it adds a charter of digital rights and wider duties to appoint data-protection officers.",
  prose:["The LOPDGDD (Organic Law 3/2018, in force 7 December 2018) implements the GDPR and adds digital-rights provisions (Arts. 87&ndash;91), including a right to digital disconnection at work (Art. 88). It makes data-protection officers mandatory in sixteen listed sectors (Art. 34) &mdash; broader than the GDPR &mdash; while public bodies receive warnings rather than fines (Art. 77).",
  "Spain sets the child-consent age at 14 (Art. 7). A 2025 bill to raise it to 16 lapsed and is not law. The AEPD is among Europe&rsquo;s most active data-protection authorities by complaint volume."],
  facts:[["Law","Organic Law 3/2018"],["In force","7 December 2018"],["Child consent","14 (Art. 7)","A 2025 bill to raise the age to 16 lapsed and is not law."]],
  sources:[["Spain data privacy laws — Recording Law","https://www.recordinglaw.com/world-laws/world-data-privacy-laws/spain-data-privacy-laws/"]]},
 be:{kick:"National law · Belgium",title:"Belgium — Act of 30 July 2018",
  lead:"Belgium took the GDPR&rsquo;s child-consent age to its floor &mdash; and added a collective-redress route the GDPR itself does not provide.",
  prose:["The Act of 30 July 2018, Belgium&rsquo;s GDPR implementation law, sets the age at which a child can consent to an information-society service at 13 (Art. 7) &mdash; the lowest the GDPR permits. It also extends the duty to appoint a data-protection officer beyond the GDPR&rsquo;s own cases, limits data-subject rights against certain public authorities, and introduces collective redress for GDPR infringements.",
  "No headline case against one of the six under this Act was verified for this page; Belgium&rsquo;s appearance on the case cards is the APD/GBA&rsquo;s Teams transfers decision against two Belgian public agencies, not against Microsoft itself."],
  facts:[["Act","Act of 30 July 2018"],["Child consent","13 (Art. 7)","The GDPR floor — the lowest age Article 8 permits."],["Also","Collective redress for GDPR infringements"]],
  sources:[["Belgium GDPR implementation — IAPP","https://iapp.org/news/a/belgium-finalizes-gdpr-implementation-a-practitioners-view"]]},
 at:{kick:"National law · Austria",title:"Austria — Datenschutzgesetz (DSG)",
  lead:"Austria&rsquo;s Datenschutzgesetz keeps a lower child-consent age and some of the EU&rsquo;s strictest rules on cameras and image recording.",
  prose:["The DSG, as amended with effect from 25 May 2018, sets the child-consent age at 14 (&sect;4(4)) and regulates image recording and video surveillance in detail (&sect;&sect;12&ndash;13). Public authorities cannot be fined under it (&sect;30(5)). Cookies are governed by &sect;165 of the Telecommunications Act 2021, which requires prior consent.",
  "Austria&rsquo;s role on the case cards is as a complainant route: noyb&rsquo;s long-pending data-subject-rights complaints against Apple and LinkedIn were filed with the Austrian DSB and referred on to Ireland as lead authority."],
  facts:[["Law","Datenschutzgesetz (DSG)"],["Child consent","14 (§4(4))"],["Cookies","§165 TKG 2021","Section 165 of the Telecommunications Act 2021 requires prior consent for cookies."]],
  sources:[["Data Protected — Austria, Linklaters","https://www.linklaters.com/en/insights/data-protected/data-protected---austria"]]},
 childage:{kick:"GDPR Article 8 · across the EU-27",title:"Children&rsquo;s consent ages — the GDPR patchwork",
  lead:"GDPR Article 8 sets the age at which a child can consent to an online service at 16 &mdash; but lets each member state lower it, to no less than 13. The result is a patchwork the six must engineer around.",
  prose:["Of the countries checked for this page: 16 in Germany, Ireland and the Netherlands, where the GDPR default was kept; 15 in France (Art. 45, Loi Informatique et Libertés); 14 in Austria (DSG &sect;4(4)), Spain (LOPDGDD Art. 7) and Italy (Privacy Code Art. 2-quinquies); and 13 in Belgium (Act of 30 July 2018, Art. 7) &mdash; the GDPR floor.",
  "The ages are compiled from two secondary trackers that agree with each other; check the national statute before relying on a single country. One limit no member state has crossed: none has raised the GDPR&rsquo;s own fine ceiling (Art. 83 &mdash; &euro;20m or 4% of worldwide turnover)."],
  facts:[["GDPR default","16"],["Floor","13","The country ages are compiled from two secondary trackers that agree with each other; check the national statute before relying on a single country."],["16","Germany · Ireland · Netherlands"],["15","France"],["14","Austria · Spain · Italy"],["13","Belgium"]],
  sources:[["GDPR Art. 8 age guide — Sota","https://www.sota.io/blog/gdpr-art-8-childrens-consent-age-verification-parental-authorization-digital-services-developer-guide-2026"],["Child digital age by country — PrivacyTerms","https://privacyterms.io/gdpr-child-digital-age-eu-country"]]}
};
/* ==========================================================================
   LAW CARD METADATA — the card each law shows on the Laws & votes page.
   --------------------------------------------------------------------------
   These fields used to exist ONLY as handwritten HTML law cards in
   index.html — the teaser sentence, the card title, the vote line, the
   section a law sits in and (for the six case bases) its Cases filter
   had no counterpart in any JS table, while the modal prose lived in
   LAW_DETAILS. They are now columns on the law's own record: this table
   is merged into LAW_DETAILS below (Object.assign per key), and
   renderLaws() at the end of this file builds the three laws grids in
   the markup from LAW_DETAILS alone. Edit a card by editing its row.
   ========================================================================== */
const LAW_CARD_META={
 dma:{cardTitle:"Digital Markets Act — DMA",teaser:"The EU&rsquo;s rulebook for gatekeeper platforms: duties fixed in advance, enforced directly by the Commission.",voteLine:"Vote 5 Jul 2022 — 588 for · 11 against",section:"platform",vote:{date:"5 Jul 2022",for:588,against:11,abstain:31},ord:1,readLabel:"Read the law &amp; vote &rarr;",ariaLabel:"Read more about the Digital Markets Act and its Parliament vote",basis:"DMA",basisLabel:"Show DMA cards"},
 dsa:{cardTitle:"Digital Services Act — DSA",teaser:"Rules for very large platforms and search engines: illegal content, advertising, recommender systems and risks to users.",voteLine:"Vote 5 Jul 2022 — 539 for · 54 against",section:"platform",vote:{date:"5 Jul 2022",for:539,against:54,abstain:30},ord:2,readLabel:"Read the law &amp; vote &rarr;",ariaLabel:"Read more about the Digital Services Act and its Parliament vote",basis:"DSA",basisLabel:"Show DSA cards"},
 gdpr:{cardTitle:"GDPR",teaser:"The general data-protection law: lawful basis, transparency, data-subject rights, security and transfers out of the EU.",voteLine:"Adopted 14 Apr 2016 — Council position approved at second reading; no counted split",section:"general",ord:1,readLabel:"Read the law &amp; vote &rarr;",ariaLabel:"Read more about the GDPR and the 2016 adoption",basis:"GDPR",basisLabel:"Show GDPR cards"},
 eprivacydir:{cardTitle:"ePrivacy Directive",teaser:"The cookie and device-access rules, applied through national law in France, Italy and elsewhere &mdash; the basis of the CNIL and Garante cookie fines.",voteLine:"Directive 2002/58/EC — applied through national law",section:"general",ord:2,readLabel:"Read the law &rarr;",ariaLabel:"Read more about the ePrivacy Directive and the cookie cases",basis:"ePrivacy",basisLabel:"Show ePrivacy cards"},
 antitrust:{cardTitle:"Antitrust — Art. 102 TFEU",teaser:"A dominant company may not abuse its position. Enforced by the Commission and national competition authorities.",voteLine:"Treaty article — no Parliament adoption vote",section:"general",ord:3,readLabel:"Read the law &rarr;",ariaLabel:"Read more about Article 102 TFEU",basis:"Antitrust",basisLabel:"Show antitrust cards"},
 merger:{cardTitle:"Merger control",teaser:"Commission review of takeovers, including smaller deals a member state refers up &mdash; the route in NVIDIA&rsquo;s Run:ai case.",voteLine:"Council Regulation 139/2004 — no Parliament adoption vote",section:"general",ord:5,readLabel:"Read the law &rarr;",ariaLabel:"Read more about EU merger control",basis:"Merger",basisLabel:"Show merger cards"},
 other:{cardTitle:"Other / national law",teaser:"Items that rest on national criminal, civil or competition law rather than an EU regulation &mdash; each card names its basis.",voteLine:"No single Parliament vote — see the national laws below",section:"general",ord:4,readLabel:"Read more &rarr;",ariaLabel:"Read more about cases resting on national or other law",basis:"Other",basisLabel:"Show other cards"},
 usbc:{cardTitle:"USB-C common charger",teaser:"The vote that made USB-C the standard charging port &mdash; and ended Apple&rsquo;s Lightning connector in the EU.",voteLine:"Vote 4 Oct 2022 — 602 for · 13 against",section:"platform",vote:{date:"4 Oct 2022",for:602,against:13,abstain:8},ord:5,readLabel:"Read the law &amp; vote &rarr;",ariaLabel:"Read more about the USB-C common charger vote"},
 aiact:{cardTitle:"AI Act",teaser:"The first comprehensive AI law: banned uses, duties for high-risk systems and for the most powerful general-purpose models.",voteLine:"Vote 13 Mar 2024 — 523 for · 46 against",section:"platform",vote:{date:"13 Mar 2024",for:523,against:46,abstain:49},ord:3,readLabel:"Read the law &amp; vote &rarr;",ariaLabel:"Read more about the AI Act vote"},
 dataact:{cardTitle:"Data Act",teaser:"Who can access data from connected products, and how customers switch between cloud providers.",voteLine:"Vote 9 Nov 2023 — 481 for · 31 against",section:"platform",vote:{date:"9 Nov 2023",for:481,against:31,abstain:71},ord:4,readLabel:"Read the law &amp; vote &rarr;",ariaLabel:"Read more about the Data Act vote"},
 copyright:{cardTitle:"Copyright Directive",teaser:"Publishers&rsquo; neighbouring right and platform liability for uploads &mdash; behind Google&rsquo;s press disputes.",voteLine:"Vote 26 Mar 2019 — 348 for · 274 against",section:"general",vote:{date:"26 Mar 2019",for:348,against:274,abstain:36},ord:8,readLabel:"Read the law &amp; vote &rarr;",ariaLabel:"Read more about the Copyright Directive vote"},
 dga:{cardTitle:"Data Governance Act",teaser:"Re-use of public-sector data, regulated data intermediaries and data altruism.",voteLine:"Vote 6 Apr 2022 — 501 for · 12 against",section:"general",vote:{date:"6 Apr 2022",for:501,against:12,abstain:40},ord:6,readLabel:"Read the law &amp; vote &rarr;",ariaLabel:"Read more about the Data Governance Act vote"},
 nis2:{cardTitle:"NIS2 Directive",teaser:"Cybersecurity duties for essential and important entities, including cloud, data-centre and platform providers.",voteLine:"Vote 10 Nov 2022 — 577 for · 6 against",section:"general",vote:{date:"10 Nov 2022",for:577,against:6,abstain:31},ord:7,readLabel:"Read the law &amp; vote &rarr;",ariaLabel:"Read more about the NIS2 Directive vote"},
 cra:{cardTitle:"Cyber Resilience Act",teaser:"Security requirements for products with digital elements: vulnerability reporting and guaranteed updates.",voteLine:"Vote 12 Mar 2024 — 517 for · 12 against",section:"platform",vote:{date:"12 Mar 2024",for:517,against:12,abstain:78},ord:6,readLabel:"Read the law &amp; vote &rarr;",ariaLabel:"Read more about the Cyber Resilience Act vote"},
 p2b:{cardTitle:"Platform-to-Business Regulation",teaser:"The first EU platform rules: fair terms, ranking transparency and redress for business users of marketplaces and search.",voteLine:"Adopted 17 Apr 2019 — no tally in Parliament&rsquo;s press record",section:"platform",ord:7,readLabel:"Read the law &rarr;",ariaLabel:"Read more about the Platform-to-Business Regulation"},
 omnibus:{cardTitle:"Omnibus Directive",teaser:"Stronger consumer law for the platform era: marketplace and ranking transparency, tougher sanctions.",voteLine:"Adopted 17 Apr 2019 — no tally in Parliament&rsquo;s press record",section:"platform",ord:8,readLabel:"Read the law &rarr;",ariaLabel:"Read more about the Omnibus Directive"},
 eprivacy:{cardTitle:"ePrivacy Regulation",teaser:"The planned replacement for the 2002 cookie directive &mdash; proposed in 2017, never adopted, withdrawn in 2025.",voteLine:"No adoption vote — proposal withdrawn 2025",section:"general",ord:9,statusTag:"Withdrawn",readLabel:"Read what happened &rarr;",ariaLabel:"Read more about the ePrivacy Regulation that was never adopted — withdrawn, not in effect"},
 de19a:{cardTitle:"Germany — §19a GWB",teaser:"Germany&rsquo;s pre-DMA tool against companies of &ldquo;paramount significance&rdquo; &mdash; all five US gatekeepers are designated under it.",voteLine:"In force Jan 2021 · Bundeskartellamt",section:"national",flag:"de",ord:1,readLabel:"Read the law &amp; cases &rarr;",ariaLabel:"Read more about Germany's section 19a GWB"},
 fr:{cardTitle:"France — Loi 78-17 &amp; SREN",teaser:"Cookie enforcement under national Article 82 &mdash; the route for the CNIL&rsquo;s Google and Meta fines &mdash; plus the SREN law layering French rules onto the DSA and Data Act.",voteLine:"Art. 82 cookie fines 2021 · SREN Law 2024-449",section:"national",flag:"fr",ord:2,readLabel:"Read the laws &amp; cases &rarr;",ariaLabel:"Read more about French data and digital law"},
 ie:{cardTitle:"Ireland — Data Protection Act 2018",teaser:"Not a divergent rulebook but a jurisdictional one: Ireland&rsquo;s DPC leads most GDPR cases against the six.",voteLine:"Lead supervisor under the GDPR one-stop-shop",section:"national",flag:"ie",ord:3,readLabel:"Read the law &rarr;",ariaLabel:"Read more about Ireland's Data Protection Act 2018"},
 nl:{cardTitle:"Netherlands — Competition Act &amp; ACM",teaser:"The ACM used national abuse-of-dominance law against Apple&rsquo;s App Store before DMA duties applied.",voteLine:"ACM v Apple — dating apps",section:"national",flag:"nl",ord:4,readLabel:"Read the law &amp; case &rarr;",ariaLabel:"Read more about Dutch competition law and the ACM"},
 it:{cardTitle:"Italy — Law 287/1990 &amp; AGCM",teaser:"Aggressive national application of abuse-of-dominance law, including the &euro;1.128bn Amazon logistics decision.",voteLine:"AGCM — Amazon, Google and Apple decisions",section:"national",flag:"it",ord:5,readLabel:"Read the law &amp; cases &rarr;",ariaLabel:"Read more about Italian competition law and the AGCM"},
 es:{cardTitle:"Spain — LOPDGDD",teaser:"GDPR implementation plus a digital-rights charter and wider data-protection-officer duties than the GDPR itself requires.",voteLine:"Organic Law 3/2018",section:"national",flag:"es",ord:6,readLabel:"Read the law &rarr;",ariaLabel:"Read more about Spain's LOPDGDD"},
 be:{cardTitle:"Belgium — Act of 30 July 2018",teaser:"The EU&rsquo;s lowest child-consent age, 13, and collective redress for GDPR infringements.",voteLine:"Child consent age 13",section:"national",flag:"be",ord:7,readLabel:"Read the law &rarr;",ariaLabel:"Read more about Belgium's 2018 data protection act"},
 at:{cardTitle:"Austria — Datenschutzgesetz",teaser:"Child consent at 14, strict video-surveillance rules, and no GDPR fines against public authorities.",voteLine:"Child consent age 14",section:"national",flag:"at",ord:8,readLabel:"Read the law &rarr;",ariaLabel:"Read more about Austria's Datenschutzgesetz"},
 childage:{cardTitle:"Children&rsquo;s consent ages — GDPR Art. 8",teaser:"The GDPR sets 16; member states may go as low as 13. The six face a different age in almost every large market.",voteLine:"16 DE/IE/NL · 15 FR · 14 AT/ES/IT · 13 BE",section:"national",ord:9,readLabel:"Read the full picture &rarr;",ariaLabel:"Read more about children's consent ages under GDPR Article 8"},
};
Object.keys(LAW_CARD_META).forEach(function(k){ if(LAW_DETAILS[k]) Object.assign(LAW_DETAILS[k],LAW_CARD_META[k]); });
function openLawModal(key,opts){
  opts=opts||{};
  const d=LAW_DETAILS[key]; if(!d) return;
  var _modalEl=document.querySelector('.modal'); if(_modalEl) _modalEl.style.removeProperty('--modal-logo');
  setModalFlag(d.flag||null);
  /* National laws carry their member state's flag as the modal's header
     icon (the same flag SVG as the card / modal backgrounds); every
     other law keeps the generic EU-stars badge. */
  const badge=(d.flag&&NATIONAL_FLAGS[d.flag])?'<span class="co-badge flag-badge">'+NATIONAL_FLAGS[d.flag]+'</span>':'<span class="co-badge organ-badge">'+(ORGAN_BADGES[key]||ORGAN_BADGE_SVG)+'</span>';
  const fr=renderFactsWithRefs(d.facts);
  document.getElementById('modalBody').innerHTML=
    '<div class="company" style="display:flex;align-items:center;gap:10px">'+badge+'<span>'+fmtDatesHTML(d.kick)+'</span></div>'+
    (d.statusTag?'<div style="margin-top:8px"><span class="law-status-tag">'+d.statusTag+'</span></div>':'')+
    '<h3 id="modalTitle">'+fmtDatesHTML(d.title)+'</h3>'+
    '<p class="modal-lead">'+enrichHTML(d.lead)+'</p>'+
    d.prose.map(p=>'<p class="modal-prose">'+enrichHTML(p)+'</p>').join('')+
    fr.html+
    modalRefsHTML(fr.notes,d.sources,null);
  modalOpenState={type:'law',key:key};
  showModalDOM();
  if(!opts.fromPop) _pushState({view:currentView,modal:{type:'law',key:key}});
}
document.addEventListener('click',function(e){
  const lc=e.target.closest('[data-law]');
  if(lc && !e.target.closest('a,button')) openLawModal(lc.dataset.law);
});
document.addEventListener('keydown',function(e){
  if((e.key==='Enter'||e.key===' ') && document.activeElement && document.activeElement.dataset && document.activeElement.dataset.law){
    e.preventDefault(); openLawModal(document.activeElement.dataset.law);
  }
});
/* --- Company profiles: the same variables for every company (market
   valuation, EU base, employees as EU share of global, EU investment,
   EU data centres), plus taxation and anchoring prose.
   Figures checked 8 December 2026 against the sources listed in each modal. */
const COMPANY_DETAILS={
 google:{kick:"Company profile · Alphabet",title:"Google — in the EU since 2003, with the largest EU fines of the six",
  lead:"Google runs its European business from Dublin, Ireland: Google Ireland Ltd, at Barrow Street in Grand Canal Dock, is the EMEA headquarters, the data controller for EEA and Swiss users, and the entity taxed by Irish Revenue. It has been there since 2003.",
  prose:["<strong>Taxation.</strong> There is no EU state-aid decision against Google. The structure that drew scrutiny was the &ldquo;Double Irish / Dutch sandwich&rdquo;, which routed royalties through the Netherlands to a Bermuda-managed Irish company; the loopholes behind it were closed from 2020. In France, Google settled a four-year fiscal-fraud investigation in September 2019 for &euro;945m &mdash; a &euro;500m fine plus &euro;465m in additional tax &mdash; after the Paris, France, Court of Appeal had ruled that Google Ireland had no taxable permanent establishment in France. Google Ireland Ltd&rsquo;s FY2024 filings show turnover of &euro;86.6bn and pre-tax profit of &euro;4.536bn.",
  "<strong>People.</strong> Google reports more than 15,800 employees in EU offices in 2025, plus some 20,400 temporary workers, vendors and contractors. Ireland alone accounts for more than 6,000 employees. Globally, Alphabet employed 190,820 people at 31 December 2025. Its largest EU engineering hub outside Ireland is Zurich &mdash; in Switzerland, not the EU.",
  "<strong>Investment.</strong> A Copenhagen Economics study commissioned by Google puts investment in European data centres and related infrastructure at &euro;6.9bn between 2007 and 2018, rising to about &euro;11.9bn by 2021. Google operated 8 EU data centres and 26 offices in 17 member states in 2025.",
  "<strong>Anchoring.</strong> The Copenhagen Economics study commissioned by Google models direct, indirect and induced effects from Eurostat and WIOD tables; for Ireland, Google&rsquo;s own impact report gives 18,600 jobs supported against 9,400 direct staff and contractors. Google puts its contribution to EU GDP in 2025 at more than &euro;200bn, most of it the value of its products to users and advertisers. No local value-added share is published."],
  facts:[["Market valuation","≈ $3.49tn — Alphabet","Valuation at the 4 December 2026 close."],["EU base","Dublin, Ireland — Google Ireland Ltd"],["Employees",">15,800 of 190,820 globally — ≈8% · ≈1 in 12","EU and global headcounts for 2025; the global figure is Alphabet at 31 December 2025."],["EU investment","€6.9bn — data centres","Copenhagen Economics study commissioned by Google: €6.9bn for 2007–2018, rising to about €11.9bn by 2021."],["EU data centres","8","Count for 2025."]],
  sources:[["Copenhagen Economics — Google data centres in Europe","https://copenhageneconomics.com/publication/googles-hyperscale-data-centres-and-infrastructure-ecosystem-in-europe/"],["Google — European economic impact report","https://blog.google/company-news/inside-google/around-the-globe/google-europe/european-economic-impact-report/"],["Google Ireland economic impact report (PDF)","https://services.google.com/fh/files/blogs/google_ireland_economic_impact_25_final.pdf"],["France settlement, September 2019","https://www.engadget.com/2019-09-13-google-1-billion-fine-france.html"],["Market valuations at the 4 Dec 2026 close","https://fourweekmba.com/ai-stocks-market-cap-tracker/"]]},
 apple:{kick:"Company profile",title:"Apple — in Europe since 1980, and the €13bn tax case",
  lead:"Apple&rsquo;s European headquarters is in Cork, Ireland, where it has operated since 1980: the Hollyhill campus is the EMEA headquarters, home to Apple Operations International, the subsidiary that files Apple&rsquo;s EU country-by-country tax report. Its tax authority is Irish Revenue.",
  prose:["<strong>Taxation.</strong> Apple is the company behind the largest EU tax case of the period. On 30 August 2016 the Commission decided that Irish tax rulings of 1991 and 2007 gave Apple unlawful state aid, and ordered recovery of &euro;13bn plus interest for 2004&ndash;2014 &mdash; it had found an effective tax rate as low as 0.005% in 2011. The General Court annulled the decision on 15 July 2020; the Court of Justice reinstated it on 10 September 2024 (Case C-465/20 P), finally, and the money held in escrow was released to Ireland. In Apple&rsquo;s first public country-by-country report (FY2025, under Directive (EU) 2021/2101), Ireland accounts for $213.6bn of revenue and $34.6bn of pre-tax profit; the $17.08bn of cash tax paid there was, the report says, primarily due to that escrow release, with $4.78bn of tax accrued in Ireland.",
  "<strong>People.</strong> Apple does not publish an EU total. Summing the country headcounts in its FY2025 country-by-country report gives about 17,559 employees across the EU-27 &mdash; Ireland 5,575, Germany 4,089, France 2,611, Spain 1,803 and Italy 1,670, with the rest spread across thirteen more member states. Globally, Apple employed 166,000 people in FY2025.",
  "<strong>Investment.</strong> No cumulative EU investment total is published. The identifiable announcements are: &euro;1.7bn for two data centres in February 2015 &mdash; the Athenry site in Ireland was later abandoned, and the Viborg centre in Denmark now employs only about 80 people on site; &euro;1bn for the Munich European Silicon Design Centre in Munich, Germany, in March 2021, with a further &euro;1bn announced in March 2023; and about &euro;220m invested in the Hollyhill campus since 2012.",
  "<strong>Anchoring.</strong> Apple publishes no EU multiplier study. It puts European &ldquo;jobs supported&rdquo; at 1.76 million, including 1.57 million App Store ecosystem jobs. Its country-by-country report gives about $6.2m of pre-tax profit per employee booked in Ireland, against about $51,000 per employee in Germany."],
  facts:[["Market valuation","≈ $5.03tn — the largest of the six","Valuation at the 4 December 2026 close."],["EU base","Cork, Ireland — Apple Operations International"],["Employees","≈17,559 of 166,000 globally — ≈10.6% · ≈1 in 9","FY2025. The EU total is summed from the country headcounts in Apple’s first public country-by-country report; the global figure is Apple’s FY2025 total."],["EU investment","No cumulative total published"],["EU data centres","1 — Viborg, Denmark","A second planned centre at Athenry, Ireland, was abandoned."]],
  sources:[["Apple — job creation in Ireland","https://www.apple.com/ie/job-creation/"],["Apple FY2025 country-by-country report — summary","https://ppc.land/ireland-gains-17-1bn-dollars-in-apple-tax-after-state-aid-escrow-release/"],["The €13bn state-aid case","https://en.wikipedia.org/wiki/EU_illegal_State_aid_case_against_Apple_in_Ireland"],["Apple — Munich silicon design centre, 2023","https://www.apple.com/uk/newsroom/2023/03/apple-accelerates-investment-in-germany-to-expand-silicon-design-center/"],["Market valuations at the 4 Dec 2026 close","https://fourweekmba.com/ai-stocks-market-cap-tracker/"]]},
 meta:{kick:"Company profile",title:"Meta — in the EU since 2008, with a shrinking headcount",
  lead:"Meta&rsquo;s international headquarters has been in Dublin, Ireland, since 2008&ndash;09: Meta Platforms Ireland Ltd, in Ballsbridge, Dublin, Ireland, is the primary operating entity for the EU and EEA and is taxed by Irish Revenue.",
  prose:["<strong>Taxation.</strong> There is no EU state-aid case against Meta. Its Irish company&rsquo;s 2024 accounts show revenue of &euro;85.29bn, pre-tax profit of &euro;2.9bn and corporation tax of &euro;366m &mdash; an effective rate of about 12.6%. Meta&rsquo;s 10-K filings put the income tax it paid in Ireland in 2025 at $567m.",
  "<strong>People.</strong> Meta does not publish an EU-wide headcount. In Ireland, Meta Platforms Ireland Ltd employed an average of 1,738 people in 2024, down from 2,171 in 2023; across all its Irish sites, reporting puts the figure at about 1,500 after some 350 further cuts announced in May 2026 &mdash; roughly half the post-Covid peak of about 3,000. Its three EU data centres (Clonee in Ireland, Odense in Denmark and Lule&aring; in Sweden) employ more than 900 operational staff between them. Globally, Meta employed 74,067 people at 31 December 2024.",
  "<strong>Investment.</strong> No cumulative EU total with a stated period is published. Meta&rsquo;s own data-centre sheet puts its European data-centre investment at more than &euro;2.5bn, undated; per-site figures reported for Lule&aring;, Sweden, Clonee, Ireland, and Odense, Denmark, sum to roughly &euro;3.5bn, in different currencies and years.",
  "<strong>Anchoring.</strong> Meta publishes no EU multiplier study. Meta puts cumulative economic impact across Denmark, Ireland and Sweden between 2011 and 2018 at more than &euro;5bn. Its Irish headcount is about 1,500 against &euro;85bn of Irish-booked revenue, and it operates three EU data centres."],
  facts:[["Market valuation","≈ $1.60tn — the smallest of the six","Valuation at the 4 December 2026 close."],["EU base","Dublin, Ireland — Meta Platforms Ireland Ltd"],["Employees","EU total not published — Ireland 1,738 of 74,067 globally · ≈2.3% in Ireland alone","Headcounts for 2024: the Irish figure is Meta Platforms Ireland Ltd’s average for that year; the global figure is Meta at 31 December 2024."],["EU investment","€2.5bn+ — data centres","Meta’s own data-centre figure, published without a date."],["EU data centres","3 — Clonee, Ireland · Odense, Denmark · Luleå, Sweden"]],
  sources:[["Meta — Europe data centres fact sheet","https://datacenters.atmeta.com/asset/europe-info-sheet/"],["Meta Ireland 2024 accounts — Irish Times","https://irishtimes-irishtimes-prod.cdn.arcpublishing.com/business/2025/11/26/profits-at-facebook-parent-meta-ireland-surge-57-to-29bn/"],["Meta Ireland headcount — Irish Times","https://irishtimes-irishtimes-prod.cdn.arcpublishing.com/business/2026/05/21/meta-ireland-staff-shrinks-50-from-covid-peak/"],["Market valuations at the 4 Dec 2026 close","https://fourweekmba.com/ai-stocks-market-cap-tracker/"]]},
 amazon:{kick:"Company profile",title:"Amazon — in the EU since 2003, and by far the largest EU employer of the six",
  lead:"Amazon&rsquo;s European head office is Amazon EU S.&agrave; r.l. in the Kirchberg district of Luxembourg City, Luxembourg &mdash; the principal operator of its EU websites, in Luxembourg since 2003 and taxed by the Luxembourg Administration des contributions directes.",
  prose:["<strong>Taxation.</strong> Amazon&rsquo;s state-aid case ended in its favour. On 4 October 2017 the Commission decided that a 2003 Luxembourg tax ruling had unduly lowered Amazon&rsquo;s tax by about &euro;250m; the General Court annulled that decision on 12 May 2021, the Court of Justice confirmed the annulment on 14 December 2023, and the Commission closed the investigation on 28 November 2024, accepting that no selective advantage had been granted. More recent reporting of Amazon EU S.&agrave; r.l.&rsquo;s public filings puts its EU e-commerce sales at &euro;70.4bn against taxable profit of just &euro;180m.",
  "<strong>People.</strong> Amazon is the largest EU employer of the six by an order of magnitude: 150,000 employees across 21 member states in 2025, and more than 230,000 across Europe including the UK. Luxembourg itself had about 4,370 Amazon employees before cuts of some 370 announced in October 2025. Globally, Amazon employed 1,576,000 people at 31 December 2025.",
  "<strong>Investment.</strong> Amazon invested more than &euro;60bn in Europe in 2025 alone, including more than &euro;40bn in the EU &mdash; its largest annual investment to date. Amazon&rsquo;s EU submission puts cumulative European investment since 2010 at &euro;225bn. A summary of Amazon&rsquo;s 2024 impact report gives a figure above &euro;320bn for the same period.",
  "<strong>Anchoring.</strong> Keystone Strategy estimates more than 1.5 million European jobs &ldquo;supported&rdquo; for Amazon, including more than 600,000 jobs at independent marketplace sellers. Amazon has 150,000 EU employees, fulfilment networks across most large member states, AWS regions in six EU states, and more than &euro;40bn invested in the EU in 2025."],
  facts:[["Market valuation","≈ $2.75tn","Valuation at the 4 December 2026 close."],["EU base","Luxembourg City, Luxembourg — Amazon EU S.à r.l."],["Employees","150,000 of 1,576,000 globally — ≈9.5% · ≈1 in 10","Headcounts for 2025; the global figure is Amazon at 31 December 2025."],["EU investment","€225bn in Europe since 2010"],["EU data centres","AWS regions in 6 EU states"]],
  sources:[["Amazon — record €60bn invested in Europe in 2025","https://www.aboutamazon.eu/news/job-creation-and-investment/amazon-invested-a-record-60-billion-in-europe-in-2025-and-now-supports-over-1-5-million-jobs-across-the-region"],["Commission — Amazon state-aid case closed","https://ec.europa.eu/commission/presscorner/api/files/document/print/en/ip_24_6105/IP_24_6105_EN.pdf"],["Amazon — what €40bn in the EU means","https://www.aboutamazon.eu/news/job-creation-and-investment/what-40-billion-means-for-europe-and-what-happens-next"],["Market valuations at the 4 Dec 2026 close","https://fourweekmba.com/ai-stocks-market-cap-tracker/"]]},
 microsoft:{kick:"Company profile",title:"Microsoft — in the EU since 1985, with a large share of its profit booked far from most of its employees",
  lead:"Microsoft&rsquo;s EMEA headquarters is Microsoft Ireland Operations Ltd at One Microsoft Place in Leopardstown, Dublin, Ireland. Microsoft has been in Ireland since 1985 &mdash; it arrived with fewer than 100 people, in manufacturing &mdash; and is taxed by Irish Revenue. It is present in all 27 member states.",
  prose:["<strong>Taxation.</strong> There is no EU state-aid case against Microsoft. On 30 June 2026 it published its first public country-by-country report, for FY2025, under Directive (EU) 2021/2101: $6.3bn of income tax paid in the EU in that year. The detail behind the total is striking &mdash; Ireland shows revenue of $196bn, pre-tax profit of $47.08bn (about 38% of Microsoft&rsquo;s global profit) and $6.65bn of the EU&rsquo;s $7.49bn accrued tax, while Germany shows revenue of $11.7bn, profit of $661m and accrued tax of $221m. Microsoft&rsquo;s framing is that its tax structure reflects where its people work, where it invests, and where its functions, assets and risks sit.",
  "<strong>People.</strong> Microsoft does not publish an EU total. Its country-by-country report gives 6,654 employees in Ireland and 3,471 in Germany for FY2025; Microsoft&rsquo;s own Irish figure, including LinkedIn and Activision Blizzard King, is more than 6,400. Globally it employed 228,000 people at 30 June 2025.",
  "<strong>Investment.</strong> No EU cumulative total is published. Announced commitments from 2023&ndash;2025 total about &euro;14.5bn and a further $3.9bn &mdash; Germany &euro;3.2bn, France &euro;4bn, Italy &euro;4.3bn, Spain &euro;1.95bn, plus Sweden and Poland. For Ireland, Indecon puts Microsoft&rsquo;s R&amp;D spending since 2014 at &euro;1.8bn.",
  "<strong>Anchoring.</strong> Indecon&rsquo;s study of Microsoft in Ireland gives more than 20,000 jobs sustained in Ireland against more than 6,400 direct employees, with 550+ Irish suppliers behind 3,300 supplier jobs. Microsoft also cites an IDC partner figure of $8.45 (services partners) and $10.93 (software partners) generated per $1 of Microsoft revenue globally. Its country-by-country report gives about $7.07m of pre-tax profit per employee in Ireland."],
  facts:[["Market valuation","≈ $3.34tn","Valuation at the 4 December 2026 close."],["EU base","Dublin, Ireland — Microsoft Ireland Operations Ltd"],["Employees","EU total not published — Ireland 6,654 + Germany 3,471 of 228,000 globally · ≈4.4% for those two alone","FY2025, from Microsoft’s first public country-by-country report; the global figure is Microsoft at 30 June 2025. The percentage covers Ireland and Germany only, because no EU total is published."],["EU investment","≈ €14.5bn announced 2023–2025"],["EU data centres","Azure regions in 11 EU states","Counted from Microsoft’s official Azure regions list."]],
  sources:[["Microsoft — country-by-country tax footprint","https://blogs.microsoft.com/on-the-issues/2026/06/30/context-on-our-country-by-country-tax-footprint/"],["Microsoft — 40 years investing in Ireland","https://news.microsoft.com/europe/2025/11/27/taoiseach-joins-microsoft-as-company-celebrates-40-years-investing-in-ireland/"],["Microsoft FY2025 CbCR — analysis","https://ppc.land/microsofts-eu-filing-puts-almost-40-of-profit-in-tax-friendly-ireland/"],["Microsoft — list of Azure regions","https://learn.microsoft.com/vi-vn/azure/reliability/regions-list"],["Market valuations at the 4 Dec 2026 close","https://fourweekmba.com/ai-stocks-market-cap-tracker/"]]},
 nvidia:{kick:"Company profile",title:"NVIDIA — almost no EU footprint at all",
  lead:"NVIDIA is the exception among the six. Headquartered in Santa Clara, California, United States, it has no designated EU or EMEA headquarters: a Dutch subsidiary, NVIDIA Netherlands B.V. in Amsterdam, Netherlands, an engineering and sales hub in Munich, Germany, and single offices scattered across the member states. Its main EMEA commercial hub is London, United Kingdom &mdash; outside the EU. By market value, though, it is anything but small: in October 2026 it peaked at about $5.78tn, the highest market value any company had then reached, before falling back to about $3.35tn at the 4 December 2026 close.",
  prose:["<strong>Taxation.</strong> No EU state-aid or tax-ruling case against NVIDIA was found, and no single EU tax hub exists: its Dutch, German and French subsidiaries answer to their own national authorities. No EU public country-by-country report for NVIDIA was located in the research behind this page, so there are no EU revenue, profit or tax figures to give. (Its French offices were raided in 2023, but that was a competition investigation, not a tax one.)",
  "<strong>People.</strong> NVIDIA does not disclose an EU headcount. A published estimate gives a range of 1,000&ndash;5,000 employees for &ldquo;Europe&rdquo; as a whole. Globally, NVIDIA employed about 42,000 people in FY2026 &mdash; 31,000 of them in research and development, concentrated in the US, Taiwan and Israel.",
  "<strong>Investment.</strong> Before 2025 NVIDIA&rsquo;s EU physical footprint was negligible: it owns no factories and no data centres in the EU, and the EU share of its $10.4bn of property and equipment sits inside a residual of about 5%. In October 2026 Jensen Huang announced about $10bn across Europe &mdash; $8bn said to have been deployed in the previous twelve months, plus $2bn in new deals with thirteen startups.",
  "<strong>Anchoring.</strong> There is none to measure in the usual sense &mdash; which is itself the finding. NVIDIA&rsquo;s value is created in the US (chip design), Taiwan (manufacturing) and Israel (R&amp;D); its EU presence is sales and engineering offices plus, since 2025, startup equity and sovereign-AI partnerships. Its anchoring in Europe runs the other way: the EU&rsquo;s own AI factories and gigafactories are planned overwhelmingly on NVIDIA technology, so the dependency is Europe&rsquo;s on NVIDIA, not NVIDIA&rsquo;s on Europe."],
  facts:[["Market valuation","≈ $3.35tn","At the 4 December 2026 close. NVIDIA peaked at about $5.78tn on 6 October 2026 — the highest market value any company had then reached — before falling back."],["EU base","None — Amsterdam, Netherlands, subsidiary; Munich, Germany, hub"],["Employees","Not disclosed — est. 1,000–5,000 in Europe of ≈42,000 globally","The Europe figure is a published estimate range, not an NVIDIA disclosure; the global figure is for FY2026."],["EU investment","No EU capex disclosed"],["EU data centres","None owned"]],
  sources:[["NVIDIA offices worldwide","https://bizolaunch.com/nvidia-offices-worldwide/"],["NVIDIA&rsquo;s Europe AI deals — October 2026","https://www.nextfin.ai/en/news/nvidia-s-huang-plans-2-billion-in-europe-ai-deals-as-sovereign-build-out-accelerates-cef5ee5626"],["NVIDIA global headcount","https://fourweekmba.com/nvidia-employees/"],["NVIDIA market-cap history — peak and 4 Dec 2026 close","https://www.gradually.ai/en/nvidia-statistics/"],["Market valuations at the 4 Dec 2026 close","https://fourweekmba.com/ai-stocks-market-cap-tracker/"]]}
};
/* ==========================================================================
   COMPANY CARD METADATA — the snapshot card each company shows on the
   Companies page. The snapshot paragraph, card title and aria label used
   to exist ONLY as handwritten HTML in index.html, while the profile
   prose lived in COMPANY_DETAILS. They are now fields on the company's
   own record: merged into COMPANY_DETAILS below, and renderCompanies()
   builds the snapshot cards in the markup from COMPANY_DETAILS alone.
   ========================================================================== */
const COMPANY_CARD_META={
 google:{name:"Google",snapshot:"Runs Google Search, YouTube, Android, Chrome, Maps and Google Cloud, and builds the Gemini AI models. Founded in California in 1998. In the EU since 2003 — its European headquarters is in Dublin, Ireland.",ariaLabel:"Open the full company profile: Google — EU base, tax, jobs and investment"},
 apple:{name:"Apple",snapshot:"Makes the iPhone, iPad, Mac and Apple Watch, and runs the App Store, iCloud and Apple Music. Founded in California in 1976. In Europe since 1980 — the longest of the six — with its EU headquarters in Cork, Ireland.",ariaLabel:"Open the full company profile: Apple — EU base, tax, jobs and investment"},
 meta:{name:"Meta",snapshot:"Runs Facebook, Instagram, WhatsApp and Messenger, and builds AI and virtual-reality products. Founded in the US in 2004 as Facebook. Its EU headquarters has been in Dublin, Ireland, since 2008.",ariaLabel:"Open the full company profile: Meta — EU base, tax, jobs and investment"},
 amazon:{name:"Amazon",snapshot:"Runs online shopping and Prime, Kindle and Alexa, and Amazon Web Services, the world&rsquo;s largest cloud provider. Founded in Seattle, United States, in 1994. Its EU head office has been in Luxembourg City, Luxembourg, since 2003, and it is by far the largest EU employer of the six.",ariaLabel:"Open the full company profile: Amazon — EU base, tax, jobs and investment"},
 microsoft:{name:"Microsoft",snapshot:"Makes Windows and Microsoft 365 (Word, Excel, Teams), runs the Azure cloud, and owns LinkedIn and Xbox. Founded in the US in 1975. In Ireland since 1985, and now present in all 27 EU countries.",ariaLabel:"Open the full company profile: Microsoft — EU base, tax, jobs and investment"},
 nvidia:{name:"NVIDIA",snapshot:"Designs the graphics and AI chips (GPUs) that power gaming, data centres and most large AI models. Founded in California in 1993. It has no EU headquarters — just sales and engineering offices, including Amsterdam, Netherlands, and Munich, Germany; its main European hub is London, United Kingdom, outside the EU.",ariaLabel:"Open the full company profile: NVIDIA — EU base, tax, jobs and investment",dashed:true},
};
Object.keys(COMPANY_CARD_META).forEach(function(k){ if(COMPANY_DETAILS[k]) Object.assign(COMPANY_DETAILS[k],COMPANY_CARD_META[k]); });
function openCompanyModal(key,opts){
  opts=opts||{};
  const d=COMPANY_DETAILS[key]; if(!d) return;
  const logo=key;
  const fr=renderFactsWithRefs(d.facts);
  var _modalEl=document.querySelector('.modal'); if(_modalEl) _modalEl.style.setProperty('--modal-logo',"url('assets/logo-"+logo+".png')");
  setModalFlag(null);
  document.getElementById('modalBody').innerHTML=
    '<div class="company" style="display:flex;align-items:center;gap:10px"><span class="co-badge"><img src="assets/logo-'+logo+'.png" alt=""></span><span>'+fmtDatesHTML(d.kick)+'</span></div>'+
    '<h3 id="modalTitle">'+fmtDatesHTML(d.title)+'</h3>'+
    '<p class="modal-lead">'+enrichHTML(d.lead)+'</p>'+
    d.prose.map(p=>'<p class="modal-prose">'+enrichHTML(p)+'</p>').join('')+
    fr.html+
    modalRefsHTML(fr.notes,d.sources,'Company data checked 8 December 2026.');
  modalOpenState={type:'company',key:key};
  showModalDOM();
  if(!opts.fromPop) _pushState({view:currentView,modal:{type:'company',key:key}});
}
document.addEventListener('click',function(e){
  const sn=e.target.closest('[data-company]');
  if(sn && !e.target.closest('a,button')) openCompanyModal(sn.dataset.company);
});
document.addEventListener('keydown',function(e){
  if((e.key==='Enter'||e.key===' ') && document.activeElement && document.activeElement.dataset && document.activeElement.dataset.company){
    e.preventDefault(); openCompanyModal(document.activeElement.dataset.company);
  }
});
/* ==========================================================================
   EU ORGANS — the European Commission, the European Parliament and the
   European Data Protection Board: the bodies behind the rules, their
   enforcement and their coordination. Like the companies,
   each organ carries its own metadata (card name, snapshot, aria label)
   and its own profile (kick, title, lead, prose, facts, sources) in this
   one table; renderOrgans() builds the cards on the Entities page from it.
   Role summaries checked 8 December 2026.
   ========================================================================== */
const ORGAN_DETAILS={
 commission:{name:"European Commission",snapshot:"The EU&rsquo;s executive &mdash; and the enforcer. From the Berlaymont in Brussels, Belgium, it designates the gatekeepers, runs the DMA and DSA proceedings against the largest platforms, and brings the antitrust, merger and state-aid cases. It also drafts the laws, but cannot pass them alone.",ariaLabel:"Open the profile: European Commission — its role in platform regulation",
  kick:"EU organ · Executive &amp; enforcer",title:"European Commission — the enforcer",
  lead:"The Commission is the EU&rsquo;s executive body, based at the Berlaymont in Brussels, Belgium. In platform regulation it wears three hats: it proposes the laws, it polices the biggest platforms directly, and it acts as the EU&rsquo;s competition authority.",
  prose:["<strong>Enforcing the DMA and DSA.</strong> Under the Digital Markets Act, the Commission designates the gatekeepers &mdash; the six companies above &mdash; and is their sole enforcer: it opens the non-compliance proceedings, adopts the specification decisions, and imposes the fines, up to 10% of worldwide turnover. Under the Digital Services Act it supervises the very large platforms directly, the six companies&rsquo; main services among them, with powers to request information, issue preliminary findings and fine up to 6% of worldwide turnover; smaller platforms answer to national regulators instead.",
  "<strong>Competition, mergers and state aid.</strong> The Commission is also the EU&rsquo;s antitrust authority under Articles 101 and 102 TFEU &mdash; the Google Shopping, Android and Adtech cases &mdash; it clears or blocks mergers under the Merger Regulation, including fining Facebook &euro;110m for misleading information in the WhatsApp review, and it polices state aid, which produced the &euro;13bn Apple recovery order against Ireland. Its decisions can be challenged before the General Court and the Court of Justice, and several were annulled or reduced there.",
  "<strong>What it does not do.</strong> The Commission does not fine anyone under the GDPR: day-to-day GDPR enforcement belongs to the national data protection authorities listed below, coordinated by the European Data Protection Board. And it does not make law on its own &mdash; it proposes legislation, but the DMA, DSA, GDPR and AI Act became law only once Parliament and the Council adopted them."],
  facts:[["Seat","Berlaymont, Brussels, Belgium"],["Role","EU executive — proposes legislation, enforces EU law"],["DMA / DSA","Sole enforcer against gatekeepers; direct supervisor of very large platforms"],["Competition","Antitrust (Arts. 101/102 TFEU), merger control, state aid"],["Accountable to","European Parliament — which elects its President and approves the College of Commissioners"]],
  sources:[["European Commission — role and organisation","https://commission.europa.eu/about_en"],["Commission — DSA supervision: designated VLOPs and VLOSEs","https://digital-strategy.ec.europa.eu/en/policies/list-designated-vlops-and-vloses"]]},
 parliament:{name:"European Parliament",snapshot:"The EU&rsquo;s directly elected legislature &mdash; and the lawmaker behind every regulation. Based mainly in Brussels, Belgium, with plenary sessions in both Brussels and Strasbourg, France, it co-wrote and voted through the GDPR, DMA, DSA and AI Act. It fines no one: its power is making the rules the Commission then enforces.",ariaLabel:"Open the profile: European Parliament — its role in platform regulation",
  kick:"EU organ · Legislature",title:"European Parliament — the lawmaker",
  lead:"The European Parliament is the EU&rsquo;s only directly elected institution &mdash; 720 MEPs. Its official seat is Strasbourg, France, where it holds 12 monthly plenary sessions a year, but it also holds additional plenary sessions in Brussels, Belgium, where its committees meet and most of its day-to-day work happens; its secretariat is in Luxembourg. It is not an enforcer but the author of the rules: every major law behind the 80 proceedings passed a plenary vote in Strasbourg or Brussels.",
  prose:["<strong>Co-legislator.</strong> Under the ordinary legislative procedure, Parliament amends and adopts legislation jointly with the Council, on proposals from the Commission. The tallies on the Laws &amp; votes page are its plenary votes &mdash; the DMA passed 588 to 11 and the DSA 539 to 54 on 5 July 2022, the GDPR was adopted on 14 April 2016, and the AI Act, Data Act, USB-C common charger and Cyber Resilience Act went through the same route. Its committees &mdash; IMCO for the DMA and DSA, LIBE for the GDPR &mdash; negotiate the text with the Council in trilogues before the final vote.",
  "<strong>Scrutiny, not enforcement.</strong> Parliament cannot open a case, designate a gatekeeper or impose a fine. Its levers over enforcement are political: it elects the Commission President and approves the College of Commissioners, it questions Commissioners in committee and in plenary &mdash; several entries rest on the Commission&rsquo;s written answers to MEPs&rsquo; questions &mdash; it holds hearings with platform executives, and it decides the EU budget jointly with the Council. It can press the Commission with resolutions, and it can ultimately censure the Commission, though it has never done so.",
  "<strong>Why it matters here.</strong> The shape of platform regulation &mdash; which companies count as gatekeepers, how high the fines run, what the DSA requires of recommender systems &mdash; was set in Parliament&rsquo;s amendments as much as in the Commission&rsquo;s proposals. When a law bites, the bite was voted on in plenary &mdash; in Strasbourg, France, or Brussels, Belgium."],
  facts:[["Seats","Strasbourg, France — official seat, monthly plenaries · Brussels, Belgium — additional plenaries and committees · Luxembourg — secretariat"],["Members","720 MEPs, directly elected"],["Role","Co-legislator with the Council; co-decides the EU budget"],["Enforcement powers","None — no cases, no designations, no fines"],["Scrutiny","Elects the Commission President, approves the College, questions Commissioners"]],
  sources:[["European Parliament — powers and organisation","https://www.europarl.europa.eu/about-parliament/en"],["Parliament — DMA and DSA final votes, 5 July 2022","https://www.europarl.europa.eu/pdfs/news/expert/2022/7/press_release/20220701IPR34364/20220701IPR34364_en.pdf"]]},
 edpb:{name:"European Data Protection Board",snapshot:"The board of the national DPAs themselves. The heads of the authorities sit on it together with the European Data Protection Supervisor. It keeps the GDPR applied consistently across the EU and, when authorities disagree on a cross-border case, settles the dispute with a binding decision.",ariaLabel:"Open the profile: European Data Protection Board — its role in platform regulation",
  kick:"EU organ · GDPR coordination",title:"European Data Protection Board — the DPAs&rsquo; own board",
  lead:"The European Data Protection Board (EDPB) is an independent EU body with legal personality, established by Article 68 of the GDPR and at work since 25 May 2018. It takes no cases from the public and fines no company itself: its members are the enforcers &mdash; the head of one data protection authority from each member state, plus the European Data Protection Supervisor &mdash; with the Commission attending without a vote. Its secretariat is in Brussels, Belgium, provided by the EDPS, and its chair is Anu Talus.",
  prose:["<strong>Consistency.</strong> Under the GDPR&rsquo;s one-stop-shop, a cross-border case is led by a single authority &mdash; for most of the six companies, DPC (Ireland) &mdash; but the outcome has to hold for the whole EU. The Board issues the guidelines, recommendations and opinions that keep 27 authorities reading the same regulation the same way, runs the GDPR&rsquo;s consistency mechanism, and advises the Commission on data-protection legislation.",
  "<strong>Binding decisions.</strong> When a concerned authority objects to a lead authority&rsquo;s draft decision and the lead authority will not follow the objection, the dispute goes to the Board under Article 65 GDPR, and its ruling binds the final decision. That is how several fines on this tracker reached their final form &mdash; the Board&rsquo;s binding decisions underlie the WhatsApp transparency fine and the &euro;1.2bn Meta data-transfers fine imposed by DPC (Ireland) in May 2023.",
  "<strong>What it does not do.</strong> The EDPB investigates no company, hears no individual complaint and imposes no fine in its own name. Enforcement stays with the national authorities below, and DMA and DSA enforcement with the Commission; the Board&rsquo;s power runs between authorities, not over platforms."],
  facts:[["Seat","Brussels, Belgium — secretariat provided by the EDPS"],["Established","25 May 2018 — Article 68 GDPR; replaced the Article 29 Working Party"],["Members","Heads of the 27 national DPAs + the European Data Protection Supervisor"],["Chair","Anu Talus"],["Role","Consistent GDPR application — guidelines, opinions, binding dispute decisions (Art. 65)"],["On this tracker","Its binding decisions set the final terms of several DPC (Ireland) fines"]],
  sources:[["EDPB — EU institutions and bodies profile","https://european-union.europa.eu/institutions-law-budget/institutions-and-bodies/search-all-eu-institutions-and-bodies/european-data-protection-board-edpb_en?prefLang=uk"],["European Commission — what the EDPB is","https://commission.europa.eu/law/law-topic/data-protection/rules-business-and-organisations/enforcement-and-sanctions/enforcement/what-european-data-protection-board-edpb_en"]]}
};
function openOrganModal(key,opts){
  opts=opts||{};
  const d=ORGAN_DETAILS[key]; if(!d) return;
  const fr=renderFactsWithRefs(d.facts);
  var _modalEl=document.querySelector('.modal'); if(_modalEl) _modalEl.style.removeProperty('--modal-logo');
  setModalFlag(null);
  document.getElementById('modalBody').innerHTML=
    '<div class="company" style="display:flex;align-items:center;gap:10px"><span class="co-badge organ-badge">'+(ORGAN_BADGES[key]||ORGAN_BADGE_SVG)+'</span><span>'+fmtDatesHTML(d.kick)+'</span></div>'+
    '<h3 id="modalTitle">'+fmtDatesHTML(d.title)+'</h3>'+
    '<p class="modal-lead">'+enrichHTML(d.lead)+'</p>'+
    d.prose.map(p=>'<p class="modal-prose">'+enrichHTML(p)+'</p>').join('')+
    fr.html+
    modalRefsHTML(fr.notes,d.sources,'Profile checked 8 December 2026.');
  modalOpenState={type:'organ',key:key};
  showModalDOM();
  if(!opts.fromPop) _pushState({view:currentView,modal:{type:'organ',key:key}});
}
document.addEventListener('click',function(e){
  const sn=e.target.closest('[data-organ]');
  if(sn && !e.target.closest('a,button')) openOrganModal(sn.dataset.organ);
});
document.addEventListener('keydown',function(e){
  if((e.key==='Enter'||e.key===' ') && document.activeElement && document.activeElement.dataset && document.activeElement.dataset.organ){
    e.preventDefault(); openOrganModal(document.activeElement.dataset.organ);
  }
});
renderTagCloud();
apply();
/* A: rewrite every static date on the page into the compact slash form. */
fmtDatesInDOM(document.querySelector('header.top'));
fmtDatesInDOM(document.querySelector('main'));
fmtDatesInDOM(document.querySelector('.site-footer'));

/* Single source for both charts: every major fine decision by the European
   Commission (type "EC") and by EU-27 data protection authorities (type "DPA")
   against the six companies, 2007-2026, from the verification checked
   7 December 2026. Amounts are final court-adjusted EUR million; annulled
   decisions are kept with annulled:true and contribute EUR 0 to money totals
   but 1 to condemnation counts. Both charts, both measures (EUR / count),
   their labels and the totals are computed from this array only. */
const FINES=[
 {co:"Microsoft",year:2008,amount:860,type:"EC",label:"Commission — non-compliance with 2004 interoperability decision (final; orig. €899m)",status:"Final",src:"https://www.jonesday.com/en/insights/2013/03/antitrust-alert--european-commission-fines-microsoft-561-million-for-breach-of-commitments",srcLabel:"Jones Day"},
 {co:"Microsoft",year:2013,amount:561,type:"EC",label:"Commission — browser-choice commitments breach",status:"Final",src:"https://www.jonesday.com/en/insights/2013/03/antitrust-alert--european-commission-fines-microsoft-561-million-for-breach-of-commitments",srcLabel:"Jones Day"},
 {co:"Meta",year:2017,amount:110,type:"EC",label:"Commission — misleading information in WhatsApp merger review",status:"Final",src:"https://ec.europa.eu/commission/presscorner/api/files/document/print/en/ip_17_1369/IP_17_1369_EN.pdf",srcLabel:"Commission IP/17/1369"},
 {co:"Google",year:2017,amount:2424.5,type:"EC",label:"Commission — Google Shopping self-preferencing (AT.39740)",status:"Final; upheld 2024",src:"https://www.pymnts.com/cpi-posts/google-adsense-for-search-fines-always-come-in-threes/",srcLabel:"CPI summary"},
 {co:"Meta",year:2017,amount:1.2,type:"DPA",label:"Spain AEPD — sensitive data for ads without consent (pre-GDPR)",status:"Final",src:"https://techcrunch.com/2017/09/11/facebook-fined-e1-2m-for-privacy-violations-in-spain/",srcLabel:"TechCrunch"},
 {co:"Google",year:2018,amount:4125,type:"EC",label:"Commission — Google Android (AT.40099) (final; orig. €4,342.87m)",status:"Final; confirmed Jul 2026",src:"https://techcrunch.com/2024/09/21/the-eus-10-biggest-antitrust-actions-on-tech/",srcLabel:"TechCrunch"},
 {co:"Google",year:2019,amount:50,type:"DPA",label:"France CNIL — GDPR transparency / ads personalisation",status:"Upheld on appeal",src:"https://www.usitc.gov/publications/332/working_papers/id-096-_taking_a_bite_out_of_cookies_final_paper-compliant_0.pdf",srcLabel:"USITC working paper"},
 {co:"Google",year:2019,amount:1494.46,type:"EC",annulled:true,label:"Commission — Google AdSense for Search (AT.40411)",status:"ANNULLED Sep 2024 — excluded from money total",src:"https://ec.europa.eu/commission/presscorner/api/files/document/print/en/ip_19_1770/IP_19_1770_EN.pdf",srcLabel:"Commission IP/19/1770"},
 {co:"Meta",year:2019,amount:1,type:"DPA",label:"Italy Garante — Cambridge Analytica",status:"Final",src:"http://merlin.obs.coe.int/article/8662",srcLabel:"IRIS Merlin"},
 {co:"Google",year:2020,amount:4.7,type:"DPA",label:"Sweden IMY — right to be forgotten / delisting (final SEK 50m; € approx.)",status:"Final Dec 2022",src:"https://iapp.org/news/a/swedish-dpa-fines-google-in-rtbf-case/",srcLabel:"IAPP"},
 {co:"Google",year:2020,amount:100,type:"DPA",label:"France CNIL — advertising cookies without consent",status:"Confirmed by Conseil d'État",src:"https://www.usitc.gov/publications/332/working_papers/id-096-_taking_a_bite_out_of_cookies_final_paper-compliant_0.pdf",srcLabel:"USITC working paper"},
 {co:"Amazon",year:2020,amount:35,type:"DPA",label:"France CNIL — advertising cookies without consent",status:"Final",src:"https://www.usitc.gov/publications/332/working_papers/id-096-_taking_a_bite_out_of_cookies_final_paper-compliant_0.pdf",srcLabel:"USITC working paper"},
 {co:"Amazon",year:2021,amount:746,type:"DPA",annulled:true,label:"Luxembourg CNPD — targeted advertising without valid legal basis",status:"ANNULLED Mar 2026 — excluded from money total",src:"https://cms.law/en/mne/publication/gdpr-enforcement-tracker-report/luxembourg",srcLabel:"CMS Enforcement Tracker"},
 {co:"Meta",year:2021,amount:225,type:"DPA",label:"Ireland DPC — WhatsApp transparency",status:"Under appeal",src:"https://privacyterms.io/how-much-has-meta-paid-in-gdpr-fines",srcLabel:"PrivacyTerms compilation"},
 {co:"Google",year:2021,amount:150,type:"DPA",label:"France CNIL — refusing cookies harder than accepting",status:"Appeal status not verified",src:"https://www.usitc.gov/publications/332/working_papers/id-096-_taking_a_bite_out_of_cookies_final_paper-compliant_0.pdf",srcLabel:"USITC working paper"},
 {co:"Meta",year:2021,amount:60,type:"DPA",label:"France CNIL — refusing cookies harder than accepting",status:"Appeal status not verified",src:"https://www.usitc.gov/publications/332/working_papers/id-096-_taking_a_bite_out_of_cookies_final_paper-compliant_0.pdf",srcLabel:"USITC working paper"},
 {co:"Meta",year:2022,amount:17,type:"DPA",label:"Ireland DPC — 12 data breaches, accountability / security",status:"Collected",src:"https://privacyterms.io/how-much-has-meta-paid-in-gdpr-fines",srcLabel:"PrivacyTerms compilation"},
 {co:"Google",year:2022,amount:10,type:"DPA",label:"Spain AEPD — erasure requests sent to Lumen; right to erasure",status:"Under appeal at decision; later status not verified",src:"https://www.cliffordchance.com/insights/resources/blogs/talking-tech/en/articles/2022/05/spanish-data-protection-agency-imposes-10-million-euro-fine-on-g.html",srcLabel:"Clifford Chance"},
 {co:"Meta",year:2022,amount:405,type:"DPA",label:"Ireland DPC — Instagram children's data",status:"Under appeal",src:"https://privacyterms.io/how-much-has-meta-paid-in-gdpr-fines",srcLabel:"PrivacyTerms compilation"},
 {co:"Meta",year:2022,amount:265,type:"DPA",label:"Ireland DPC — Facebook data scraping (533m users)",status:"Under appeal",src:"https://privacyterms.io/how-much-has-meta-paid-in-gdpr-fines",srcLabel:"PrivacyTerms compilation"},
 {co:"Microsoft",year:2022,amount:60,type:"DPA",label:"France CNIL — Bing cookies without consent",status:"Appeal status not verified",src:"https://www.linklaters.com/insights/data-protected/data-protected---france",srcLabel:"Linklaters"},
 {co:"Apple",year:2022,amount:8,type:"DPA",label:"France CNIL — App Store advertising identifiers without consent",status:"Challenge announced; later status not verified",src:"https://www.linklaters.com/insights/data-protected/data-protected---france",srcLabel:"Linklaters"},
 {co:"Meta",year:2023,amount:210,type:"DPA",label:"Ireland DPC — Facebook, no valid legal basis for behavioural ads (adopted 31 Dec 2022)",status:"Under appeal",src:"https://techcrunch.com/2023/01/04/facebook-instagram-gdpr-forced-consent-final-decisions/amp/",srcLabel:"TechCrunch"},
 {co:"Meta",year:2023,amount:180,type:"DPA",label:"Ireland DPC — Instagram, no valid legal basis for behavioural ads (adopted 31 Dec 2022)",status:"Under appeal",src:"https://techcrunch.com/2023/01/04/facebook-instagram-gdpr-forced-consent-final-decisions/amp/",srcLabel:"TechCrunch"},
 {co:"Meta",year:2023,amount:5.5,type:"DPA",label:"Ireland DPC — WhatsApp legal basis / transparency",status:"Under appeal",src:"https://privacyterms.io/how-much-has-meta-paid-in-gdpr-fines",srcLabel:"PrivacyTerms compilation"},
 {co:"Meta",year:2023,amount:1200,type:"DPA",label:"Ireland DPC — unlawful EU–US data transfers (Schrems II)",status:"Under appeal",src:"https://www.dataprotection.ie/en/dpc-guidance/decisions/fines",srcLabel:"Ireland DPC fines list"},
 {co:"Amazon",year:2023,amount:15,type:"DPA",label:"France CNIL — excessive employee monitoring (final; orig. €32m)",status:"Final",src:"https://www.cnil.fr/fr/node/164843",srcLabel:"CNIL"},
 {co:"Apple",year:2024,amount:1840,type:"EC",label:"Commission — music streaming anti-steering (AT.40437)",status:"Under appeal",src:"https://techcrunch.com/2024/03/04/apple-fined-1-84bn-in-eu-over-anti-steering-on-ios-music-streaming-market/?ref=blog.windscribe.com",srcLabel:"TechCrunch"},
 {co:"Meta",year:2024,amount:91,type:"DPA",label:"Ireland DPC — plaintext storage of user passwords",status:"Under appeal",src:"https://www.dataprotection.ie/en/dpc-guidance/decisions/fines",srcLabel:"Ireland DPC fines list"},
 {co:"Microsoft",year:2024,amount:310,type:"DPA",label:"Ireland DPC — LinkedIn behavioural analysis / targeted ads",status:"Under appeal",src:"https://www.infosecurity-magazine.com/news/irish-data-watchdog-fines-linkedin/",srcLabel:"Infosecurity Magazine"},
 {co:"Meta",year:2024,amount:797.72,type:"EC",label:"Commission — Facebook Marketplace tying (AT.40684)",status:"Under appeal",src:"https://vbb.com/wp-content/uploads/2025/11/VBB_on_Competition_Law_Volume_2025_No._4.pdf",srcLabel:"VBB on Competition Law"},
 {co:"Meta",year:2024,amount:251,type:"DPA",label:"Ireland DPC — “View As” breach",status:"Under appeal",src:"https://www.dataprotection.ie/en/dpc-guidance/decisions/fines",srcLabel:"Ireland DPC fines list"},
 {co:"Apple",year:2025,amount:500,type:"EC",label:"Commission — DMA App Store anti-steering",status:"Under appeal",src:"https://www.reuters.com/technology/european-regulators-crack-down-big-tech-2026-02-17/",srcLabel:"Reuters factbox"},
 {co:"Meta",year:2025,amount:200,type:"EC",label:"Commission — DMA “consent or pay”",status:"Under appeal",src:"https://www.twobirds.com/en/insights/2025/belgium/first-ever-dma-non-compliance-fines-%E2%80%93-another-step-in-big-tech-scrutiny",srcLabel:"Bird & Bird"},
 {co:"Google",year:2025,amount:325,type:"DPA",label:"France CNIL — Gmail ads without consent; cookies at account creation (one decision)",status:"Appeal status not verified",src:"https://www.cnil.fr/en/cookies-and-advertisements-inserted-between-emails-google-fined-325-million-euros-cnil",srcLabel:"CNIL"},
 {co:"Google",year:2025,amount:2950,type:"EC",label:"Commission — adtech self-preferencing (AT.40670)",status:"Under appeal",src:"https://ec.europa.eu/commission/presscorner/detail/en/ip_25_1992",srcLabel:"Commission IP/25/1992"},
 {co:"Google",year:2026,amount:460,type:"EC",label:"Commission — DMA self-preferencing in Google Search",status:"Under appeal",src:"https://ec.europa.eu/commission/presscorner/api/files/document/print/en/ip_26_1670/IP_26_1670_EN.pdf",srcLabel:"Commission IP/26/1670"},
 {co:"Google",year:2026,amount:430,type:"EC",label:"Commission — DMA anti-steering on Google Play",status:"Under appeal",src:"https://ec.europa.eu/commission/presscorner/api/files/document/print/en/ip_26_1670/IP_26_1670_EN.pdf",srcLabel:"Commission IP/26/1670"},
 {co:"Google",year:2026,amount:403,type:"DPA",label:"Ireland DPC — location data processing",status:"Challenged in Irish High Court",src:"https://www.dataprotection.ie/en/news-media/latest-news/data-protection-commission-fines-google-eu403-million-following-inquiry-googles-processing-location",srcLabel:"Ireland DPC"},
 {co:"Meta",year:2026,amount:805,type:"DPA",label:"Italy Garante — Facebook Android gallery access without specific consent",status:"Not final; Meta to appeal",src:"https://www.garanteprivacy.it/web/guest/home/docweb/-/docweb-display/docweb/10321080",srcLabel:"Garante"}
];
const COMPANIES=["Google","Meta","Apple","Microsoft","Amazon","NVIDIA"];
const TYPE_COLORS={EC:"#004494",DPA:"#b54708"};
const TYPE_NAMES={EC:"Commission",DPA:"DPA"};
let MODE="money"; /* "money" = EUR totals | "count" = number of condemnations */
function liveAmt(f){ return f.annulled ? 0 : f.amount; }
function val(f){ return MODE==="money" ? liveAmt(f) : 1; }
function fmtM(v){ return v>=1000 ? "€"+(v/1000).toFixed(2).replace(/\.?0+$/,"")+"bn" : "€"+(Math.round(v*100)/100)+"m"; }
function fmtVal(v){ return MODE==="money" ? fmtM(v) : String(Math.round(v)); }
function fmtAxisM(v){ return v===0 ? "0" : (v/1000)+"k"; }
function fmtAxisTick(v){
  if(MODE!=="money") return String(v);
  if(v===0) return "0";
  if(Math.abs(v)<1000) return String(v);
  return (v/1000)+"k";
}
function crossFilterState(){
  var selCo="", selYear=null, selType=null;
  if(window.__tracker){
    try{ selCo=window.__tracker.getCompany()||""; }catch(e){}
    try{ var y=window.__tracker.getYear(); selYear=(y===null||y===undefined||y==="")?null:Number(y); }catch(e){}
    try{ selType=window.__tracker.getType()||null; }catch(e){}
  }
  return {selCo:selCo, selYear:selYear, selType:selType};
}
function axisStep(maxV,kind){
  if(MODE==="count"){
    if(maxV<=5) return 1;
    if(maxV<=12) return 2;
    return 5;
  }
  if(kind==="year"){
    if(maxV<=50) return 10;
    if(maxV<=200) return 50;
    if(maxV<=600) return 100;
    if(maxV<=1500) return 250;
    if(maxV<=3000) return 500;
    return 1000;
  }
  if(maxV<=50) return 10;
  if(maxV<=200) return 50;
  if(maxV<=600) return 100;
  if(maxV<=1500) return 500;
  if(maxV<=3500) return 1000;
  return 3000;
}
function updateChartTitles(){
  var st=crossFilterState();
  var money=MODE==="money";
  var yearEl=document.getElementById('yearChartTitle');
  var coEl=document.getElementById('companyChartTitle');
  var enfSuffix = st.selType==="EC" ? " · Commission only" : st.selType==="DPA" ? " · DPA only" : "";
  if(yearEl){
    if(st.selCo){
      yearEl.textContent = (money ? ("Fines for "+st.selCo+" — per year") : ("Condemnations for "+st.selCo+" — per year"))+enfSuffix;
    } else {
      yearEl.textContent = (money ? "Fines per year" : "Condemnations per year")+enfSuffix;
    }
  }
  if(coEl){
    if(st.selYear){
      coEl.textContent = (money ? ("Fines per company in "+st.selYear) : ("Condemnations per company in "+st.selYear))+enfSuffix;
    } else {
      coEl.textContent = (money ? "Fines per company" : "Condemnations per company")+enfSuffix;
    }
  }
  var yc=document.getElementById('chartYear');
  if(yc){
    var enfNote = st.selType ? (" Showing "+(st.selType==="EC"?"European Commission":"Data Protection Authorities")+" fines only, as selected with the Enforcer buttons above the charts.") : "";
    yc.setAttribute('aria-label', (st.selCo
      ? ("Stacked bar chart per year from 2007 to 2026 for "+st.selCo+" only, split between European Commission and Data Protection Authorities fines. Values reflect the company selected on the company chart.")
      : "Stacked bar chart per year from 2007 to 2026, split between European Commission and Data Protection Authorities fines.")+enfNote+" Click a year bar — anywhere on it — to go to all proceedings whose main date falls in that year, both enforcers together unless an Enforcer button is selected. Ctrl+Click — or a long-press on a touch screen — instead selects or deselects a bar without leaving this page. Full figures are in the data table below the charts.");
  }
  var cc=document.getElementById('chartCompany');
  if(cc){
    cc.setAttribute('aria-label', (st.selYear
      ? ("Stacked bar chart per company in "+st.selYear+(st.selType?(" ("+(st.selType==="EC"?"Commission":"DPA")+" only)"):"")+", split between European Commission and Data Protection Authorities fines. Values reflect the year selected on the year chart.")
      : ("Stacked bar chart per company, split between European Commission and Data Protection Authorities fines."+(st.selType?(" Showing "+(st.selType==="EC"?"European Commission":"Data Protection Authorities")+" fines only, as selected with the Enforcer buttons above the charts."):"")))+" Click a company bar to go to that company's case cards; Ctrl+Click — or a long-press on a touch screen — instead selects or deselects it without leaving this page. Full figures are in the data table below the charts.");
  }
}
function updateTotals(){
  updateChartTitles();
}
function renderYear(){
  updateChartTitles();
  const years=[]; for(let y=2007;y<=2026;y++) years.push(y);
  const byYear={}; years.forEach(y=>byYear[y]={EC:0,DPA:0,total:0});
  /* Cross-filter: this chart is filtered by the company selection and
     by the legend's enforcer filter, never by its own year selection —
     so selecting a company (or one enforcer) re-renders every year bar
     to that subset only, while the year bars stay comparable. */
  const _stY=crossFilterState();
  const _srcY=FINES.filter(f=>{
    if(_stY.selCo && f.co!==_stY.selCo) return false;
    if(_stY.selType && f.type!==_stY.selType) return false;
    return true;
  });
  _srcY.forEach(f=>{ const v=val(f); if(!byYear[f.year]) return; byYear[f.year][f.type]+=v; byYear[f.year].total+=v; });
  const maxV=Math.max.apply(null,years.map(y=>byYear[y].total).concat([0]));
  const step = axisStep(maxV,"year");
  const yMax=Math.max(step,Math.ceil((maxV||step)/step)*step);
  const W=560,H=300,ml=44,mr=6,mt=22,mb=44;
  const pw=W-ml-mr, ph=H-mt-mb, bw=pw/years.length;
  let s='<svg viewBox="0 0 '+W+' '+H+'" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">';
  for(let t=0;t<=yMax;t+=step){
    const y=mt+ph-(t/yMax)*ph;
    s+='<line class="grid-line" x1="'+ml+'" y1="'+y+'" x2="'+(W-mr)+'" y2="'+y+'"/>';
    s+='<text class="muted-t" x="'+(ml-6)+'" y="'+(y+4)+'" font-size="10.5" text-anchor="end">'+fmtAxisTick(t)+'</text>';
  }
  s+='<text class="muted-t" x="'+ml+'" y="12" font-size="10.5">'+(MODE==="money"?"€ million":"decisions")+'</text>';
  const selYear=window.__tracker?window.__tracker.getYear():null;
  years.forEach((yr,i)=>{
    const d=byYear[yr], x=ml+i*bw;
    if(d.total>0){
      const hEC=(d.EC/yMax)*ph, hDPA=(d.DPA/yMax)*ph, yTop=mt+ph-hEC-hDPA;
      const cls='bar-click'+(selYear?(Number(selYear)===yr?' bar-sel':' bar-dim'):'');
      s+='<g class="'+cls+'" data-chart-year="'+yr+'" tabindex="0" role="button" aria-label="Year '+yr+': click to see its cases, Ctrl+Click or long-press to select or deselect it">';
      s+='<rect class="bar-hit" x="'+x+'" y="'+mt+'" width="'+bw+'" height="'+ph+'" fill="transparent"></rect>';
      if(hDPA>0) s+='<rect data-seg="DPA" x="'+(x+2)+'" y="'+(mt+ph-hDPA)+'" width="'+(bw-4)+'" height="'+hDPA+'" rx="2" fill="'+TYPE_COLORS.DPA+'"><title>'+yr+' DPA'+(_stY.selCo?(' · '+_stY.selCo):'')+': '+fmtVal(d.DPA)+' — click anywhere on the '+yr+' bar to see all '+yr+' cases · Ctrl+Click or long-press to select / deselect</title></rect>';
      if(hEC>0) s+='<rect data-seg="EC" x="'+(x+2)+'" y="'+yTop+'" width="'+(bw-4)+'" height="'+hEC+'" rx="2" fill="'+TYPE_COLORS.EC+'"><title>'+yr+' Commission'+(_stY.selCo?(' · '+_stY.selCo):'')+': '+fmtVal(d.EC)+' — click anywhere on the '+yr+' bar to see all '+yr+' cases · Ctrl+Click or long-press to select / deselect</title></rect>';
      s+='<rect class="bar-outline" x="'+(x+2)+'" y="'+yTop+'" width="'+(bw-4)+'" height="'+(hEC+hDPA)+'" rx="2"></rect>';
      s+='<text x="'+(x+bw/2)+'" y="'+(yTop-5)+'" font-size="10" font-weight="700" text-anchor="middle">'+fmtVal(d.total)+'</text>';
      s+='</g>';
    }
    if(yr%2===1||yr===2026){
      s+='<text class="muted-t" x="'+(x+bw/2)+'" y="'+(mt+ph+16)+'" font-size="10" text-anchor="middle">'+yr+'</text>';
    }
  });
  s+='<line class="axis-line" x1="'+ml+'" y1="'+(mt+ph)+'" x2="'+(W-mr)+'" y2="'+(mt+ph)+'"/>';
  s+='</svg>';
  document.getElementById('chartYear').innerHTML=s;
}
function renderCompany(){
  updateChartTitles();
  const byCo={}; COMPANIES.forEach(c=>byCo[c]={EC:0,DPA:0,total:0});
  /* Cross-filter: this chart is filtered by the year selection and the
     legend's enforcer filter, never by its own company selection — so
     selecting a year (or one enforcer) re-renders every company bar to
     that subset only, while the company bars stay comparable with each
     other. In count mode an annulled decision still counts as 1
     (val()), in money mode as €0. */
  const _stC=crossFilterState();
  const _srcC=FINES.filter(f=>{
    if(_stC.selYear && f.year!==_stC.selYear) return false;
    if(_stC.selType && f.type!==_stC.selType) return false;
    return true;
  });
  _srcC.forEach(f=>{ const v=val(f); if(!byCo[f.co]) return; byCo[f.co][f.type]+=v; byCo[f.co].total+=v; });
  const rows=COMPANIES.map(c=>({co:c,EC:byCo[c].EC,DPA:byCo[c].DPA,v:byCo[c].total})).sort((a,b)=>b.v-a.v);
  const maxV=Math.max.apply(null,rows.map(r=>r.v).concat([0]));
  const step = axisStep(maxV,"company");
  const xMax=Math.max(step,Math.ceil((maxV||step)/step)*step);
  const W=560,rowH=42,ml=86,mr=64,mt=22,mb=26; /* H = 22 + 6*42 + 26 = 300, matching the year chart's 560x300 viewBox so both charts render at the same height */
  const H=mt+rows.length*rowH+mb, pw=W-ml-mr;
  let s='<svg viewBox="0 0 '+W+' '+H+'" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">';
  for(let t=0;t<=xMax;t+=step){
    const x=ml+(t/xMax)*pw;
    s+='<line class="grid-line" x1="'+x+'" y1="'+mt+'" x2="'+x+'" y2="'+(H-mb)+'"/>';
    s+='<text class="muted-t" x="'+x+'" y="'+(H-mb+16)+'" font-size="10.5" text-anchor="middle">'+fmtAxisTick(t)+'</text>';
  }
  s+='<text class="muted-t" x="'+ml+'" y="12" font-size="10.5">'+(MODE==="money"?"€ million":"decisions")+'</text>';
  const selCo=window.__tracker?window.__tracker.getCompany():"";
  rows.forEach((r,i)=>{
    const y=mt+i*rowH, wEC=(r.EC/xMax)*pw, wDPA=(r.DPA/xMax)*pw;
    const cls='bar-click'+(selCo?(selCo===r.co?' bar-sel':' bar-dim'):'');
    s+='<g class="'+cls+'" data-chart-company="'+r.co+'" tabindex="0" role="button" aria-label="'+r.co+': click to see its cases, Ctrl+Click or long-press to select or deselect it">';
    s+='<rect class="bar-hit" x="0" y="'+y+'" width="'+W+'" height="'+rowH+'" fill="transparent"></rect>';
    s+='<text x="'+(ml-8)+'" y="'+(y+rowH/2+4)+'" font-size="12" font-weight="700" text-anchor="end">'+r.co+'</text>';
    if(r.v>0){
      if(wEC>0) s+='<rect x="'+ml+'" y="'+(y+8)+'" width="'+wEC+'" height="'+(rowH-16)+'" rx="3" fill="'+TYPE_COLORS.EC+'"><title>'+r.co+' Commission'+(_stC.selYear?(' · '+_stC.selYear):'')+': '+fmtVal(r.EC)+' — click to see '+r.co+' cases · Ctrl+Click or long-press to select / deselect</title></rect>';
      if(wDPA>0) s+='<rect x="'+(ml+wEC)+'" y="'+(y+8)+'" width="'+wDPA+'" height="'+(rowH-16)+'" rx="3" fill="'+TYPE_COLORS.DPA+'"><title>'+r.co+' DPA'+(_stC.selYear?(' · '+_stC.selYear):'')+': '+fmtVal(r.DPA)+' — click to see '+r.co+' cases · Ctrl+Click or long-press to select / deselect</title></rect>';
      s+='<rect class="bar-outline" x="'+ml+'" y="'+(y+8)+'" width="'+(wEC+wDPA)+'" height="'+(rowH-16)+'" rx="3"></rect>';
      s+='<text x="'+(ml+wEC+wDPA+7)+'" y="'+(y+rowH/2+4)+'" font-size="11.5" font-weight="700">'+fmtVal(r.v)+'</text>';
    } else {
      var _zeroTxt;
      if(_stC.selYear){
        var _tn=_stC.selType ? (TYPE_NAMES[_stC.selType]+" ") : "";
        _zeroTxt = MODE==="money" ? ("€0 — no "+_tn+"fine in "+_stC.selYear+" — click to see its cases") : ("0 — no "+_tn+"condemnation in "+_stC.selYear+" — click to see its cases");
      } else {
        _zeroTxt = MODE==="money" ? "€0 — no fine found — click to see its cases" : "0 — no condemnation found — click to see its cases";
      }
      s+='<text class="muted-t" x="'+(ml+2)+'" y="'+(y+rowH/2+4)+'" font-size="11.5">'+_zeroTxt+'</text>';
    }
    s+='</g>';
  });
  s+='<line class="axis-line" x1="'+ml+'" y1="'+(H-mb)+'" x2="'+(W-mr)+'" y2="'+(H-mb)+'"/>';
  s+='</svg>';
  document.getElementById('chartCompany').innerHTML=s;
}
function renderTable(){
  const sorted=FINES.slice().sort((a,b)=>a.year-b.year||b.amount-a.amount);
  document.getElementById('fineTable').innerHTML=sorted.map(f=>
    f.year+" · "+f.co+" · "+(f.annulled?("Annulled — "+fmtM(f.amount)+" excluded") : fmtM(f.amount))+" · "+TYPE_NAMES[f.type]+" — "+f.label+" · "+f.status+'. Source: <a href="'+f.src+'" target="_blank" rel="noopener">'+f.srcLabel+'</a>'
  ).join("<br>");
}
/* While a touch long-press toggle is being swallowed, the click the
   browser fires on finger-up must not also jump to Cases. The timestamp
   lives outside bindChartClicks because a toggle re-renders the charts
   (and rebinds their handlers) before that trailing click arrives, so
   the new handlers still have to see it. */
var chartLpSuppressUntil=0;
function bindChartClicks(){
  /* Three ways to activate a bar, on both charts:
       — Ctrl+Click (Cmd+Click on Mac) selects / deselects and stays on
         Overview: the bar is outlined, the other bars dim, and a
         selection on one chart combines with a selection on the other.
       — A long-press on a touch screen does exactly what Ctrl+Click
         does — it is the mobile equivalent, there being no Ctrl key:
         hold a bar for about half a second to select / deselect it.
       — A straight click (or a tap) jumps to Cases showing exactly what
         the clicked bar shows. A year bar means the WHOLE year wherever
         it is clicked — coloured segment or background alike: segments
         carry no click behaviour of their own, so their clicks simply
         bubble up to the bar. Enforcer selection lives only in the
         legend buttons above the charts, and a legend selection already
         made is kept across the jump, so the jump shows the combination.
         Keyboard Enter / Space is a straight click. */
  const selecting=e=>!!(e.ctrlKey||e.metaKey);
  const lpSwallowed=e=>{ if(Date.now()<chartLpSuppressUntil){ e.stopPropagation(); return true; } return false; };
  /* Long-press = Ctrl+Click for touch: arm a timer on touch pointerdown.
     Lifting the finger early (a tap) or moving it (a scroll) cancels, so
     taps and scrolling are untouched. When the timer fires, run the same
     toggle a Ctrl+Click would, buzz briefly where the device supports
     it, and swallow the click that follows on finger-up. */
  const armLongPress=(g,fire)=>{
    let timer=null, sx=0, sy=0;
    const cancel=()=>{ if(timer){ clearTimeout(timer); timer=null; } g.classList.remove('bar-pressing'); };
    g.addEventListener('pointerdown',e=>{
      if(e.pointerType!=='touch'||!e.isPrimary) return;
      sx=e.clientX; sy=e.clientY;
      g.classList.add('bar-pressing');
      timer=setTimeout(()=>{
        timer=null;
        g.classList.remove('bar-pressing');
        chartLpSuppressUntil=Date.now()+800;
        if(navigator.vibrate){ try{ navigator.vibrate(15); }catch(_){} }
        fire(e);
      },500);
    });
    g.addEventListener('pointermove',e=>{ if(timer&&(Math.abs(e.clientX-sx)>10||Math.abs(e.clientY-sy)>10)) cancel(); });
    g.addEventListener('pointerup',cancel);
    g.addEventListener('pointercancel',cancel);
  };
  document.querySelectorAll('[data-chart-year]').forEach(g=>{
    g.addEventListener('click',e=>{ if(lpSwallowed(e)) return; if(!window.__tracker) return; const y=Number(g.dataset.chartYear); if(selecting(e)) window.__tracker.toggleYear(y); else window.__tracker.jumpYear(y); });
    g.addEventListener('keydown',e=>{ if(e.key==='Enter'||e.key===' '){ e.preventDefault(); if(window.__tracker) window.__tracker.jumpYear(Number(g.dataset.chartYear)); } });
    armLongPress(g,()=>{ if(window.__tracker) window.__tracker.toggleYear(Number(g.dataset.chartYear)); });
  });
  document.querySelectorAll('[data-chart-company]').forEach(g=>{
    g.addEventListener('click',e=>{ if(lpSwallowed(e)) return; if(!window.__tracker) return; if(selecting(e)) window.__tracker.toggleCompany(g.dataset.chartCompany); else window.__tracker.jumpCompany(g.dataset.chartCompany); });
    g.addEventListener('keydown',e=>{ if(e.key==='Enter'||e.key===' '){ e.preventDefault(); if(window.__tracker) window.__tracker.jumpCompany(g.dataset.chartCompany); } });
    armLongPress(g,()=>{ if(window.__tracker) window.__tracker.toggleCompany(g.dataset.chartCompany); });
  });
}
/* A long-press on Android Chrome would otherwise open a context menu
   mid-press and break the gesture; suppress it on the chart bars. The
   containers persist — only their inner SVG is re-rendered — so this
   binds once, here, rather than inside bindChartClicks. */
['chartYear','chartCompany'].forEach(id=>{
  const el=document.getElementById(id);
  if(el) el.addEventListener('contextmenu',e=>{ if(e.target.closest&&e.target.closest('[data-chart-year],[data-chart-company]')) e.preventDefault(); });
});
window.__refreshChartSelection=function(){ renderYear(); renderCompany(); bindChartClicks(); };
function renderAll(){ updateTotals(); renderYear(); renderCompany(); bindChartClicks(); }
function setMode(m){
  MODE=m;
  const money=m==="money";
  document.getElementById('modeMoney').classList.toggle('active',money);
  document.getElementById('modeCount').classList.toggle('active',!money);
  document.getElementById('modeMoney').setAttribute('aria-pressed',money?"true":"false");
  document.getElementById('modeCount').setAttribute('aria-pressed',money?"false":"true");
  renderAll();
}
document.getElementById('modeMoney').addEventListener('click',()=>setMode("money"));
document.getElementById('modeCount').addEventListener('click',()=>setMode("count"));
/* Enforcer legend buttons: the only place an enforcer can be selected.
   Clicking toggles that enforcer in the tracker state; apply() then
   re-filters both charts and the cards and syncLegendButtons() mirrors
   the state back onto aria-pressed. The buttons are static markup (not
   re-rendered), so this binds once, here. */
document.querySelectorAll('.legend-btn[data-enforcer]').forEach(b=>{
  b.addEventListener('click',()=>{ if(window.__tracker) window.__tracker.toggleEnforcer(b.dataset.enforcer); });
});
/* Selection bar under the charts: View cases is the deliberate jump for a
   chart selection (keeps every selected dimension); Clear drops the
   whole filter state without leaving Overview. */
(function(){
  const viewBtn=document.getElementById('chartSelectionView');
  if(viewBtn) viewBtn.addEventListener('click',()=>scrollToCards());
  const clearBtn=document.getElementById('chartSelectionClear');
  if(clearBtn) clearBtn.addEventListener('click',()=>clearAll());
})();
/* ==========================================================================
   COUNTRIES — EU-27 coverage table. Country, DPA label and whether the
   country has a notable item used to be handwritten chips in index.html,
   with the case counts typed into aria-labels by hand (Ireland 16,
   France 11, …). The rows below are the table; renderCoverage() counts
   each country's cases from CASE_META at render time, so the count on
   a chip can no longer drift from the cases themselves. Germany is a
   no-DPA-case row ('Germany (as DPA)') even though one Commission-side
   card names the Bundeskartellamt — a competition authority, not a DPA.
   ========================================================================== */
const COUNTRIES=[
 {name:"Ireland",label:"DPC (Ireland)",hasCase:true},
 {name:"France",label:"CNIL (France)",hasCase:true},
 {name:"Italy",label:"Garante (Italy)",hasCase:true},
 {name:"Luxembourg",label:"CNPD (Luxembourg)",hasCase:true},
 {name:"Belgium",label:"APD/GBA (Belgium)",hasCase:true},
 {name:"Netherlands",label:"AP (Netherlands) *",hasCase:true},
 {name:"Spain",label:"AEPD (Spain) *",hasCase:true},
 {name:"Austria",label:"DSB (Austria)",hasCase:true},
 {name:"Sweden",label:"IMY (Sweden)",hasCase:true},
 {name:"Bulgaria",label:"Bulgaria",hasCase:false},
 {name:"Croatia",label:"Croatia",hasCase:false},
 {name:"Cyprus",label:"Cyprus",hasCase:false},
 {name:"Czechia",label:"Czechia",hasCase:false},
 {name:"Denmark",label:"Denmark",hasCase:false},
 {name:"Estonia",label:"Estonia",hasCase:false},
 {name:"Finland",label:"Finland",hasCase:false},
 {name:"Germany",label:"Germany (as DPA)",hasCase:false},
 {name:"Greece",label:"Greece",hasCase:false},
 {name:"Hungary",label:"Hungary",hasCase:false},
 {name:"Latvia",label:"Latvia",hasCase:false},
 {name:"Lithuania",label:"Lithuania",hasCase:false},
 {name:"Malta",label:"Malta",hasCase:false},
 {name:"Poland",label:"Poland",hasCase:false},
 {name:"Portugal",label:"Portugal",hasCase:false},
 {name:"Romania",label:"Romania",hasCase:false},
 {name:"Slovakia",label:"Slovakia",hasCase:false},
 {name:"Slovenia",label:"Slovenia",hasCase:false},
];

/* ==========================================================================
   RENDERING THE TABLE-IZED MARKUP — the law cards, company snapshot cards
   and EU-27 coverage chips are built here, from the tables above, and
   inserted into the (now empty) containers in index.html. There are no
   handwritten copies of these records left in the HTML: what a card says
   comes from LAW_DETAILS / COMPANY_DETAILS / COUNTRIES + CASE_META.
   ========================================================================== */
/* Ballot box shown beside every counted Parliament tally on a law card:
   the for / against numbers that follow it are coloured green / red,
   with a tick and a cross, so the split reads without relying on colour
   alone. Abstentions are not shown on the cards — they wrapped the tally
   onto extra lines and broke the card layout; the full tally, abstentions
   included, stays in each law's modal facts and prose. */
const BALLOT_ICON='<svg class="vote-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><rect x="8.4" y="2.2" width="7.2" height="9.6" rx="1" fill="currentColor"/><path d="M10.3 6.7l1.2 1.2 2.3-2.5" fill="none" style="stroke:var(--surface)" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/><path d="M3.8 12.6h16.4l-1.5 7.6a2 2 0 0 1-2 1.6H7.3a2 2 0 0 1-2-1.6z" fill="currentColor"/><rect x="8.2" y="14.9" width="7.6" height="1.6" rx=".8" style="fill:var(--surface)"/></svg>';
function voteHTML(d){
  if(!d.vote) return fmtDatesHTML(d.voteLine);
  const v=d.vote;
  return BALLOT_ICON+'<span class="vote-date">'+fmtDatesHTML('Vote '+v.date)+'</span>'
    +'<span class="v-for">&#10003; '+v.for+' for</span>'
    +'<span class="v-against">&#10007; '+v.against+' against</span>';
}
/* National-law modals carry the member state's flag in their background,
   like the cards do: this swaps a .modal-flag-bg layer (the flag SVG from
   NATIONAL_FLAGS) into the modal for the given flag key, or removes any
   flag layer when called with no key — every modal opener calls it, so a
   flag never leaks from one modal into the next. */
function setModalFlag(flagKey){
  const modalEl=document.querySelector('.modal'); if(!modalEl) return;
  const old=modalEl.querySelector('.modal-flag-bg'); if(old) old.remove();
  if(!flagKey||!NATIONAL_FLAGS[flagKey]) return;
  const layer=document.createElement('span');
  layer.className='modal-flag-bg'; layer.setAttribute('aria-hidden','true');
  layer.innerHTML=NATIONAL_FLAGS[flagKey];
  const body=document.getElementById('modalBody');
  modalEl.insertBefore(layer,body||null);
}
/* National-law card backgrounds: the member state's flag, drawn as a
   simple banded SVG (no coat of arms) and laid faintly across the right
   of the card, under the text. Keyed by the law's flag column. */
const NATIONAL_FLAGS={
 de:'<svg viewBox="0 0 60 40" preserveAspectRatio="none" aria-hidden="true" focusable="false"><rect width="60" height="13.34" fill="#000000"/><rect y="13.33" width="60" height="13.34" fill="#dd0000"/><rect y="26.66" width="60" height="13.34" fill="#ffcc00"/></svg>',
 fr:'<svg viewBox="0 0 60 40" preserveAspectRatio="none" aria-hidden="true" focusable="false"><rect width="20" height="40" fill="#0055a4"/><rect x="20" width="20" height="40" fill="#ffffff"/><rect x="40" width="20" height="40" fill="#ef4135"/></svg>',
 ie:'<svg viewBox="0 0 60 40" preserveAspectRatio="none" aria-hidden="true" focusable="false"><rect width="20" height="40" fill="#169b62"/><rect x="20" width="20" height="40" fill="#ffffff"/><rect x="40" width="20" height="40" fill="#ff883e"/></svg>',
 nl:'<svg viewBox="0 0 60 40" preserveAspectRatio="none" aria-hidden="true" focusable="false"><rect width="60" height="13.34" fill="#ae1c28"/><rect y="13.33" width="60" height="13.34" fill="#ffffff"/><rect y="26.66" width="60" height="13.34" fill="#21468b"/></svg>',
 it:'<svg viewBox="0 0 60 40" preserveAspectRatio="none" aria-hidden="true" focusable="false"><rect width="20" height="40" fill="#009246"/><rect x="20" width="20" height="40" fill="#ffffff"/><rect x="40" width="20" height="40" fill="#ce2b37"/></svg>',
 es:'<svg viewBox="0 0 60 40" preserveAspectRatio="none" aria-hidden="true" focusable="false"><rect width="60" height="40" fill="#aa151b"/><rect y="10" width="60" height="20" fill="#f1bf00"/></svg>',
 be:'<svg viewBox="0 0 60 40" preserveAspectRatio="none" aria-hidden="true" focusable="false"><rect width="20" height="40" fill="#000000"/><rect x="20" width="20" height="40" fill="#fdda24"/><rect x="40" width="20" height="40" fill="#ef3340"/></svg>',
 at:'<svg viewBox="0 0 60 40" preserveAspectRatio="none" aria-hidden="true" focusable="false"><rect width="60" height="13.34" fill="#ed2939"/><rect y="13.33" width="60" height="13.34" fill="#ffffff"/><rect y="26.66" width="60" height="13.34" fill="#ed2939"/></svg>'
};
function renderLaws(){
  const grids={platform:document.getElementById('lawsPlatformGrid'),general:document.getElementById('lawsGeneralGrid'),national:document.getElementById('lawsNationalGrid')};
  Object.keys(LAW_DETAILS).filter(function(key){ return LAW_DETAILS[key]&&LAW_DETAILS[key].cardTitle; })
  .sort(function(a,b){ return (LAW_DETAILS[a].ord||99)-(LAW_DETAILS[b].ord||99); })
  .forEach(function(key){
    const d=LAW_DETAILS[key];
    const grid=grids[d.section]; if(!grid) return;
    const btn=d.basis?'<button class="btn law-filter" type="button" data-law-basis="'+d.basis+'">'+d.basisLabel+'</button>':'';
    const flag=(d.flag&&NATIONAL_FLAGS[d.flag])?'<span class="law-flag" aria-hidden="true">'+NATIONAL_FLAGS[d.flag]+'</span>':'';
    const tag=d.statusTag?'<span class="status-group"><span class="status law-status-tag">'+d.statusTag+'</span></span>':'';
    const art=document.createElement('article');
    art.className='law-card'+(d.vote?' has-tally':''); art.setAttribute('data-law',key); art.tabIndex=0; art.setAttribute('role','button'); art.setAttribute('aria-label',d.ariaLabel||'');
    art.innerHTML=flag+'<div class="card-top law-card-top"><h3>'+fmtDatesHTML(d.cardTitle)+'</h3>'+tag+'</div><p class="law-teaser">'+fmtDatesHTML(d.teaser)+'</p><p class="vote'+(d.vote?' vote-tally':'')+'">'+voteHTML(d)+'</p><div class="law-card-foot"><span class="read-more">'+d.readLabel+'</span>'+btn+'</div>';
    grid.appendChild(art);
  });
}
function renderCompanies(){
  const grid=document.getElementById('companySnapGrid'); if(!grid) return;
  Object.keys(COMPANY_DETAILS).forEach(function(key){
    const d=COMPANY_DETAILS[key]; if(!d||!d.snapshot) return;
    const art=document.createElement('article');
    art.className='snap'; art.setAttribute('data-company',key); art.tabIndex=0; art.setAttribute('role','button'); art.setAttribute('aria-label',d.ariaLabel||'');
    art.style.setProperty('--logo',"url('assets/logo-"+key+".png')");
    if(d.dashed) art.style.borderStyle='dashed';
    art.innerHTML='<span class="co-badge co-badge-lg"><img src="assets/logo-'+key+'.png" alt=""></span><div class="snap-body"><h3>'+d.name+'</h3><p>'+d.snapshot+'</p><p class="snap-foot"><span class="read-more">Company profile &rarr;</span></p></div>';
    grid.appendChild(art);
  });
}
/* EU organ cards on the Entities page, built from ORGAN_DETAILS. Each
   organ carries its own badge artwork, drawn from the symbol the body
   itself uses: the Berlaymont building for the Commission (its logo is
   built around the Berlaymont), the hemicycle for the Parliament (its
   logo is a stylised hemicycle), and a ring of member authorities around
   a shield for the EDPB, the board the national DPAs sit on. The badges
   are inline SVG, not company logos, so the cards carry no --logo wash. */
const ORGAN_BADGES={
 commission:'<svg viewBox="0 0 36 36" aria-hidden="true" focusable="false"><rect width="36" height="36" rx="7" fill="#003078"/><path d="M6.5 28.5h23" stroke="#ffcc00" stroke-width="1.7" stroke-linecap="round"/><path d="M9 28.5V15.2l4-2.6v15.9z" fill="#ffffff" opacity=".72"/><path d="M14.6 28.5V11.4c4.4-2.5 9.4-2.5 13.8 0v17.1z" fill="#ffffff"/><path d="M18.2 13.1v13.2M21.4 12.2v14.1M24.6 12.2v14.1" stroke="#003078" stroke-width="1.25"/></svg>',
 parliament:'<svg viewBox="0 0 36 36" aria-hidden="true" focusable="false"><rect width="36" height="36" rx="7" fill="#003078"/><g fill="none" stroke-linecap="round"><path d="M5.5 27.5a12.5 12.5 0 0 1 25 0" stroke="#ffcc00" stroke-width="2.6" stroke-dasharray="0.1 4.35"/><path d="M9.2 27.5a8.8 8.8 0 0 1 17.6 0" stroke="#ffffff" stroke-width="2.6" stroke-dasharray="0.1 4.1"/><path d="M13 27.5a5 5 0 0 1 10 0" stroke="#ffcc00" stroke-width="2.6" stroke-dasharray="0.1 3.9"/></g><path d="M4.5 29.8h27" stroke="#ffffff" stroke-width="1.6" stroke-linecap="round"/></svg>',
 edpb:'<svg viewBox="0 0 36 36" aria-hidden="true" focusable="false"><rect width="36" height="36" rx="7" fill="#003078"/><circle cx="18" cy="18" r="13.4" fill="none" stroke="#ffffff" stroke-width="2.3" stroke-dasharray="0.1 4.62" stroke-linecap="round"/><path d="M18 11.2l5.2 1.9v4.1c0 3.5-2.2 5.9-5.2 7.3-3-1.4-5.2-3.8-5.2-7.3v-4.1z" fill="#ffffff"/><path d="M18 14.1l.95 2.05 2.24.27-1.65 1.53.44 2.2L18 19.05l-1.98 1.1.44-2.2-1.65-1.53 2.24-.27z" fill="#003078"/></svg>'
};
const ORGAN_BADGE_SVG='<svg viewBox="0 0 36 36" aria-hidden="true" focusable="false"><rect width="36" height="36" rx="7" fill="#003078"/><defs><path id="organStar" d="M0-2.2l.52 1.49L2.09-.68.84.27l.45 1.51L0 .88l-1.29.9.45-1.51L-2.09-.68l1.57.03z"/></defs><g fill="#ffcc00"><use href="#organStar" transform="translate(18 7.5)"/><use href="#organStar" transform="translate(23.25 8.91)"/><use href="#organStar" transform="translate(27.09 12.75)"/><use href="#organStar" transform="translate(28.5 18)"/><use href="#organStar" transform="translate(27.09 23.25)"/><use href="#organStar" transform="translate(23.25 27.09)"/><use href="#organStar" transform="translate(18 28.5)"/><use href="#organStar" transform="translate(12.75 27.09)"/><use href="#organStar" transform="translate(8.91 23.25)"/><use href="#organStar" transform="translate(7.5 18)"/><use href="#organStar" transform="translate(8.91 12.75)"/><use href="#organStar" transform="translate(12.75 8.91)"/></g></svg>';
function renderOrgans(){
  const grid=document.getElementById('organSnapGrid'); if(!grid) return;
  Object.keys(ORGAN_DETAILS).forEach(function(key){
    const d=ORGAN_DETAILS[key]; if(!d||!d.snapshot) return;
    const art=document.createElement('article');
    art.className='snap snap-organ'; art.setAttribute('data-organ',key); art.tabIndex=0; art.setAttribute('role','button'); art.setAttribute('aria-label',d.ariaLabel||'');
    art.innerHTML='<span class="co-badge co-badge-lg organ-badge">'+(ORGAN_BADGES[key]||ORGAN_BADGE_SVG)+'</span><div class="snap-body"><h3>'+d.name+'</h3><p>'+d.snapshot+'</p><p class="snap-foot"><span class="read-more">Role in this context &rarr;</span></p></div>';
    grid.appendChild(art);
  });
}
function renderCoverage(){
  const hasBox=document.getElementById('coverageHasChips');
  if(hasBox){
    COUNTRIES.filter(function(c){ return c.hasCase; }).forEach(function(c){
      const n=Object.keys(CASE_META).filter(function(k){ return CASE_META[k].country===c.name; }).length;
      const b=document.createElement('button');
      b.type='button'; b.className='chip has chip-link'; b.setAttribute('data-country-filter',c.name);
      b.setAttribute('aria-label','Show cases linked to '+c.label.replace(/ \*$/,'')+' ('+n+' case'+(n===1?'':'s')+')');
      b.textContent=c.label;
      hasBox.appendChild(b);
    });
  }
  const noneBox=document.getElementById('coverageNoneChips');
  if(noneBox){
    COUNTRIES.filter(function(c){ return !c.hasCase; }).forEach(function(c){
      const s=document.createElement('span'); s.className='chip'; s.textContent=c.label; noneBox.appendChild(s);
    });
  }
}
/* "In the news" cards — built solely from the NEWS_ITEMS list at the top
   of this file. The preview image is an <img>, not a CSS background, for
   the same reason as the hero photo: the served build rewrites CSS url()s
   pointing at local files, while an <img> src is served as-is. */
function renderNews(){
  const grid=document.getElementById('newsGrid');
  if(!grid) return;
  grid.textContent='';
  NEWS_ITEMS.forEach(function(item){
    const a=document.createElement('a');
    a.className='news-card';
    a.href=item.url;
    a.target='_blank';
    a.rel='noopener';
    a.setAttribute('aria-label',item.title+' — '+item.source+', '+item.date+' (opens in a new tab)');
    const img=document.createElement('img');
    img.className='news-bg';
    img.src=item.image;
    img.alt='';
    img.setAttribute('aria-hidden','true');
    img.loading='lazy';
    a.appendChild(img);
    const body=document.createElement('div');
    body.className='news-body';
    const meta=document.createElement('p');
    meta.className='news-meta';
    const src=document.createElement('span');
    src.className='news-source';
    src.textContent=item.source;
    meta.appendChild(src);
    meta.appendChild(document.createTextNode(' · '));
    const dt=document.createElement('span');
    dt.innerHTML=fmtDatesHTML(item.date);
    meta.appendChild(dt);
    body.appendChild(meta);
    const h=document.createElement('h3');
    h.className='news-title';
    h.textContent=item.title;
    body.appendChild(h);
    if(item.summary){
      const sum=document.createElement('p');
      sum.className='news-summary';
      sum.textContent=item.summary;
      body.appendChild(sum);
    }
    const read=document.createElement('span');
    read.className='news-read';
    read.textContent='Read at source ↗';
    body.appendChild(read);
    a.appendChild(body);
    grid.appendChild(a);
  });
}
applySiteMeta();
renderLaws();
renderCompanies();
renderOrgans();
renderCoverage();
renderNews();
renderAll();
renderTable();
