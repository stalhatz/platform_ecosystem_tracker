// EU vs GAFAMN Tracker — app.js
// Extracted from the two former inline <script> blocks in index.html, in their original order; content is unchanged.
// This file lives in assets/ because the internal previewer serves only index.html plus files under assets/.
// Asset strings in the code below (e.g. "assets/logo-google.png") are resolved against index.html, not this file, so they keep their assets/ prefix.

/* ==========================================================================
   IN THE NEWS — EDIT THIS LIST TO ADD OR REPLACE A CARD
   --------------------------------------------------------------------------
   The "In the news" section on the Overview page (above "At a glance") is
   rendered from this one list — nothing else needs to change. Keep every
   item ever added in the list; renderNews() shows up to the six most
   recent, newest first, in two rows of three. Each entry is one card, with
   exactly seven fields:

     title   — the article headline, as published
     summary — two sentences under the title, in plain language
     source  — the publisher's name (reputable, English-language only)
     date    — publication date, written out, e.g. "8 December 2026"
     dateISO — the same date as "2026-12-08", for sorting newest first
     url     — the full article URL (copied verbatim, never shortened)
     image   — a LOCAL file in assets/, e.g. "assets/news-example.jpg"

   Rules for a new entry: a news story, not an opinion piece; a different
   story from the other cards; and the image must be the article's own
   preview/share image (its og:image), downloaded into assets/ first —
   never hotlink the publisher's image URL here.
   ========================================================================== */
let NEWS_ITEMS;
/* ==========================================================================
   SITE METADATA — the page's own metadata as a table. The <head> in
   index.html carries the same values for crawlers and no-JS readers;
   applySiteMeta() (called at the end of this file) writes these values
   into the live document, so this table is the one to edit — a rebuild
   copies it into the <head> markup. Per-record metadata does NOT live
   here: cases, laws, practices and companies each carry their own
   metadata in their own tables (CASES / CASE_TAGS, LAW_DETAILS,
   PRACTICE_DETAILS, COMPANY_DETAILS).
   ========================================================================== */
let SITE_META;
function applySiteMeta(){
  document.title=SITE_META.title;
  var description=SITE_META.description.replace(/— \d+ proceedings/,"— "+String(CASES.length)+" proceedings");
  var set=function(sel,val){ var el=document.querySelector(sel); if(el&&val) el.setAttribute("content",val); };
  var setText=function(id,val){ var el=document.getElementById(id); if(el&&val) el.textContent=val; };
  set('meta[name="description"]',description);
  set('meta[property="og:site_name"]',SITE_META.siteName);
  set('meta[property="og:title"]',SITE_META.ogTitle);
  set('meta[property="og:description"]',description.replace(/^Platform ecosystems regulation in the EU\. /,""));
  set('meta[property="og:url"]',SITE_META.url);
  set('meta[property="og:image"]',SITE_META.image);
  set('meta[property="og:image:alt"]',SITE_META.imageAlt);
  set('meta[name="twitter:title"]',SITE_META.ogTitle);
  set('meta[name="twitter:description"]',description.replace(/^Platform ecosystems regulation in the EU\. /,""));
  set('meta[name="twitter:image"]',SITE_META.image);
  set('meta[name="twitter:image:alt"]',SITE_META.imageAlt);
  setText("heroLastUpdated",SITE_META.lastUpdated);
  setText("aboutLastUpdated",SITE_META.lastUpdated);
  setText("footerLastUpdated",SITE_META.lastUpdated);
}
function fillDerivedStats(){
  var setText=function(id,val){ var el=document.getElementById(id); if(el) el.textContent=val; };
  var totalFines=FINES.reduce(function(sum,f){ return sum+liveAmt(f); },0);
  setText("heroTotalFines",fmtM(totalFines));
  setText("heroFineDecisions",String(FINES.length));
  setText("heroProceedings",String(CASES.length));
  setText("footerCoverageCount",String(CASES.length));
}
/* ==========================================================================
   CASES — the single case table: all 80 proceedings in one array, the
   first 40 the European Commission cases (enforcer "EC"), the next 40
   the national data-protection-authority cases (enforcer "DPA"). Each
   entry carries its card fields (co, sub / dpa, title, basis, legal,
   status, cls, dates, stake, desc, src, srcLabel) plus the merged
   columns enforcer, year, and — where the case has them — fineYear,
   country and detail (the case-specific modal prose).
   ========================================================================== */
let CASES;
/* Stage -> status colour class. The Stage value on each case (c.stage) is
   the source of truth for its first pill and its status tag; Investigating
   and Preliminary share the live colour, the other stages map one-to-one. */
const STATUS_TAG={"Investigating":"s-live","Preliminary":"s-live","Decided":"s-decided","Monitoring":"s-monitor","Closed":"s-closed","No proceeding":"s-none"};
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
/* Visible basis names. The stored value for the national-law cases stays
   "Other" — cases.json, case_tags.json, the filter values and the law
   record's basis column all join on it — but nothing on the page calls
   the category that: every label a reader sees (card foot, modal basis
   and tag, dropdown, chip, aria-labels) goes through basisLabel(). */
const BASIS_LABEL={"Other":"National law"};
function basisLabel(basis){ return BASIS_LABEL[basis]||basis; }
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

   TAGS      — the 48 normalised tags. Tag labels are sentence case:
               first letter capitalised, later ordinary words lowercase
               ('Under appeal', 'Dark patterns'), preserving acronyms
               and established stylings (DMA, DSA, GDPR, AI, FRAND,
               ePrivacy) and proper nouns (company names, NVIDIA). No
               tag label contains '/': paired concepts are joined with
               'and' or 'or' ('Tying and bundling', 'Unfair or FRAND
               terms'). There is one 'Merger' row, kind 'basis / topic',
               matching the basis name. The twelve conduct practices
               are tags too, kind 'practice': a practice's cases are
               exactly the CASE_TAGS rows carrying its tag, and
               practices.json carries only the tag's name (its 'tag'
               column) — never a duplicated list of cases. Practice
               card titles are separate copy and may still contain '/'
               even where the practice's tag does not.
   CASE_TAGS — case_tags join table: 'Company|Title' -> the case's tags
               for all 80 cases. To change a case's tags — including
               which practices it belongs to — edit its row here.
   The per-case metadata that was likewise parsed at runtime — year
               (the single chart year), country (from the authority
               field) and fineYear (the year of the fine decision this
               card represents, where it is one of the 40 in FINES) —
               now lives as columns on each CASES entry itself.
   tagsFor() / yearsFor() / countryFor() below read these tables
   only: CASE_TAGS is the sole source for a case's tags, and the
   CASES entry is the sole source for its year, fineYear and country.
   ========================================================================== */
const TAGS=[
 {name:"Antitrust",kind:"basis"},
 {name:"DMA",kind:"basis"},
 {name:"DSA",kind:"basis"},
 {name:"GDPR",kind:"basis"},
 {name:"ePrivacy",kind:"basis"},
 {name:"Other",kind:"basis"},
 {name:"Merger",kind:"basis / topic"},
 {name:"Amazon",kind:"company"},
 {name:"Apple",kind:"company"},
 {name:"Google",kind:"company"},
 {name:"Meta",kind:"company"},
 {name:"Microsoft",kind:"company"},
 {name:"NVIDIA",kind:"company"},
 {name:"Investigating",kind:"status"},
 {name:"Preliminary",kind:"status"},
 {name:"Decided",kind:"status"},
 {name:"Monitoring",kind:"status"},
 {name:"Closed",kind:"status"},
 {name:"No proceeding",kind:"status"},
 {name:"Under appeal",kind:"status"},
 {name:"Annulled",kind:"status"},
 {name:"Final",kind:"status"},
 {name:"Advertising",kind:"topic"},
 {name:"AI",kind:"topic"},
 {name:"Anti-steering",kind:"practice"},
 {name:"Business-user data use",kind:"practice"},
 {name:"Cloud",kind:"topic"},
 {name:"Consent",kind:"topic"},
 {name:"Consent-or-pay",kind:"practice"},
 {name:"Cookies",kind:"topic"},
 {name:"Dark patterns",kind:"practice"},
 {name:"Data access",kind:"topic"},
 {name:"Data sharing",kind:"topic"},
 {name:"Data transfers",kind:"topic"},
 {name:"Elections and scams",kind:"topic"},
 {name:"Employee monitoring",kind:"topic"},
 {name:"Exclusive dealing and defaults",kind:"practice"},
 {name:"Gatekeeper designation",kind:"topic"},
 {name:"Location data",kind:"topic"},
 {name:"Minors",kind:"topic"},
 {name:"Nascent-rival acquisitions",kind:"practice"},
 {name:"Parity and price control",kind:"practice"},
 {name:"Refusal of interoperability or access",kind:"practice"},
 {name:"Self-preferencing",kind:"practice"},
 {name:"Specification",kind:"topic"},
 {name:"Switching and multi-homing restrictions",kind:"practice"},
 {name:"Tying and bundling",kind:"practice"},
 {name:"Unfair or FRAND terms",kind:"practice"},
];
let CASE_TAGS;

function tagsFor(c){
  const explicit=CASE_TAGS[c.co+'|'+c.title];
  return explicit?explicit.slice():[];
}
function yearsFor(c){
  return c.year?[c.year]:[];
}
const CO_LOGO={Google:"google",Apple:"apple",Meta:"meta",Amazon:"amazon",Microsoft:"microsoft",NVIDIA:"nvidia"};
/* The two pill kinds, rendered in one place so every surface that shows
   a status — case cards, case modals, and the About "What the status
   pills mean" tables — shows the identical pill. A Stage pill is filled
   with its status colour class from STATUS_TAG (the stage -> class map
   above; a case's own cls column is only a fallback for a stage missing
   from that map). An Outcome pill is the quieter outline form
   (.status-sub). `hidden` marks the pill aria-hidden where a surrounding
   group already carries the full status as its accessible name (the card
   / modal pill group); standalone pills (the About tables) stay readable. */
function stagePillHTML(stage,opts){
  opts=opts||{};
  const cls=STATUS_TAG[stage]||opts.cls||'';
  return '<span class="status '+cls+'"'+(opts.hidden?' aria-hidden="true"':'')+'>'+stage+'</span>';
}
function outcomePillHTML(outcome,opts){
  opts=opts||{};
  return '<span class="status status-sub"'+(opts.hidden?' aria-hidden="true"':'')+'>'+outcome+'</span>';
}
/* Two pills at most, in hierarchy: the case's Stage (c.stage, always
   present) in the status colour, then — only when the case has one — its
   Outcome (c.outcome) as a quieter second pill. No price, fine amount or
   court name ever appears in a pill: those stay in the modal's facts and
   prose. The full status text (c.status) is kept as the group's accessible
   name, and the modal's Status facts row still uses the full unsplit
   string. */
function statusPillsHTML(c){
  if(!c || typeof c!=='object'){
    /* Legacy string call: render it as a single pill, never split it. */
    const s=String(c||'');
    return '<span class="status-group"><span class="status'+(s.length>28?' status-long':'')+'">'+s+'</span></span>';
  }
  const full=String(c.status||'');
  const stage=String(c.stage||'');
  const outcome=c.outcome?String(c.outcome):'';
  let h='<span class="status-group" role="img" aria-label="'+full.replace(/"/g,'&quot;')+'">'+stagePillHTML(stage,{cls:c.cls,hidden:true});
  if(outcome) h+=outcomePillHTML(outcome,{hidden:true});
  return h+'</span>';
}
/* About "What the status pills mean": the tables' pill cells are empty in
   index.html and are filled here with the pills themselves, in definition
   order, paired by position with the static meaning beside each cell.
   Stage labels and colour classes come from STATUS_TAG; Outcome labels
   are the status vocabulary in TAGS that are not stages (TAGS lists the
   stages first, then the outcomes, in the tables' order). Nothing about
   a pill — label, class or markup — is copied into the About markup, so
   renaming a status or recolouring its class updates the tables and the
   cards together. Runs at once: the definitions are static in this file,
   so the tables do not wait on the data-table fetches below. */
function renderAboutStatusPills(){
  const stages=Object.keys(STATUS_TAG);
  document.querySelectorAll('[data-stage-pill]').forEach(function(cell,i){
    if(stages[i]) cell.innerHTML=stagePillHTML(stages[i]);
  });
  const outcomes=TAGS.filter(function(t){ return t.kind==='status'&&!(t.name in STATUS_TAG); }).map(function(t){ return t.name; });
  document.querySelectorAll('[data-outcome-pill]').forEach(function(cell,i){
    if(outcomes[i]) cell.innerHTML=outcomePillHTML(outcomes[i]);
  });
}
renderAboutStatusPills();
const CARD_REGISTRY=[];
function countryFor(c){
  return c.country||'';
}
function card(c){
  const idx=CARD_REGISTRY.length; CARD_REGISTRY.push(c);
  const tags=tagsFor(c), years=yearsFor(c);
  const country=countryFor(c);
  const actors=actorsForCase(c);
  const actorNames=actors.map(function(a){ const d=CIVIL_DETAILS[a.actor]; return (d?d.name:a.actor)+' '+a.role; }).join(' ');
  const search=(c.co+' '+(c.sub||'')+' '+(c.dpa||'')+' '+c.title+' '+c.legal+' '+c.desc+' '+c.stake+' '+basisLabel(c.basis)+' '+tags.join(' ')+' '+actorNames).toLowerCase();
  const firstYear=years.length?years[0]:'';
  const logo=CO_LOGO[c.co]||'google';
  const fineYear = c.fineYear || '';
  /* Stretched-link card: the article itself is not interactive. The title
     is a real button whose ::after (see .card-open in styles.css) stretches
     over the whole card, so a click anywhere on the card opens the modal,
     while any inner link sits above that layer as its own tab stop. Case
     cards carry no inner link — their tag chips live in the modal — but
     they use the same pattern as the law and practice cards. */
  return `<article class="card" style="--logo:url('logo-${logo}.png')" data-card-idx="${idx}" data-co="${c.co}" data-basis="${c.basis}" data-enforcer="${c.enforcer||''}" data-stage="${c.stage||''}" data-outcome="${c.outcome||''}" data-country="${country}" data-actors="${actors.map(a=>a.actor).join('|')}" data-tags="${tags.join('|')}" data-years="${years.join(',')}" data-fineyear="${fineYear}" data-search="${search}">
    <div class="card-top"><div class="card-id"><span class="co-badge"><img src="assets/logo-${logo}.png" alt=""></span><div class="company">${c.co}</div></div>${statusPillsHTML(c)}</div>
    <h3><button type="button" class="card-open" data-details="${idx}" aria-label="Open the full story: ${c.co} — ${c.title}">${c.title}</button></h3>
    <p class="card-teaser">${c.desc}</p>
    <div class="card-foot"><span class="basis-line">${basisLabel(c.basis)}${firstYear?' &middot; '+firstYear:''}</span><span class="read-more">Read the case &rarr;</span></div>
  </article>`;
}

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
let modalOpenState=null; /* {type:'case',idx} | {type:'law'|'practice'|'company'|'organ'|'civil',key} | null */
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
  const key=BASIS_KEY[c.basis]||"other";
  const detailText=c.detail||'';
  const lawProse=detailText?enrichHTML(detailText):'';
  var _modalEl=document.querySelector('.modal'); if(_modalEl) _modalEl.style.setProperty('--modal-logo',"url('logo-"+(CO_LOGO[c.co]||'google')+".png')");
  setModalFlag(null);
  document.getElementById('modalBody').innerHTML=
    '<div class="company" style="display:flex;align-items:center;gap:10px"><span class="co-badge"><img src="assets/logo-'+(CO_LOGO[c.co]||'google')+'.png" alt=""></span><span>'+c.co+(c.sub?' &middot; '+c.sub:'')+'</span></div>'+
    '<div style="margin-top:8px">'+statusPillsHTML(c)+'</div>'+
    '<h3 id="modalTitle">'+enrichHTML(c.title)+'</h3>'+
    '<p class="modal-lead">'+enrichHTML(ensurePeriod(c.desc))+'<sup class="ref-mark">1</sup></p>'+
    (lawProse?'<p class="modal-prose">'+lawProse+'</p>':'')+
    '<dl class="facts-grid"><dt>Basis</dt><dd>'+lawRefBtn(basisLabel(c.basis),key)+'</dd><dt>Provision</dt><dd>'+lawRefBtn(c.legal,key)+'</dd>'+(c.dpa?'<dt>Authority</dt><dd>'+c.dpa+'</dd>':'')+'<dt>Status</dt><dd>'+c.status+'</dd><dt>Dates</dt><dd>'+fmtDatesHTML(c.dates)+'</dd><dt>At stake</dt><dd>'+fmtDatesHTML(c.stake)+'</dd></dl>'+
    casePracticesHTML(tags)+
    caseActorsHTML(c)+
    '<div class="tags" style="margin:12px 0 0">'+tags.map(t=>'<button type="button" class="tagbtn" data-tag="'+t+'">'+basisLabel(t)+'</button>').join('')+'</div>'+
    modalRefsHTML(['Case source: <a href="'+c.src+'" target="_blank" rel="noopener">'+c.srcLabel+'</a>'],null,null);
  modalOpenState={type:'case',idx:idx};
  showModalDOM();
  if(!opts.fromPop){ _pushState({view:currentView,modal:{type:'case',idx:idx}}); countDetailPage('/case/'+audienceSlug(c.co+' '+c.title),c.co+': '+c.title); }
}
const q=document.getElementById('q'), coSel=document.getElementById('company'), basisSel=document.getElementById('basis'), yearSel=document.getElementById('year'), enforcerSel=document.getElementById('enforcer'), statusSel=document.getElementById('statusSelect'), tagSel=document.getElementById('tagSelect'), countEl=document.getElementById('count');
/* The basis filter order as shown in the dropdown. Kept as its own list:
   it matches neither the LAW_DETAILS order nor first appearance in CASES,
   and the dropdown order must not change. */
const BASIS_FILTER_ORDER=["DMA","DSA","Antitrust","Merger","GDPR","ePrivacy","Other"];
/* Enforcer option values are the enforcer codes the cards and charts
   carry; the labels are the names the dropdown and chips show. */
const ENFORCER_FILTER_OPTIONS=[["EC","Commission"],["DPA","Data Protection Authorities"]];
/* Fill the filter dropdowns on load: index.html keeps only the
   placeholder ("All …" / "Add a … filter…") option in each select.
   Company options are the distinct co values in CASES, in
   first-appearance order (Google, Apple, Meta, Amazon, Microsoft,
   NVIDIA); basis options come from BASIS_FILTER_ORDER; year options
   are the distinct decision years in CASES, newest first. Status
   options keep their fixed definition order — the stages from
   STATUS_TAG, then the outcomes from the status vocabulary in
   TAGS — grouped under Stage / Outcome headings. Tag options are
   only the topic and practice tags: company, basis and status
   tags already have their own controls above, so offering them
   here too would duplicate three dimensions in a fourth list.
   (The full tag vocabulary still shows in case modals and still
   feeds search; a modal tag button routes to whichever control
   owns that tag — see toggleFilterForTag.) Tag options are
   ordered once, by their unfiltered count, and keep that order
   while their counts cross-filter, so the list does not
   reshuffle under the reader. Each option's bare label is kept in
   dataset.label: the visible text gains a cross-filtered count in
   updateFilterOptionCounts(), recomputed on every apply() and never
   stored. Options are built once and afterwards only mutated in
   place — text and disabled — so updating counts can never lose
   focus or reset a select the reader is interacting with. */
function addFilterOption(sel,value,label){
  const o=document.createElement('option');
  o.value=value; o.textContent=label; o.dataset.label=label;
  sel.appendChild(o);
  return o;
}
function fillFilterDropdowns(){
  [coSel,basisSel,yearSel,enforcerSel].forEach(sel=>{ sel.options[0].dataset.label=sel.options[0].textContent; });
  const companies=[];
  CASES.forEach(c=>{ if(!companies.includes(c.co)) companies.push(c.co); });
  companies.forEach(name=>addFilterOption(coSel,name,name));
  BASIS_FILTER_ORDER.forEach(name=>addFilterOption(basisSel,name,basisLabel(name)));
  const years=[];
  CASES.forEach(c=>{ if(c.year&&!years.includes(String(c.year))) years.push(String(c.year)); });
  years.sort((a,b)=>Number(b)-Number(a)).forEach(year=>addFilterOption(yearSel,year,year));
  ENFORCER_FILTER_OPTIONS.forEach(pair=>addFilterOption(enforcerSel,pair[0],pair[1]));
  const stageGroup=document.createElement('optgroup'); stageGroup.label='Stage'; statusSel.appendChild(stageGroup);
  Object.keys(STATUS_TAG).forEach(name=>addFilterOption(stageGroup,name,name));
  const outcomeGroup=document.createElement('optgroup'); outcomeGroup.label='Outcome'; statusSel.appendChild(outcomeGroup);
  TAGS.filter(t=>t.kind==='status'&&!(t.name in STATUS_TAG)).forEach(t=>addFilterOption(outcomeGroup,t.name,t.name));
  const tagCounts={};
  document.querySelectorAll('.card').forEach(el=>{ (el.dataset.tags||"").split('|').filter(Boolean).forEach(t=>{tagCounts[t]=(tagCounts[t]||0)+1;}); });
  TAGS.filter(t=>t.kind==='topic'||t.kind==='practice').map(t=>t.name)
    .sort((a,b)=>(tagCounts[b]||0)-(tagCounts[a]||0)||a.localeCompare(b))
    .forEach(t=>addFilterOption(tagSel,t,t));
}
const selectedTags=new Set();
/* Status is add-multiple like Tag: each chosen stage or outcome
   narrows further (AND), so Decided + Under appeal means decided
   cases whose outcome is under appeal. Matching reads the case's
   stage / outcome columns (mirrored onto the card as data-stage /
   data-outcome), never its tags. */
const selectedStatuses=new Set();
/* Year and enforcer are single variables shared by the Overview
   charts (year bars, legend toggle buttons) and the Cases dropdowns:
   whichever control sets them, the other shows the same state, and
   the chips name it. Clicking a year bar never sets the enforcer:
   a year bar always means the whole year, EC + DPA together. */
let selectedYear=null;
let selectedEnforcer=null; /* null | "EC" | "DPA" — null means all enforcers. */
let coverageCountry=null;
/* The civil-society filter: the key of the organisation whose cases are
   shown, set by its card's / modal's "Show N cases" pill and named by
   its chip. There is no dropdown for it — the Entities cards are its
   control — so the chip is where the state stays visible and removable
   on Cases, exactly as the DPA country filter works. */
let selectedActor=null;
/* Mirror selectedYear / selectedEnforcer into their dropdowns. A
   chart year with no case in that year would have no option, so one
   is inserted (in newest-first position) rather than letting the
   dropdown fall back to "All years" while the chip says otherwise.
   The value is only assigned when it actually differs, so a reader
   interacting with the dropdown is never disturbed. */
function syncYearEnforcerDropdowns(){
  const yearValue=selectedYear?String(selectedYear):'';
  if(yearValue&&!Array.from(yearSel.options).some(o=>o.value===yearValue)){
    const o=document.createElement('option');
    o.value=yearValue; o.textContent=yearValue; o.dataset.label=yearValue;
    const before=Array.from(yearSel.options).find(x=>x.value&&Number(x.value)<Number(yearValue));
    yearSel.insertBefore(o,before||null);
  }
  if(yearSel.value!==yearValue) yearSel.value=yearValue;
  const enforcerValue=selectedEnforcer||'';
  if(enforcerSel.value!==enforcerValue) enforcerSel.value=enforcerValue;
}
/* Cross-filtered option counts, the dropdown counterpart of the two
   charts filtering each other: every option shows how many cases it
   would leave under all OTHER active filters — search text, active
   tags and the country filter included — so the reader can see what
   a choice does before making it. The "All …" option shows that
   same other-filters total. A zero-count option is disabled, not
   hidden, so the shape of the data stays visible; the currently
   selected value and the "All …" escape hatch are always enabled,
   so no combination can trap the reader. Tag and Status counts
   include the already-selected tags / statuses, i.e. they count
   the cases adding that tag or status would leave; a selected
   option is hidden, as before. Every other control's counts
   include the active statuses, because 'status' is one of the
   ok dimensions each count is taken against.
   cardFlags is apply()'s per-card record of which filter dimensions
   each card passes. */
function updateFilterOptionCounts(cardFlags){
  const dimensions=[
    {key:'company',sel:coSel,selected:coSel.value,valueOf:el=>el.dataset.co},
    {key:'basis',sel:basisSel,selected:basisSel.value,valueOf:el=>el.dataset.basis},
    {key:'year',sel:yearSel,selected:selectedYear?String(selectedYear):'',valueOf:el=>(el.dataset.years||'').split(',')[0]},
    {key:'enforcer',sel:enforcerSel,selected:selectedEnforcer||'',valueOf:el=>el.dataset.enforcer}
  ];
  dimensions.forEach(dim=>{
    let total=0;
    const counts={};
    cardFlags.forEach(f=>{
      const othersOk=Object.keys(f.ok).every(k=>k===dim.key||f.ok[k]);
      if(!othersOk) return;
      total++;
      const v=dim.valueOf(f.el);
      if(v) counts[v]=(counts[v]||0)+1;
    });
    Array.from(dim.sel.options).forEach(o=>{
      if(!o.value){ o.textContent=o.dataset.label+' ('+total+')'; o.disabled=false; return; }
      const n=counts[o.value]||0;
      o.textContent=o.dataset.label+' ('+n+')';
      o.disabled=n===0&&o.value!==dim.selected;
    });
  });
  const tagCounts={};
  cardFlags.forEach(f=>{
    if(!Object.keys(f.ok).every(k=>f.ok[k])) return;
    f.tags.forEach(t=>{ tagCounts[t]=(tagCounts[t]||0)+1; });
  });
  Array.from(tagSel.options).forEach(o=>{
    if(!o.value) return; /* the "Add a tag filter…" placeholder */
    const n=tagCounts[o.value]||0;
    o.textContent=o.dataset.label+' ('+n+')';
    o.hidden=selectedTags.has(o.value);
    o.disabled=o.hidden||n===0;
  });
  const statusCounts={};
  cardFlags.forEach(f=>{
    if(!Object.keys(f.ok).every(k=>f.ok[k])) return;
    [f.el.dataset.stage,f.el.dataset.outcome].forEach(v=>{ if(v) statusCounts[v]=(statusCounts[v]||0)+1; });
  });
  Array.from(statusSel.options).forEach(o=>{
    if(!o.value) return; /* the "Add a status filter…" placeholder */
    const n=statusCounts[o.value]||0;
    o.textContent=o.dataset.label+' ('+n+')';
    o.hidden=selectedStatuses.has(o.value);
    o.disabled=o.hidden||n===0;
  });
}
function renderActiveFilters(){
  const parts=[];
  selectedStatuses.forEach(t=>{ parts.push({kind:'status',val:t,label:'Status: '+t}); });
  selectedTags.forEach(t=>{ parts.push({kind:'tag',val:t,label:'Tag: '+t}); });
  if(selectedYear) parts.push({kind:'year',val:String(selectedYear),label:'Year: '+selectedYear});
  if(selectedEnforcer) parts.push({kind:'enforcer',val:selectedEnforcer,label:'Enforcer: '+(selectedEnforcer==='EC'?'Commission':'Data Protection Authorities')});
  if(coverageCountry) parts.push({kind:'country',val:coverageCountry,label:'Country: '+coverageCountry});
  if(selectedActor) parts.push({kind:'actor',val:selectedActor,label:'Civil society: '+((CIVIL_DETAILS[selectedActor]||{}).name||selectedActor)});
  if(coSel.value) parts.push({kind:'company',val:coSel.value,label:'Company: '+coSel.value});
  if(basisSel.value) parts.push({kind:'basis',val:basisSel.value,label:'Basis: '+basisLabel(basisSel.value)});
  const box=document.getElementById('activeFilters');
  /* The "Active filters" label is static markup above the chips; with
     no chips the area says so in one word (search text is not a chip,
     so it is named when it is the only thing filtering). Reset in the
     panel footer is the one clear-everything control, shown only
     while something — chips or search text — is actually filtering. */
  const resetBtn=document.getElementById('reset');
  if(resetBtn) resetBtn.hidden=!(parts.length||q.value.trim());
  if(!parts.length){ box.innerHTML='<span class="no-filters">'+(q.value.trim()?'None besides search':'None')+'</span>'; return; }
  box.innerHTML=parts.map(p=>'<span class="filter-chip">'+p.label+'<button type="button" data-clear-kind="'+p.kind+'" data-clear-val="'+p.val+'" aria-label="Remove filter '+p.label+'">×</button></span>').join('');
}
/* A modal tag button is active while its owning control holds that
   value: company tags mirror the Company dropdown, basis tags the
   Basis dropdown, status tags the Status set, and topic / practice
   tags the Tag set. */
function tagKind(name){
  const row=TAGS.find(t=>t.name===name);
  return row?row.kind:'';
}
function syncTagButtons(){
  document.querySelectorAll('.tagbtn').forEach(b=>{
    const t=b.dataset.tag, kind=tagKind(t);
    const active=kind==='company'?coSel.value===t
      :(kind==='basis'||kind==='basis / topic')?basisSel.value===t
      :kind==='status'?selectedStatuses.has(t)
      :selectedTags.has(t);
    b.classList.toggle('active',active);
  });
}
/* The Overview selection bar under the charts: it appears while a
   Ctrl+Click / long-press chart selection is active, names what is selected, and
   offers the deliberate jump (View cases) and the way out (Clear) —
   so a selection built up on Overview is never a dead end. Only the
   chart dimensions (year / enforcer / company) drive it. */
/* The legend toggle buttons mirror selectedEnforcer: exactly one can be on at
   a time, both off means all enforcers. aria-pressed drives the filled
   selected styling in styles.css. */
function syncLegendButtons(){
  document.querySelectorAll('.legend-btn[data-enforcer]').forEach(b=>{
    b.setAttribute('aria-pressed', selectedEnforcer===b.dataset.enforcer ? 'true' : 'false');
  });
}
/* The DPA country pills on Entities mirror coverageCountry the same
   way: the active country's pill stays filled (aria-pressed drives the
   styling in styles.css) until the filter is cleared. Clicking a pill
   still just sets the filter and jumps to Cases — it never toggles. */
function syncCountryButtons(){
  document.querySelectorAll('[data-country-filter]').forEach(b=>{
    b.setAttribute('aria-pressed', coverageCountry===b.dataset.countryFilter ? 'true' : 'false');
  });
}
function updateChartSelectionBar(){
  const bar=document.getElementById('chartSelection');
  if(!bar) return;
  const parts=[];
  if(selectedYear) parts.push(String(selectedYear));
  if(selectedEnforcer) parts.push(selectedEnforcer==='EC'?'European Commission only':'Data Protection Authorities only');
  if(coSel.value) parts.push(coSel.value);
  if(!parts.length){ bar.hidden=true; return; }
  bar.hidden=false;
  const txt=document.getElementById('chartSelectionText');
  if(txt) txt.textContent='Selected: '+parts.join(' + ');
}
function apply(){
  syncYearEnforcerDropdowns();
  const query=q.value.trim().toLowerCase(), co=coSel.value, basis=basisSel.value;
  let n=0;
  /* Per card, which filter dimensions it passes. The conjunction
     decides visibility; the individual flags feed the cross-filtered
     dropdown counts, each dimension counted against all the others.
     The enforcer filter is independent of the year: it keeps just
     that enforcer's cards, in any year. */
  const cardFlags=[];
  document.querySelectorAll('.card').forEach(el=>{
    const cardTags=(el.dataset.tags||"").split('|').filter(Boolean);
    const cardYears=(el.dataset.years||"").split(',');
    const ok={
      search:!query||el.dataset.search.includes(query),
      company:!co||el.dataset.co===co,
      basis:!basis||el.dataset.basis===basis,
      tags:selectedTags.size===0||Array.from(selectedTags).every(t=>cardTags.includes(t)),
      status:selectedStatuses.size===0||Array.from(selectedStatuses).every(t=>el.dataset.stage===t||el.dataset.outcome===t),
      year:!selectedYear||cardYears.includes(String(selectedYear)),
      enforcer:!selectedEnforcer||el.dataset.enforcer===selectedEnforcer,
      country:!coverageCountry||el.dataset.country===coverageCountry,
      actor:!selectedActor||(el.dataset.actors||"").split('|').includes(selectedActor)
    };
    const show=Object.keys(ok).every(k=>ok[k]);
    el.classList.toggle('hidden',!show); if(show)n++;
    cardFlags.push({el:el,ok:ok,tags:cardTags});
  });
  updateFilterOptionCounts(cardFlags);
  /* A group heading (Commission / national DPAs) is only shown while its
     grid still has at least one card matching the active filters. */
  const commN=document.querySelectorAll('#commissionGrid .card:not(.hidden)').length;
  const dpaN=document.querySelectorAll('#dpaGrid .card:not(.hidden)').length;
  const chEl=document.getElementById('commissionHeading'); if(chEl) chEl.classList.toggle('hidden',commN===0);
  const dhEl=document.getElementById('dpaHeading'); if(dhEl) dhEl.classList.toggle('hidden',dpaN===0);
  /* The one result count, in the filter panel footer: N and the
     total both computed from the rendered cases at render time. */
  const totalCases=document.querySelectorAll('.card').length;
  countEl.innerHTML='<strong>'+n+'</strong> of '+totalCases+' cases';
  const es=document.getElementById('emptyState'); if(es) es.classList.toggle('hidden', n!==0);
  renderActiveFilters(); syncTagButtons(); updateChartSelectionBar(); syncLegendButtons(); syncCountryButtons();
  if(window.__refreshChartSelection) window.__refreshChartSelection();
}
/* Modal tag buttons route to the control that owns the tag, so the
   chip always names that control: a company tag toggles the Company
   dropdown, a basis tag the Basis dropdown, a status tag the Status
   set, and a topic / practice tag the Tag set. Toggling the value
   a single-select control already holds clears it. */
function toggleFilterForTag(t){
  const kind=tagKind(t);
  if(kind==='company') coSel.value=(coSel.value===t?'':t);
  else if(kind==='basis'||kind==='basis / topic') basisSel.value=(basisSel.value===t?'':t);
  else if(kind==='status'){ if(selectedStatuses.has(t)) selectedStatuses.delete(t); else selectedStatuses.add(t); }
  else { if(selectedTags.has(t)) selectedTags.delete(t); else selectedTags.add(t); }
  apply();
}
function clearAll(){
  q.value=''; coSel.value=''; basisSel.value=''; selectedTags.clear(); selectedStatuses.clear(); selectedYear=null; selectedEnforcer=null; coverageCountry=null; selectedActor=null;
  apply();
}
/* Reset and the empty-state clear both hide the button that was just
   activated, which would drop keyboard focus to <body>; land it on
   the result count instead, so the new "80 of 80 cases" is where
   focus — and a screen reader — ends up. */
function clearAllAndFocusCount(){ clearAll(); countEl.focus({preventScroll:true}); }
/* Follow a law reference to its legislation card: switch to Legislation, highlight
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
/* Follow a practice link from a case modal to that practice: switch to the
   Practices view without pushing an intermediate history entry, then open
   the practice modal, which pushes its own entry on top of the case
   modal's — so Back (and the modal's x, which steps back through the same
   entry) returns to the case modal, not to the page underneath. Unlike
   goToLaw, the case modal's entry is kept, not replaced. */
function goToPractice(key){
  if(currentView!=='practices') showView('practices',{fromPop:true,noScroll:true,keepModal:true});
  if(typeof openPracticeModal==='function') openPracticeModal(key);
}
/* Follow a civil-society link from a case modal to that organisation:
   switch to the Entities view without pushing an intermediate history
   entry, then open the organisation modal on top of the case modal's
   entry — the goToPractice scheme — so Back returns to the case. */
function goToCivil(key){
  if(currentView!=='companies') showView('companies',{fromPop:true,noScroll:true,keepModal:true});
  if(typeof openCivilModal==='function') openCivilModal(key);
}
document.addEventListener('click',e=>{
  const pl=e.target.closest('[data-practice-link]');
  if(pl){ e.preventDefault(); goToPractice(pl.dataset.practiceLink); return; }
  const al=e.target.closest('[data-civil-link]');
  if(al){ e.preventDefault(); goToCivil(al.dataset.civilLink); return; }
  const cf=e.target.closest('[data-country-filter]');
  if(cf){ coverageCountry=cf.dataset.countryFilter; apply(); landOnFilteredCases(); return; }
  const lr=e.target.closest('[data-law-link]');
  if(lr){ e.preventDefault(); e.stopPropagation(); goToLaw(lr.dataset.lawLink); return; }
  const db=e.target.closest('[data-details]');
  if(db){ openCardModal(Number(db.dataset.details)); return; }
  const cardEl=e.target.closest('.card[data-card-idx]');
  if(cardEl && !e.target.closest('a,button')){ openCardModal(Number(cardEl.dataset.cardIdx)); return; }
  /* A tag button in a case modal filters Cases and jumps there, replacing
     the modal's history entry: the "Show N cases" landing — first results
     heading at ≤1024px, plain view change with no scroll above it. */
  const tb=e.target.closest('.tagbtn');
  if(tb && tb.dataset.tag){ const inModal=!!tb.closest('#modalOverlay'); toggleFilterForTag(tb.dataset.tag); if(inModal){ hideModalDOM(); showCasesResults(true); } return; }
  /* Law "Show N cases" buttons: reset every other filter first — search,
     company, tags, statuses, country and the year / enforcer
     selections —
     so Cases shows exactly the N cases on that basis, as the company
     buttons below do. */
  const lf=e.target.closest('.law-filter');
  if(lf){ e.stopPropagation(); const wasModal=!!modalOpenState; if(wasModal) hideModalDOM(); q.value=''; coSel.value=''; selectedTags.clear(); selectedStatuses.clear(); selectedYear=null; selectedEnforcer=null; coverageCountry=null; selectedActor=null; basisSel.value=lf.dataset.lawBasis; apply(); showCasesResults(wasModal); return; }
  /* Practice "Show N cases" buttons (on the practice card and in its
     modal) use the same filter-and-switch scheme as the law buttons,
     likewise resetting every other filter so Cases shows exactly the
     N cases carrying the practice tag. The practice tag becomes the one
     selected tag — set, never toggled, so the button cannot switch its
     own filter off — and from the modal the Cases view replaces the
     modal's history entry, exactly as a tag button inside a case modal
     does, so Back returns to the Practices view. */
  const pf=e.target.closest('.practice-filter');
  if(pf){ e.stopPropagation(); const wasModal=!!modalOpenState; if(wasModal) hideModalDOM(); q.value=''; coSel.value=''; basisSel.value=''; selectedYear=null; selectedEnforcer=null; coverageCountry=null; selectedActor=null; selectedTags.clear(); selectedStatuses.clear(); selectedTags.add(pf.dataset.practiceTag); apply(); showCasesResults(wasModal); return; }
  /* Company "Show N cases" buttons on the Entities cards: the same
     filter-and-switch scheme, with every other filter reset first —
     search, tags, statuses, legal basis, country and the year /
     enforcer
     selections — so Cases shows exactly that company's cases. The
     company itself goes into the existing company filter control, so
     the state stays visible and removable through the normal chips
     and dropdown. Set, never toggled. */
  const cof=e.target.closest('.company-filter');
  if(cof){ e.stopPropagation(); q.value=''; basisSel.value=''; selectedTags.clear(); selectedStatuses.clear(); selectedYear=null; selectedEnforcer=null; coverageCountry=null; selectedActor=null; coSel.value=cof.dataset.companyFilter; apply(); showCasesResults(false); return; }
  /* Civil-society "Show N cases" buttons (on the organisation card and
     in its modal): the same filter-and-switch scheme, resetting every
     other filter so Cases shows exactly the N proceedings the
     organisation has a named role in. The organisation becomes the
     selectedActor filter — set, never toggled — named by its chip;
     from the modal the Cases view replaces the modal's history entry,
     as the practice buttons do. */
  const af=e.target.closest('.civil-filter');
  if(af){ e.stopPropagation(); const wasModal=!!modalOpenState; if(wasModal) hideModalDOM(); q.value=''; coSel.value=''; basisSel.value=''; selectedTags.clear(); selectedStatuses.clear(); selectedYear=null; selectedEnforcer=null; coverageCountry=null; selectedActor=af.dataset.civilFilter; apply(); showCasesResults(wasModal); return; }
  const cb=e.target.closest('[data-clear-kind]');
  if(cb){
    const k=cb.dataset.clearKind;
    if(k==='tag') selectedTags.delete(cb.dataset.clearVal);
    if(k==='status') selectedStatuses.delete(cb.dataset.clearVal);
    if(k==='year'){ selectedYear=null; }
    if(k==='enforcer'){ selectedEnforcer=null; }
    if(k==='country') coverageCountry=null;
    if(k==='actor') selectedActor=null;
    if(k==='company') coSel.value='';
    if(k==='basis') basisSel.value='';
    apply();
    /* The removed chip's × held focus; move it to Reset while other
       filters remain, otherwise to the result count. */
    const resetBtn=document.getElementById('reset');
    if(resetBtn&&!resetBtn.hidden) resetBtn.focus({preventScroll:true});
    else countEl.focus({preventScroll:true});
  }
});
[q,coSel,basisSel].forEach(el=>el.addEventListener('input',apply));
/* The Year and Enforcer dropdowns write the same selectedYear /
   selectedEnforcer the charts read, so changing them on Cases is
   indistinguishable from having clicked the chart — chips, legend
   buttons and both charts follow through apply(). */
yearSel.addEventListener('input',()=>{ selectedYear=yearSel.value?Number(yearSel.value):null; apply(); });
enforcerSel.addEventListener('input',()=>{ selectedEnforcer=enforcerSel.value||null; apply(); });
document.getElementById('reset').addEventListener('click',clearAllAndFocusCount);
window.__tracker={
  getYear:()=>selectedYear,
  getType:()=>selectedEnforcer,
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
  toggleYear(y){ selectedYear=(selectedYear===y?null:y); apply(); },
  /* Legacy segment entry points: a click anywhere on a year bar —
     coloured segment included — is a whole-year click now, so these
     ignore the segment's enforcer and behave exactly like the plain
     year calls. On the charts, enforcer selection lives only in
     toggleEnforcer (the legend buttons). */
  toggleYearType(y,t){ this.toggleYear(y); },
  toggleCompany(co){ coSel.value=(coSel.value===co?'':co); apply(); },
  /* The legend buttons: click an enforcer to show only that enforcer
     in both charts and the cards; click it again to go back to all
     enforcers. Selecting one enforcer replaces the other. */
  toggleEnforcer(t){ selectedEnforcer=(selectedEnforcer===t?null:t); apply(); },
  setEnforcer(t){ selectedEnforcer=t||null; apply(); },
  /* Straight click: take the reader to the cards showing exactly what the
     clicked bar shows. The clicked dimension is set (never toggled off by
     a plain click — deselecting is Ctrl+Click's / long-press's job),
     any selection already made on the other chart is kept, so the two
     combine, and the view jumps to Cases. At ≤1024px that jump lands on
     the first results heading, like a "Show N cases" pill, rather than
     leaving the reader at the filter panel; above that width it keeps
     the existing landing on the filter panel. */
  jumpYear(y){ selectedYear=y; apply(); landOnFilteredCases(); },
  jumpYearType(y,t){ this.jumpYear(y); },
  jumpCompany(co){ coSel.value=co; apply(); landOnFilteredCases(); },
  /* Legacy names: a plain (keyboard / programmatic) activation is a jump. */
  setYear(y){ this.jumpYear(y); },
  setYearType(y,t){ this.jumpYearType(y,t); },
  setCompany(co){ this.jumpCompany(co); },
  setCountry(country){ coverageCountry=(coverageCountry===country?null:country); apply(); if(coverageCountry) landOnFilteredCases(); }
};
/* Scroll behaviour for a view change: smooth normally, instant when the
   reader prefers reduced motion. Every route into a view — navbar links,
   the brand, footer Explore / About links, the section-header "About"
   links, and Back / Forward (popstate) — goes through showView(), so the
   scroll and focus handling lives there alone (callers that do their own
   scrolling, like scrollToCards() and goToLaw(), pass noScroll and reuse
   the same helpers).

   The view-change auto-scroll applies only at viewport widths of 1024px
   or narrower, where the hero can fill the screen and hide the fact that
   the view changed underneath it. Above 1024px a view change leaves the
   scroll position exactly where it is — Overview included. The width
   breakpoint is the whole rule; there is deliberately no check of whether
   the new view's heading is already on screen. Deliberate jumps to Cases
   are not view-change auto-scrolls: their callers pass noScroll and do
   their own scrolling. Within this breakpoint, every deliberate jump to
   filtered cases — "Show N cases" pills, case-modal tag buttons, DPA
   pills, straight chart-bar clicks and the chart selection bar's View
   cases button — uses showCasesResults() to scroll past the filter
   panel to the results; above it, "Show N cases" pills and case-modal
   tag buttons are plain view changes with no scroll, while DPA pills,
   chart bars and View cases keep scrollToCards()'s landing on the
   filter panel (landOnFilteredCases below). */
function viewScrollBehavior(){
  return (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) ? 'auto' : 'smooth';
}
function viewChangeAutoScrollApplies(){
  return !!(window.matchMedia && window.matchMedia('(max-width: 1024px)').matches);
}
/* Move the viewport to the start of a view. Overview is the landing view:
   the very top of the page, hero visible. Every other view scrolls to the
   top of its panel: the panel carries scroll-margin-top in styles.css
   (92px, sized to clear the fixed navbar), so scrollIntoView lands the
   panel's heading just below the navbar — never the hero, which sits
   above every panel and used to be all a phone screen showed after a
   view change, because the old code scrolled to the window top. */
function scrollToViewStart(name){
  const behavior=viewScrollBehavior();
  if(name==='overview'){ window.scrollTo({top:0,behavior:behavior}); return; }
  const panel=document.getElementById('view-'+name);
  if(panel) panel.scrollIntoView({behavior:behavior,block:'start'});
  else window.scrollTo({top:0,behavior:behavior});
}
/* Move keyboard focus to the view's heading, so keyboard and screen-reader
   users land on the new view too. preventScroll is essential: focusing
   must not start a second scroll that fights the one above. The heading
   is a programmatic focus target only (tabindex -1, set here on first
   use); styles.css suppresses its focus outline. */
function focusViewHeading(name){
  const panel=document.getElementById('view-'+name);
  if(!panel) return;
  const heading=panel.querySelector('h2');
  if(!heading) return;
  if(!heading.hasAttribute('tabindex')) heading.setAttribute('tabindex','-1');
  heading.focus({preventScroll:true});
}
/* Audience measurement (GoatCounter), deliberately narrow. The script is
   loaded only on the production hostname — never from the Muse preview,
   localhost, file:// or any other host — and not at all when the browser
   sends a Global Privacy Control or Do Not Track signal. no_onload stops
   GoatCounter's default pageview and no_events stops its outbound/event
   tracking. Two things are counted, as virtual pages because the tabs and
   modals do not change the URL: a view of one of the six sections below,
   and an explicit open of a case / law / practice / entity detail modal
   (countDetailPage), at most once per item per page load. Card
   impressions, filters, tags, searches, chart clicks and outbound clicks
   are never counted, and neither is a modal reopened by Back / Forward.
   Section counts carry the referrer reduced to its origin and the screen
   width; detail-page counts carry neither. count.js would also attach
   the page's query string to every count, so its get_data() is wrapped
   after load to strip that (and, for detail pages, screen width and
   referrer) before anything is sent. Counts made before count.js
   finishes loading are queued and flushed in order; if the script is
   blocked or fails, counting stops silently and navigation is
   unaffected. See "Audience measurement" on the About page. */
const AUDIENCE_SECTIONS={
  overview:['/overview','Overview'],
  cases:['/cases','Cases'],
  laws:['/legislation','Legislation'],
  practices:['/practices','Practices'],
  companies:['/entities','Entities'],
  about:['/about','About']
};
let audienceEnabled=false;
let audienceReady=false;
let audienceQueue=[];
let lastCountedSection=null;
const countedDetailPages=new Set(); /* in-memory only: one count per item per page load */
function audienceReferrerOrigin(){
  try{
    if(!document.referrer) return '';
    const url=new URL(document.referrer);
    if(url.protocol!=='http:' && url.protocol!=='https:') return '';
    return url.protocol+'//'+url.host;
  }catch(e){ return ''; }
}
function sendAudienceCount(payload){
  if(audienceReady && window.goatcounter && typeof window.goatcounter.count==='function'){
    try{ window.goatcounter.count(payload); }catch(e){ /* counting must never break navigation */ }
  }else{
    audienceQueue.push(payload);
  }
}
function countSection(name){
  if(!audienceEnabled) return;
  const section=AUDIENCE_SECTIONS[name];
  if(!section || name===lastCountedSection) return;
  lastCountedSection=name;
  sendAudienceCount({path:section[0],title:section[1],referrer:audienceReferrerOrigin()});
}
/* A stable, human-readable slug for a case's virtual page, derived from
   company + title (normalised lowercase ASCII, hyphens) — never the array
   index, so reordering cases cannot silently reassign a page's counts.
   Verified unique across all 80 cases. */
function audienceSlug(text){
  let s=String(text||'');
  if(s.normalize) s=s.normalize('NFKD').replace(/[\u0300-\u036f]/g,'');
  return s.toLowerCase().replace(/&/g,' and ').replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
}
/* Modal titles in the data may carry HTML entities; the counted title is
   plain text. */
function audiencePlainTitle(text){
  return String(text||'')
    .replace(/<[^>]*>/g,'')
    .replace(/&rsquo;/g,'\u2019').replace(/&lsquo;/g,'\u2018')
    .replace(/&rdquo;/g,'\u201d').replace(/&ldquo;/g,'\u201c')
    .replace(/&mdash;/g,'\u2014').replace(/&ndash;/g,'\u2013')
    .replace(/&middot;/g,'\u00b7').replace(/&hellip;/g,'\u2026')
    .replace(/&amp;/g,'&')
    .replace(/\s+/g,' ').trim();
}
/* Count one explicit open of a detail modal as a virtual page
   (/case/<slug>, /law/<key>, /practice/<key>, /entity/<key>), at most
   once per item per page load. The referrer is sent empty so there is no
   referrer-by-item record; the get_data() wrapper below also strips the
   screen width count.js would otherwise attach. Callers pass only
   explicit opens — never a Back / Forward (fromPop) reopening. */
function countDetailPage(path,title){
  if(!audienceEnabled || !path || countedDetailPages.has(path)) return;
  countedDetailPages.add(path);
  sendAudienceCount({path:path,title:audiencePlainTitle(title),referrer:''});
}
/* count.js builds every count's data in goatcounter.get_data(), which
   unconditionally attaches q=location.search and s=screen.width. Wrap it
   once, after load, to delete q always — no query string or campaign
   parameters are ever sent — and, for detail-page paths, s and r as well,
   so an item count carries no screen width or referrer. Section counts
   keep their screen width and origin-only referrer. Guarded throughout:
   if count.js changes shape, counting simply proceeds unpatched rather
   than breaking the page. */
function patchAudienceGetData(){
  try{
    const gc=window.goatcounter;
    if(!gc || typeof gc.get_data!=='function' || gc.get_data.audiencePatched) return;
    const originalGetData=gc.get_data;
    const patched=function(vars){
      const data=originalGetData.call(this,vars);
      try{
        if(data){
          delete data.q;
          if(/^\/(case|law|practice|entity)\//.test(data.p||'')){
            delete data.s;
            delete data.r;
          }
        }
      }catch(e){ /* stripping must never break counting */ }
      return data;
    };
    patched.audiencePatched=true;
    gc.get_data=patched;
  }catch(e){ /* counting must never break the page */ }
}
(function initAudienceMeasurement(){
  try{
    if(location.hostname!=='stalhatz.github.io') return;
    if(navigator.globalPrivacyControl===true) return;
    const dntSignals=[navigator.doNotTrack,window.doNotTrack,navigator.msDoNotTrack];
    if(dntSignals.some(function(value){ return String(value)==='1' || String(value)==='yes'; })) return;
    audienceEnabled=true;
    const script=document.createElement('script');
    script.async=true;
    script.src='https://gc.zgo.at/count.js';
    script.setAttribute('data-goatcounter','https://stalhatz.goatcounter.com/count');
    script.setAttribute('data-goatcounter-settings','{"no_onload":true,"no_events":true}');
    script.onload=function(){
      patchAudienceGetData();
      audienceReady=true;
      const queued=audienceQueue;
      audienceQueue=[];
      queued.forEach(function(payload){
        try{
          if(window.goatcounter && typeof window.goatcounter.count==='function') window.goatcounter.count(payload);
        }catch(e){ /* counting must never break navigation */ }
      });
    };
    script.onerror=function(){ audienceQueue=[]; };
    document.head.appendChild(script);
    countSection('overview');
  }catch(e){ /* counting must never break the page */ }
})();
function showView(name,opts){
  opts=opts||{};
  const changed=name!==currentView;
  /* Returning to Overview always resets the filter state — every filter:
     search, company, basis, tags, year / enforcer, country. This
     runs for every route into Overview: the nav link, the brand and
     footer links, and Back / Forward (the popstate handler below calls
     showView with fromPop), so a reader who went to Cases with chart
     filters on and comes back — however they come back — starts clean,
     with both charts back to their unselected state. */
  if(name==='overview' && typeof clearAll==='function') clearAll();
  currentView=name;
  if(changed) countSection(name);
  if(modalOpenState && !opts.keepModal) hideModalDOM();
  document.querySelectorAll('.view-panel').forEach(pn=>{ pn.hidden = pn.id!=='view-'+name; });
  document.querySelectorAll('.nav-link').forEach(t=>{ t.classList.toggle('active', t.dataset.view===name); });
  if(!opts.fromPop){
    if(opts.replace) _replaceState({view:name});
    else if(changed) _pushState({view:name});
  }
  if(!opts.noScroll){
    /* Auto-scroll only at or below the 1024px breakpoint (see
       viewChangeAutoScrollApplies above); wider viewports keep their
       scroll position. Focus moves to the new view's heading at every
       width — preventScroll in focusViewHeading() means it never causes
       a scroll by itself. */
    if(viewChangeAutoScrollApplies()) scrollToViewStart(name);
    focusViewHeading(name);
  }
}
window.__showView=showView;
window.addEventListener('popstate',function(e){
  const st=e.state||{};
  if(st.modal){
    /* Back/Forward landed on a modal entry: show that view, then the modal. */
    if(st.view && st.view!==currentView) showView(st.view,{fromPop:true});
    if(st.modal.type==='case') openCardModal(st.modal.idx,{fromPop:true});
    else if(st.modal.type==='law' && typeof openLawModal==='function') openLawModal(st.modal.key,{fromPop:true});
    else if(st.modal.type==='practice' && typeof openPracticeModal==='function') openPracticeModal(st.modal.key,{fromPop:true});
    else if(st.modal.type==='company' && typeof openCompanyModal==='function') openCompanyModal(st.modal.key,{fromPop:true});
    else if(st.modal.type==='organ' && typeof openOrganModal==='function') openOrganModal(st.modal.key,{fromPop:true});
    else if(st.modal.type==='civil' && typeof openCivilModal==='function') openCivilModal(st.modal.key,{fromPop:true});
    return;
  }
  /* No modal in this entry: any open modal closes — this is Back closing a modal. */
  if(modalOpenState) hideModalDOM();
  if(st.view && st.view!==currentView) showView(st.view,{fromPop:true});
});
document.querySelectorAll('.nav-link').forEach(t=>t.addEventListener('click',()=>showView(t.dataset.view)));
_replaceState({view:'overview'});
/* Cards open by keyboard through their title buttons (native Enter /
   Space activation); there is no card-level key handler any more. */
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
  /* Links to an About subsection (one per section, above the content
     block it explains — "How fines are counted" beside the chart hint
     above the "At a glance" charts, "What the status pills mean"
     beside the filter hint above the Cases filter panel, the rest on
     their own line above their grids): switch to About and scroll to
     that heading specifically.
     noScroll:true keeps showView from starting its own view-start scroll
     (the ≤1024px auto-scroll) — this subsection scroll is the single
     destination at every width, smooth normally and instant under
     prefers-reduced-motion via viewScrollBehavior(), like scrollToCards().
     The heading's scroll-margin-top in styles.css clears the navbar, and
     focus moves to it (preventScroll) for keyboard / screen-reader users. */
  document.querySelectorAll('[data-about-link]').forEach(function(b){ b.addEventListener('click',function(e){
    e.preventDefault();
    showView('about',{noScroll:true});
    const target=document.getElementById(b.dataset.aboutLink);
    if(!target){ scrollToViewStart('about'); return; }
    if(!target.hasAttribute('tabindex')) target.setAttribute('tabindex','-1');
    target.focus({preventScroll:true});
    const behavior=viewScrollBehavior();
    requestAnimationFrame(()=>requestAnimationFrame(()=>target.scrollIntoView({behavior:behavior,block:'start'})));
  }); });
})();
function scrollToCards(){
  /* noScroll:true is essential: showView() otherwise starts its own scroll
     to the Cases panel, and the scrollIntoView below then starts a second
     scroll — the two compete and the page visibly scrolls up then down
     (back-and-forth). With noScroll there is exactly one motion: straight
     to the filter panel at the top of the Cases view, so the jumps that
     use this landing — DPA pills, straight chart-bar clicks and the
     chart selection bar's View cases button, all above 1024px — arrive
     with the applied filter's chips and result count in view.
     The motion follows the same reduced-motion rule as every other
     view change, and focus still moves to the Cases heading
     (preventScroll, so it does not disturb the scroll). */
  showView('cases',{noScroll:true});
  focusViewHeading('cases');
  const behavior=viewScrollBehavior();
  const target=document.querySelector('.controls');
  if(target) requestAnimationFrame(()=>requestAnimationFrame(()=>target.scrollIntoView({behavior:behavior,block:'start'})));
  else scrollToViewStart('cases');
}
/* Landing for every "Show N cases" pill (law basis, practice, company,
   civil society), for a case-modal tag button, and, at ≤1024px, for a
   DPA pill, a straight chart-bar click and the chart selection bar's
   View cases button, after the handler has set the filter and apply()
   has run. All promise the cases themselves, so at the widths where
   view-change auto-scroll applies (≤1024px — where the filter panel can
   fill a whole phone screen) the landing scrolls past the panel to the
   first visible results heading — Commission, or the DPA heading when
   the filter leaves only DPA cases (apply() hides the empty group's
   heading) — with the first cards right under it. The heading's
   scroll-margin-top in styles.css clears the fixed navbar, the motion
   follows the reduced-motion rule, and focus still moves to the Cases
   heading exactly as a plain view change moves it. Above the breakpoint
   a "Show N cases" pill's or a case-modal tag button's landing is the
   plain view change it replaces: no scroll at all; DPA pills, chart
   bars and View cases do not call this there (landOnFilteredCases
   below sends them to scrollToCards instead).
   History is untouched either way — replaceHistoryEntry is the caller's
   wasModal, passed through as showView's replace; DPA-pill and chart
   jumps pass false, matching the history entry scrollToCards has
   always pushed. */
function showCasesResults(replaceHistoryEntry){
  if(!viewChangeAutoScrollApplies()){ showView('cases',{replace:replaceHistoryEntry}); return; }
  showView('cases',{replace:replaceHistoryEntry,noScroll:true});
  focusViewHeading('cases');
  const behavior=viewScrollBehavior();
  requestAnimationFrame(()=>requestAnimationFrame(()=>{
    const target=['commissionHeading','dpaHeading']
      .map(id=>document.getElementById(id))
      .find(el=>el&&!el.classList.contains('hidden'));
    if(target) target.scrollIntoView({behavior:behavior,block:'start'});
    else scrollToViewStart('cases');
  }));
}
/* Landing for a jump whose desktop destination is the filter panel: a
   DPA pill on Entities (the handler has set coverageCountry and run
   apply() — other filters are kept, so the first visible results
   heading is usually the DPA heading, and the Commission heading when
   a Commission case also matches, as France's does), a straight
   chart-bar click (year or company, after jumpYear / jumpCompany has
   set the dimension and apply() has run), or the chart selection
   bar's View cases button (the selection is already applied): the
   results-heading landing at ≤1024px, the filter-panel landing above
   it, exactly as each of these landed on desktop before. Ctrl+Click
   and long-press never reach here — they only toggle the selection
   in place. */
function landOnFilteredCases(){
  if(viewChangeAutoScrollApplies()) showCasesResults(false);
  else scrollToCards();
}
/* Move the (non-sticky) filter bar into the Cases page */
(function(){ const slot=document.getElementById('controlsSlot'); const ctl=document.querySelector('.controls'); if(slot&&ctl) slot.appendChild(ctl); })();
/* Status and Tag comboboxes: choosing an option adds it to the
   set (its chip appears below, its option hides) and the select
   returns to its placeholder, ready for the next addition. */
statusSel.addEventListener('change',function(){ if(this.value){ selectedStatuses.add(this.value); apply(); } this.value=''; });
tagSel.addEventListener('change',function(){ if(this.value){ selectedTags.add(this.value); apply(); } this.value=''; });
/* Modal wiring */
document.getElementById('modalClose').addEventListener('click',closeCardModal);
document.getElementById('modalOverlay').addEventListener('click',function(e){ if(e.target===this) closeCardModal(); });
document.addEventListener('keydown',function(e){ if(e.key==='Escape') closeCardModal(); });
const er=document.getElementById('emptyReset'); if(er) er.addEventListener('click',clearAllAndFocusCount);
/* --- Law groups: titles and descriptions for the three Legislation sections, keyed by LAW_DETAILS.section --- */
let LAW_GROUPS;
function fillLawGroups(){
  var setText=function(id,val){ var el=document.getElementById(id); if(el) el.textContent=val; };
  setText("lawGroupPlatformTitle",LAW_GROUPS.platform.title);
  setText("lawGroupPlatformDesc",LAW_GROUPS.platform.description);
  setText("lawGroupGeneralTitle",LAW_GROUPS.general.title);
  setText("lawGroupGeneralDesc",LAW_GROUPS.general.description);
  setText("lawGroupNationalTitle",LAW_GROUPS.national.title);
  setText("lawGroupNationalDesc",LAW_GROUPS.national.description);
}
/* --- Legislation: full prose for the modal, keyed by data-law on the cards --- */
let LAW_DETAILS;
function openLawModal(key,opts){
  opts=opts||{};
  const d=LAW_DETAILS[key]; if(!d) return;
  var _modalEl=document.querySelector('.modal'); if(_modalEl) _modalEl.style.removeProperty('--modal-logo');
  setModalFlag(d.flag||null);
  /* National laws carry their member state's flag as the modal's header
     icon (the same flag SVG as the card / modal backgrounds); every
     other law keeps the generic EU-stars badge. */
  const badge=(d.flag&&NATIONAL_FLAGS[d.flag])?'<span class="co-badge flag-badge flag-badge-modal">'+NATIONAL_FLAGS[d.flag]+'</span>':'<span class="co-badge organ-badge">'+(ORGAN_BADGES[key]||ORGAN_BADGE_SVG)+'</span>';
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
  if(!opts.fromPop){ _pushState({view:currentView,modal:{type:'law',key:key}}); countDetailPage('/law/'+key,d.title); }
}
document.addEventListener('click',function(e){
  /* The stretched title button covers the whole card, so its click is the
     card click; the basis inner link is a separate button above it and
     never reaches this handler's opener. */
  const lo=e.target.closest('[data-law-open]');
  if(lo){ openLawModal(lo.dataset.lawOpen); return; }
  const lc=e.target.closest('[data-law]');
  if(lc && !e.target.closest('a,button')) openLawModal(lc.dataset.law);
});
/* --- Company profiles: the same variables for every company (market
   valuation, EU base, employees as EU share of global, EU investment,
   EU data centres), plus taxation and anchoring prose.
   Figures checked 8 December 2026 against the sources listed in each modal. */
let COMPANY_DETAILS;
function openCompanyModal(key,opts){
  opts=opts||{};
  const d=COMPANY_DETAILS[key]; if(!d) return;
  const logo=key;
  const fr=renderFactsWithRefs(d.facts);
  var _modalEl=document.querySelector('.modal'); if(_modalEl) _modalEl.style.setProperty('--modal-logo',"url('logo-"+logo+".png')");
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
  if(!opts.fromPop){ _pushState({view:currentView,modal:{type:'company',key:key}}); countDetailPage('/entity/'+key,d.title); }
}
document.addEventListener('click',function(e){
  /* The stretched title button covers the whole card, so its click is
     the card click; the "Show N cases" inner link is a separate button
     above it and never reaches this handler's opener. */
  const co=e.target.closest('[data-company-open]');
  if(co){ openCompanyModal(co.dataset.companyOpen); return; }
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
let ORGAN_DETAILS;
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
  if(!opts.fromPop){ _pushState({view:currentView,modal:{type:'organ',key:key}}); countDetailPage('/entity/'+key,d.title); }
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

/* ==========================================================================
   PRACTICES — the twelve conduct practices that correspond to tracker
   cases. Each record in assets/data/practices.json carries its own card
   text, modal prose, facts, sources and tag name (its 'tag' column).
   Which cases belong to a practice lives only in the case_tags join
   table: the practice's cases are the rows carrying its tag, so the
   count on the card and in the modal is derived from CASE_TAGS at
   render time, and showing them is the established filter-and-switch
   scheme — the "Show N cases" button sets that tag filter and switches
   to the Cases view (see the .practice-filter handler above), exactly
   as a law card's basis button does. There are no direct links from a
   practice into individual case modals; the reverse link does exist —
   a case modal lists its practice(s) (casePracticesHTML) and opens the
   practice modal on top of its own history entry.
   ========================================================================== */
let PRACTICE_DETAILS;
function practiceByKey(key){
  return (PRACTICE_DETAILS||[]).find(function(d){ return d.key===key; })||null;
}
function practiceCaseCount(d){
  return Object.values(CASE_TAGS||{}).filter(function(tags){ return tags.includes(d.tag); }).length;
}
/* The practices a case belongs to, from its CASE_TAGS row alone: the
   practice records whose tag the case carries, in practice order. A case
   with no practice tag gets an empty list and its modal shows nothing. */
function practicesForCase(tags){
  return (PRACTICE_DETAILS||[]).filter(function(d){ return tags.includes(d.tag); })
    .slice().sort(function(a,b){ return (a.ord||99)-(b.ord||99); });
}
function casePracticesHTML(tags){
  const practices=practicesForCase(tags);
  if(!practices.length) return '';
  return '<div class="modal-practices"><span class="modal-practices-label">Conduct practice'+(practices.length===1?'':'s')+'</span><span class="practice-links">'
    +practices.map(function(d){ return '<button type="button" class="practice-link inner-link" data-practice-link="'+d.key+'" aria-label="Open the practice: '+d.name.replace(/"/g,'&quot;')+'">'+d.name+' <span aria-hidden="true">&rarr;</span></button>'; }).join('')
    +'</span></div>';
}
function practiceFilterButtonHTML(d){
  const caseCount=practiceCaseCount(d);
  if(!caseCount) return '<span class="chip practice-no-cases">No cases</span>';
  return '<button class="btn practice-filter inner-link" type="button" data-practice-tag="'+d.tag+'" aria-label="Show the '+caseCount+' tracker cases for '+d.name+'">Show '+caseCount+' case'+(caseCount===1?'':'s')+' <span aria-hidden="true">&rarr;</span></button>';
}
function practiceTrackerCasesHTML(d){
  return '<section class="practice-cases" aria-labelledby="practiceCasesTitle"><h4 id="practiceCasesTitle">Tracker cases</h4>'+practiceFilterButtonHTML(d)+'</section>';
}
function openPracticeModal(key,opts){
  opts=opts||{};
  const d=practiceByKey(key); if(!d) return;
  const facts=[
    ['Family',d.facts.family],
    ['DMA article',d.facts.dmaArticle],
    ['Article 102 treatment',d.facts.article102],
    ['Term origin',d.facts.termOrigin]
  ];
  const fr=renderFactsWithRefs(facts);
  var _modalEl=document.querySelector('.modal'); if(_modalEl) _modalEl.style.removeProperty('--modal-logo');
  setModalFlag(null);
  document.getElementById('modalBody').innerHTML=
    '<div class="practice-kick" style="display:flex;align-items:center;gap:10px">'+(PRACTICE_BADGES[key]?'<span class="co-badge organ-badge practice-badge" aria-hidden="true">'+PRACTICE_BADGES[key]+'</span>':'')+'<span>Practice · '+fmtDatesHTML(d.facts.family)+'</span></div>'+
    '<h3 id="modalTitle">'+fmtDatesHTML(d.name)+'</h3>'+
    '<p class="modal-lead">'+enrichHTML(d.lead)+'</p>'+
    d.prose.map(p=>'<p class="modal-prose">'+enrichHTML(p)+'</p>').join('')+
    fr.html+
    practiceTrackerCasesHTML(d)+
    modalRefsHTML(fr.notes,d.sources,null);
  modalOpenState={type:'practice',key:key};
  showModalDOM();
  if(_modalEl) _modalEl.scrollTop=0;
  if(!opts.fromPop){ _pushState({view:currentView,modal:{type:'practice',key:key}}); countDetailPage('/practice/'+key,d.name); }
}
document.addEventListener('click',function(e){
  const po=e.target.closest('[data-practice-open]');
  if(po){ openPracticeModal(po.dataset.practiceOpen); return; }
  const pc=e.target.closest('[data-practice]');
  if(pc && !e.target.closest('a,button')) openPracticeModal(pc.dataset.practice);
});
function renderPractices(){
  const grid=document.getElementById('practicesGrid'); if(!grid) return;
  (PRACTICE_DETAILS||[]).slice().sort(function(a,b){ return (a.ord||99)-(b.ord||99); }).forEach(function(d){
    const art=document.createElement('article');
    art.className='practice-card'; art.setAttribute('data-practice',d.key);
    art.innerHTML=(PRACTICE_BADGES[d.key]?'<span class="co-badge co-badge-lg organ-badge practice-badge" aria-hidden="true">'+PRACTICE_BADGES[d.key]+'</span>':'')+'<div class="practice-card-body"><h3><button type="button" class="card-open" data-practice-open="'+d.key+'" aria-label="Open the practice: '+d.name.replace(/"/g,'&quot;')+'">'+fmtDatesHTML(d.cardTitle||d.name)+'</button></h3><p class="practice-teaser">'+fmtDatesHTML(d.teaser)+'</p><div class="practice-card-foot"><span class="read-more">How it works &rarr;</span>'+practiceFilterButtonHTML(d)+'</div></div>';
    grid.appendChild(art);
  });
}

/* ==========================================================================
   CIVIL SOCIETY — the consumer, digital-rights and human-rights
   organisations with a named role in the tracked proceedings. Each
   record in assets/data/civil_society.json carries its own card text,
   modal prose, facts and sources, in the organs' grammar; which cases
   each organisation was involved in, and in what role, lives only in
   the case_actors relation table (assets/data/case_actors.json): one
   row per case-organisation pair, keyed by the case's "Company|Title"
   exactly as case_tags is, with the role the organisation played —
   complainant, co-complainant, coordinated complaints, criminal
   complainant, civil plaintiff or advocacy letter. The count on the
   card, in the modal facts and on the "Show N cases" pill is derived
   from that relation at render time, and showing the cases is the
   established filter-and-switch scheme (the .civil-filter handler
   above). The reverse link exists too: a case modal lists its
   organisation(s) with their roles (caseActorsHTML) and opens the
   organisation modal on top of its own history entry. Inclusion is
   strict — a named role in a tracked proceeding, nothing merely
   adjacent to the theme — so an advocacy letter that opened no
   proceeding and civil suits that are not authority cases are shown
   as what they are, in the role label itself.
   ========================================================================== */
let CIVIL_DETAILS;
let CASE_ACTORS;
function actorsForCase(c){
  const key=c.co+'|'+c.title;
  return (CASE_ACTORS||[]).filter(function(a){ return a.case===key; });
}
function civilCaseCount(key){
  return (CASE_ACTORS||[]).filter(function(a){ return a.actor===key; }).length;
}
function caseActorsHTML(c){
  const actors=actorsForCase(c);
  if(!actors.length) return '';
  return '<div class="modal-actors"><span class="modal-actors-label">Civil society</span><span class="actor-links">'
    +actors.map(function(a){ const d=CIVIL_DETAILS[a.actor]; const name=d?d.name:a.actor;
      return '<button type="button" class="actor-link inner-link" data-civil-link="'+a.actor+'" aria-label="Open the organisation profile: '+name.replace(/"/g,'&quot;')+' ('+a.role+')">'+name+' &middot; '+a.role+' <span aria-hidden="true">&rarr;</span></button>'; }).join('')
    +'</span></div>';
}
function civilFilterButtonHTML(key,d){
  const caseCount=civilCaseCount(key);
  if(!caseCount) return '<span class="chip civil-no-cases">No cases</span>';
  return '<button class="btn civil-filter inner-link" type="button" data-civil-filter="'+key+'" aria-label="Show the '+caseCount+' tracker cases involving '+d.name.replace(/"/g,'&quot;')+'">Show '+caseCount+' case'+(caseCount===1?'':'s')+' <span aria-hidden="true">&rarr;</span></button>';
}
function openCivilModal(key,opts){
  opts=opts||{};
  const d=CIVIL_DETAILS[key]; if(!d) return;
  const facts=(d.facts||[]).concat([['Cases on this tracker',String(civilCaseCount(key))]]);
  const fr=renderFactsWithRefs(facts);
  var _modalEl=document.querySelector('.modal'); if(_modalEl) _modalEl.style.setProperty('--modal-logo',"url('logo-"+key+".png')");
  setModalFlag(null);
  document.getElementById('modalBody').innerHTML=
    '<div class="company" style="display:flex;align-items:center;gap:10px"><span class="co-badge civil-badge"><img src="assets/logo-'+key+'.png" alt=""></span><span>'+fmtDatesHTML(d.kick)+'</span></div>'+
    '<h3 id="modalTitle">'+fmtDatesHTML(d.title)+'</h3>'+
    '<p class="modal-lead">'+enrichHTML(d.lead)+'</p>'+
    d.prose.map(p=>'<p class="modal-prose">'+enrichHTML(p)+'</p>').join('')+
    fr.html+
    '<section class="practice-cases" aria-labelledby="civilCasesTitle"><h4 id="civilCasesTitle">Tracker cases</h4>'+civilFilterButtonHTML(key,d)+'</section>'+
    modalRefsHTML(fr.notes,d.sources,'Profile checked 17 December 2026.');
  modalOpenState={type:'civil',key:key};
  showModalDOM();
  if(_modalEl) _modalEl.scrollTop=0;
  if(!opts.fromPop){ _pushState({view:currentView,modal:{type:'civil',key:key}}); countDetailPage('/entity/'+key,d.title); }
}
document.addEventListener('click',function(e){
  /* The stretched title button covers the whole card, so its click is the
     card click; the "Show N cases" inner link is a separate button above
     it and never reaches this handler's opener. */
  const ao=e.target.closest('[data-civil-open]');
  if(ao){ openCivilModal(ao.dataset.civilOpen); return; }
  const sn=e.target.closest('[data-civil]');
  if(sn && !e.target.closest('a,button')) openCivilModal(sn.dataset.civil);
});
function renderCivilSociety(){
  const grid=document.getElementById('civilSnapGrid'); if(!grid) return;
  Object.keys(CIVIL_DETAILS).forEach(function(key){
    const d=CIVIL_DETAILS[key]; if(!d||!d.snapshot) return;
    const art=document.createElement('article');
    art.className='snap snap-civil'; art.setAttribute('data-civil',key);
    art.style.setProperty('--logo',"url('logo-"+key+".png')");
    /* Same stretched title-link pattern as the company cards: the title
       button opens the profile and its ::after covers the card, while
       the "Show N cases" pill sits above it as its own tab stop. */
    art.innerHTML='<span class="co-badge co-badge-lg"><img src="assets/logo-'+key+'.png" alt=""></span><div class="snap-body"><h3><button type="button" class="card-open" data-civil-open="'+key+'" aria-label="'+(d.ariaLabel||'').replace(/"/g,'&quot;')+'">'+d.name+'</button></h3><p>'+d.snapshot+'</p><div class="snap-foot civil-card-foot"><span class="read-more">Organisation profile &rarr;</span>'+civilFilterButtonHTML(key,d)+'</div></div>';
    grid.appendChild(art);
  });
}

/* Single source for both charts: every major fine decision by the European
   Commission (type "EC") and by EU-27 data protection authorities (type "DPA")
   against the six companies, 2007-2026, from the verification checked
   7 December 2026. Amounts are final court-adjusted EUR million; annulled
   decisions are kept with annulled:true and contribute EUR 0 to money totals
   but 1 to condemnation counts. Both charts, both measures (EUR / count),
   their labels and the totals are computed from this array only. */
let FINES;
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
/* Chart geometry, two sizes. Desktop is the original 560-wide viewBox.
   At phone widths that viewBox scales down to roughly 315 CSS px, so
   its 10px labels render at about 6px — too small to read. The mobile
   geometry (<=640px, matching the .chart-box padding breakpoint in
   styles.css) redraws both charts in a narrower 380-wide viewBox with
   larger type, so the same labels render at roughly 11-12px on a
   390px phone: axis and unit labels 13, year-chart values 12.5, year
   labels 12 shown every four years plus 2026 (every second year would
   collide at this width), company names 14 and their values 13.
   Margins grow where the bigger type needs them (company names on the
   left, value labels on the right, year labels below) and both charts
   share a 380x330 viewBox so they keep the same height. Crossing the
   breakpoint re-renders both charts (listener below renderAll). */
const CHART_MOBILE_MQ=window.matchMedia("(max-width:640px)");
function chartGeometry(){
  if(CHART_MOBILE_MQ.matches){
    return {mobile:true,W:380,H:330,
      year:{ml:36,mr:8,mt:30,mb:36,axisFont:13,unitFont:13,unitY:16,valueFont:12.5,valueDy:6,yearFont:12,yearDy:21,barInset:1.5},
      company:{ml:84,mr:72,mt:30,mb:36,rowH:44,axisFont:13,unitFont:13,unitY:16,axisDy:21,nameFont:14,valueFont:13,zeroFont:13,barY:8,barH:28,baselineDy:5}};
  }
  return {mobile:false,W:560,H:300,
    year:{ml:44,mr:6,mt:22,mb:44,axisFont:10.5,unitFont:10.5,unitY:12,valueFont:10,valueDy:5,yearFont:10,yearDy:16,barInset:2},
    company:{ml:86,mr:64,mt:22,mb:26,rowH:42,axisFont:10.5,unitFont:10.5,unitY:12,axisDy:16,nameFont:12,valueFont:11.5,zeroFont:11.5,barY:8,barH:26,baselineDy:4}};
}
/* Rough advance width of a bold value label ("€4.13bn") in viewBox
   units, from per-character fractions of the font size. Used only by
   the mobile year chart, to keep labels inside the viewBox and to
   stagger labels that would otherwise overlap; generous on purpose,
   so a label is moved rather than left touching its neighbour. */
function chartValueWidth(text,fontSize){
  let units=0;
  for(const ch of text){
    if(ch>="0"&&ch<="9") units+=0.62;
    else if(ch==="€") units+=0.64;
    else if(ch===".") units+=0.32;
    else if(ch==="m") units+=0.94;
    else units+=0.64; /* b, n */
  }
  return units*fontSize;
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
  const geo=chartGeometry(), g=geo.year;
  const W=geo.W,H=geo.H,ml=g.ml,mr=g.mr,mt=g.mt,mb=g.mb;
  const pw=W-ml-mr, ph=H-mt-mb, bw=pw/years.length;
  let s='<svg viewBox="0 0 '+W+' '+H+'" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">';
  for(let t=0;t<=yMax;t+=step){
    const y=mt+ph-(t/yMax)*ph;
    s+='<line class="grid-line" x1="'+ml+'" y1="'+y+'" x2="'+(W-mr)+'" y2="'+y+'"/>';
    s+='<text class="muted-t" x="'+(ml-6)+'" y="'+(y+4)+'" font-size="'+g.axisFont+'" text-anchor="end">'+fmtAxisTick(t)+'</text>';
  }
  s+='<text class="muted-t" x="'+ml+'" y="'+g.unitY+'" font-size="'+g.unitFont+'">'+(MODE==="money"?"€ million":"decisions")+'</text>';
  const selYear=window.__tracker?window.__tracker.getYear():null;
  /* Mobile value labels are wider than a year column, so neighbouring
     labels at similar heights (the small 2019-2022 bars) would overlap
     and a label at either edge could clip. On mobile only, each label
     is clamped inside the viewBox and raised in 13-unit steps until it
     clears every label already placed; the .chart-value halo (see
     styles.css) keeps a raised or wide label readable where it crosses
     a neighbouring bar. Desktop labels sit exactly as before. */
  const placedLabels=[];
  const deferredLabels=[];
  years.forEach((yr,i)=>{
    const d=byYear[yr], x=ml+i*bw;
    if(d.total>0){
      const hEC=(d.EC/yMax)*ph, hDPA=(d.DPA/yMax)*ph, yTop=mt+ph-hEC-hDPA;
      const cls='bar-click'+(selYear?(Number(selYear)===yr?' bar-sel':' bar-dim'):'');
      s+='<g class="'+cls+'" data-chart-year="'+yr+'" tabindex="0" role="button" aria-label="Year '+yr+': click to see its cases, Ctrl+Click or long-press to select or deselect it">';
      s+='<rect class="bar-hit" x="'+x+'" y="'+mt+'" width="'+bw+'" height="'+ph+'" fill="transparent"></rect>';
      if(hDPA>0) s+='<rect data-seg="DPA" x="'+(x+g.barInset)+'" y="'+(mt+ph-hDPA)+'" width="'+(bw-2*g.barInset)+'" height="'+hDPA+'" rx="2" fill="'+TYPE_COLORS.DPA+'"><title>'+yr+' DPA'+(_stY.selCo?(' · '+_stY.selCo):'')+': '+fmtVal(d.DPA)+' — click anywhere on the '+yr+' bar to see all '+yr+' cases · Ctrl+Click or long-press to select / deselect</title></rect>';
      if(hEC>0) s+='<rect data-seg="EC" x="'+(x+g.barInset)+'" y="'+yTop+'" width="'+(bw-2*g.barInset)+'" height="'+hEC+'" rx="2" fill="'+TYPE_COLORS.EC+'"><title>'+yr+' Commission'+(_stY.selCo?(' · '+_stY.selCo):'')+': '+fmtVal(d.EC)+' — click anywhere on the '+yr+' bar to see all '+yr+' cases · Ctrl+Click or long-press to select / deselect</title></rect>';
      s+='<rect class="bar-outline" x="'+(x+g.barInset)+'" y="'+yTop+'" width="'+(bw-2*g.barInset)+'" height="'+(hEC+hDPA)+'" rx="2"></rect>';
      const valueText=fmtVal(d.total);
      let labelX=x+bw/2, labelY=yTop-g.valueDy;
      if(geo.mobile){
        const halfW=chartValueWidth(valueText,g.valueFont)/2;
        labelX=Math.min(Math.max(labelX,halfW+2),W-halfW-2);
        let raised=0;
        while(raised<6&&placedLabels.some(p=>Math.abs(p.x-labelX)<p.halfW+halfW&&Math.abs(p.y-labelY)<12)){
          labelY-=13; raised++;
        }
        placedLabels.push({x:labelX,y:labelY,halfW:halfW});
      }
      const labelEl='<text'+(geo.mobile?' class="chart-value"':'')+' x="'+labelX+'" y="'+labelY+'" font-size="'+g.valueFont+'" font-weight="700" text-anchor="middle">'+valueText+'</text>';
      /* Mobile labels are deferred until every bar is drawn: a label
         is wider than its column, so the next bar would otherwise
         paint over its tail. They carry pointer-events:none (see
         .chart-value) so taps still land on the bar underneath. */
      if(geo.mobile) deferredLabels.push(labelEl); else s+=labelEl;
      s+='</g>';
    }
    if(geo.mobile?((yr-2007)%4===0||yr===2026):(yr%2===1||yr===2026)){
      s+='<text class="muted-t" x="'+(x+bw/2)+'" y="'+(mt+ph+g.yearDy)+'" font-size="'+g.yearFont+'" text-anchor="middle">'+yr+'</text>';
    }
  });
  s+=deferredLabels.join('');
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
  const geo=chartGeometry(), g=geo.company;
  const W=geo.W,rowH=g.rowH,ml=g.ml,mr=g.mr,mt=g.mt,mb=g.mb; /* H matches the year chart's viewBox height at either size (desktop 22 + 6*42 + 26 = 300, mobile 30 + 6*44 + 36 = 330), so both charts render at the same height */
  const H=mt+rows.length*rowH+mb, pw=W-ml-mr;
  let s='<svg viewBox="0 0 '+W+' '+H+'" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">';
  for(let t=0;t<=xMax;t+=step){
    const x=ml+(t/xMax)*pw;
    s+='<line class="grid-line" x1="'+x+'" y1="'+mt+'" x2="'+x+'" y2="'+(H-mb)+'"/>';
    s+='<text class="muted-t" x="'+x+'" y="'+(H-mb+g.axisDy)+'" font-size="'+g.axisFont+'" text-anchor="middle">'+fmtAxisTick(t)+'</text>';
  }
  s+='<text class="muted-t" x="'+ml+'" y="'+g.unitY+'" font-size="'+g.unitFont+'">'+(MODE==="money"?"€ million":"decisions")+'</text>';
  const selCo=window.__tracker?window.__tracker.getCompany():"";
  rows.forEach((r,i)=>{
    const y=mt+i*rowH, wEC=(r.EC/xMax)*pw, wDPA=(r.DPA/xMax)*pw;
    const cls='bar-click'+(selCo?(selCo===r.co?' bar-sel':' bar-dim'):'');
    s+='<g class="'+cls+'" data-chart-company="'+r.co+'" tabindex="0" role="button" aria-label="'+r.co+': click to see its cases, Ctrl+Click or long-press to select or deselect it">';
    s+='<rect class="bar-hit" x="0" y="'+y+'" width="'+W+'" height="'+rowH+'" fill="transparent"></rect>';
    s+='<text x="'+(ml-8)+'" y="'+(y+rowH/2+g.baselineDy)+'" font-size="'+g.nameFont+'" font-weight="700" text-anchor="end">'+r.co+'</text>';
    if(r.v>0){
      if(wEC>0) s+='<rect x="'+ml+'" y="'+(y+g.barY)+'" width="'+wEC+'" height="'+g.barH+'" rx="3" fill="'+TYPE_COLORS.EC+'"><title>'+r.co+' Commission'+(_stC.selYear?(' · '+_stC.selYear):'')+': '+fmtVal(r.EC)+' — click to see '+r.co+' cases · Ctrl+Click or long-press to select / deselect</title></rect>';
      if(wDPA>0) s+='<rect x="'+(ml+wEC)+'" y="'+(y+g.barY)+'" width="'+wDPA+'" height="'+g.barH+'" rx="3" fill="'+TYPE_COLORS.DPA+'"><title>'+r.co+' DPA'+(_stC.selYear?(' · '+_stC.selYear):'')+': '+fmtVal(r.DPA)+' — click to see '+r.co+' cases · Ctrl+Click or long-press to select / deselect</title></rect>';
      s+='<rect class="bar-outline" x="'+ml+'" y="'+(y+g.barY)+'" width="'+(wEC+wDPA)+'" height="'+g.barH+'" rx="3"></rect>';
      s+='<text x="'+(ml+wEC+wDPA+7)+'" y="'+(y+rowH/2+g.baselineDy)+'" font-size="'+g.valueFont+'" font-weight="700">'+fmtVal(r.v)+'</text>';
    } else {
      var _zeroTxt;
      /* The desktop zero line carries a "click to see its cases" tail;
         at the mobile size that tail would run off the 380-wide
         viewBox, so mobile keeps the figure and the reason only — the
         hint above the charts already says bars are tappable. */
      if(_stC.selYear){
        var _tn=_stC.selType ? (TYPE_NAMES[_stC.selType]+" ") : "";
        _zeroTxt = MODE==="money"
          ? ("€0 — no "+_tn+"fine in "+_stC.selYear+(geo.mobile?"":" — click to see its cases"))
          : ("0 — no "+_tn+"condemnation in "+_stC.selYear+(geo.mobile?"":" — click to see its cases"));
      } else {
        _zeroTxt = MODE==="money"
          ? ("€0 — no fine found"+(geo.mobile?"":" — click to see its cases"))
          : ("0 — no condemnation found"+(geo.mobile?"":" — click to see its cases"));
      }
      s+='<text class="muted-t" x="'+(ml+2)+'" y="'+(y+rowH/2+g.baselineDy)+'" font-size="'+g.zeroFont+'">'+_zeroTxt+'</text>';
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
         bubble up to the bar. On the charts, enforcer selection lives
         only in the legend buttons above them, and a legend selection already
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
/* Crossing the mobile chart breakpoint (rotation, window resize)
   redraws both charts in the other geometry; selections live in the
   tracker state, not the SVG, so they survive the redraw. Guarded on
   FINES so a resize before the data tables land does nothing — the
   initial renderAll() then draws in whichever geometry applies. */
function onChartBreakpointChange(){ if(FINES) renderAll(); }
if(CHART_MOBILE_MQ.addEventListener) CHART_MOBILE_MQ.addEventListener("change",onChartBreakpointChange);
else if(CHART_MOBILE_MQ.addListener) CHART_MOBILE_MQ.addListener(onChartBreakpointChange);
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
/* Enforcer legend buttons: on Overview, the only place an enforcer
   can be selected (Cases has the Enforcer dropdown for the same
   variable). Clicking toggles that enforcer in the tracker state;
   apply() then
   re-filters both charts and the cards and syncLegendButtons() mirrors
   the state back onto aria-pressed. The buttons are static markup (not
   re-rendered), so this binds once, here. */
document.querySelectorAll('.legend-btn[data-enforcer]').forEach(b=>{
  b.addEventListener('click',()=>{ if(window.__tracker) window.__tracker.toggleEnforcer(b.dataset.enforcer); });
});
/* Selection bar under the charts: View cases is the deliberate jump for a
   chart selection (keeps every selected dimension) and lands like a
   straight chart-bar click — first results heading at ≤1024px, filter
   panel above it; Clear drops the whole filter state without leaving
   Overview. */
(function(){
  const viewBtn=document.getElementById('chartSelectionView');
  if(viewBtn) viewBtn.addEventListener('click',()=>landOnFilteredCases());
  const clearBtn=document.getElementById('chartSelectionClear');
  if(clearBtn) clearBtn.addEventListener('click',()=>clearAll());
})();
/* ==========================================================================
   COUNTRIES — EU-27 coverage table. Country, DPA label and whether the
   country has a notable item used to be handwritten chips in index.html,
   with the case counts typed into aria-labels by hand (Ireland 16,
   France 11, …). The rows below are the table; renderCoverage() counts
   each country's cases from CASES at render time, so the count on
   a chip can no longer drift from the cases themselves. Germany is a
   no-DPA-case row ('Germany (as DPA)') even though one Commission-side
   card names the Bundeskartellamt — a competition authority, not a DPA.
   ========================================================================== */
let COUNTRIES;

/* ==========================================================================
   RENDERING THE TABLE-IZED MARKUP — the law cards, practice cards, company
   snapshot cards and EU-27 coverage chips are built here, from the tables
   above, and inserted into the (now empty) containers in index.html. There
   are no handwritten copies of these records left in the HTML: what a card
   says comes from LAW_DETAILS / PRACTICE_DETAILS / COMPANY_DETAILS /
   COUNTRIES + CASES.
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
/* A law card's "Show N cases" pill, counted from CASES at render time
   against the exact basis value the Cases basis filter uses (the
   record's basis column, which is the cases' basis value). The label
   carries only the count, like the practice and company pills; the
   basis name lives in the aria-label. A basis with no cases gets an
   inert muted chip instead of a clickable pill. */
function lawFilterButtonHTML(d){
  if(!d.basis) return '';
  const caseCount=CASES.filter(function(c){ return c.basis===d.basis; }).length;
  if(!caseCount) return '<span class="chip law-no-cases">No cases</span>';
  return '<button class="btn law-filter inner-link" type="button" data-law-basis="'+d.basis+'" aria-label="Show the '+caseCount+' tracker cases on the '+basisLabel(d.basis)+' basis">Show '+caseCount+' case'+(caseCount===1?'':'s')+' <span aria-hidden="true">&rarr;</span></button>';
}
function renderLaws(){
  const grids={platform:document.getElementById('lawsPlatformGrid'),general:document.getElementById('lawsGeneralGrid'),national:document.getElementById('lawsNationalGrid')};
  Object.keys(LAW_DETAILS).filter(function(key){ return LAW_DETAILS[key]&&LAW_DETAILS[key].cardTitle; })
  .sort(function(a,b){ return (LAW_DETAILS[a].ord||99)-(LAW_DETAILS[b].ord||99); })
  .forEach(function(key){
    const d=LAW_DETAILS[key];
    const grid=grids[d.section]; if(!grid) return;
    const btn=lawFilterButtonHTML(d);
    const flag=(d.flag&&NATIONAL_FLAGS[d.flag])?'<span class="law-flag" aria-hidden="true">'+NATIONAL_FLAGS[d.flag]+'</span>':'';
    /* National laws also carry their flag as a badge, at the entity
       cards' large badge size — the same badge the modal header uses,
       with the faint .law-flag wash still behind it. The card follows
       the entity (.snap) template: the badge sits in its own left
       column and all text lives in the body column to its right, so
       nothing runs underneath the badge. Cards without a badge use the
       same body column with no badge column and no indent. */
    const flagBadge=(d.flag&&NATIONAL_FLAGS[d.flag])?'<span class="co-badge co-badge-lg flag-badge">'+NATIONAL_FLAGS[d.flag]+'</span>':'';
    const tag=d.statusTag?'<span class="status-group"><span class="status law-status-tag">'+d.statusTag+'</span></span>':'';
    const art=document.createElement('article');
    art.className='law-card'+(d.vote?' has-tally':''); art.setAttribute('data-law',key);
    art.innerHTML=flag+flagBadge+'<div class="snap-body law-card-body"><div class="card-top law-card-top"><h3><button type="button" class="card-open" data-law-open="'+key+'" aria-label="'+(d.ariaLabel||'').replace(/"/g,'&quot;')+'">'+fmtDatesHTML(d.cardTitle)+'</button></h3>'+tag+'</div><p class="law-teaser">'+fmtDatesHTML(d.teaser)+'</p><p class="vote'+(d.vote?' vote-tally':'')+'">'+voteHTML(d)+'</p><div class="law-card-foot"><span class="read-more">'+d.readLabel+'</span>'+btn+'</div></div>';
    grid.appendChild(art);
  });
}
/* A company's "Show N cases" pill, counted from CASES at render time
   against the exact company value the Cases company filter uses (the
   record's name, which is the cases' co value for all six). A company
   with no cases gets an inert muted chip instead of a clickable pill. */
function companyFilterButtonHTML(d){
  const caseCount=CASES.filter(function(c){ return c.co===d.name; }).length;
  if(!caseCount) return '<span class="chip company-no-cases">No cases</span>';
  return '<button class="btn company-filter inner-link" type="button" data-company-filter="'+d.name.replace(/"/g,'&quot;')+'" aria-label="Show the '+caseCount+' tracker cases for '+d.name.replace(/"/g,'&quot;')+'">Show '+caseCount+' case'+(caseCount===1?'':'s')+' <span aria-hidden="true">&rarr;</span></button>';
}
function renderCompanies(){
  const grid=document.getElementById('companySnapGrid'); if(!grid) return;
  Object.keys(COMPANY_DETAILS).forEach(function(key){
    const d=COMPANY_DETAILS[key]; if(!d||!d.snapshot) return;
    const art=document.createElement('article');
    art.className='snap snap-company'; art.setAttribute('data-company',key);
    art.style.setProperty('--logo',"url('logo-"+key+".png')");
    if(d.dashed) art.style.borderStyle='dashed';
    /* Same stretched title-link pattern as the law and practice cards:
       the title button opens the profile and its ::after covers the
       card, while the "Show N cases" pill sits above it as its own
       tab stop — no interactive article, nothing nested. */
    art.innerHTML='<span class="co-badge co-badge-lg"><img src="assets/logo-'+key+'.png" alt=""></span><div class="snap-body"><h3><button type="button" class="card-open" data-company-open="'+key+'" aria-label="'+(d.ariaLabel||'').replace(/"/g,'&quot;')+'">'+d.name+'</button></h3><p>'+d.snapshot+'</p><div class="snap-foot company-card-foot"><span class="read-more">Company profile &rarr;</span>'+companyFilterButtonHTML(d)+'</div></div>';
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
/* Practice badges, keyed by practice key, in the EU organs' badge grammar:
   navy tile, white gatekeeper structure, and a recurring yellow figure for
   the rival, business user or user the structure acts on. Decorative — the
   card title and modal heading name the practice — so each SVG is
   aria-hidden and the badge span carries aria-hidden too. */
const PRACTICE_BADGES={
 'self-preferencing':'<svg viewBox="0 0 36 36" aria-hidden="true" focusable="false"><rect width="36" height="36" rx="7" fill="#003078"/><path d="M5 29.5h26" stroke="#ffcc00" stroke-width="1.7" stroke-linecap="round"/><g fill="#ffcc00" transform="translate(9.5 23.5)"><circle cx="0" cy="-3.4" r="2.6"/><path d="M-3.8 5.2C-3.8 1.4-2 0 0 0s3.8 1.4 3.8 5.2z"/></g><path d="M15.5 29.5V22h5.5v-7h10v14.5z" fill="#ffffff"/><path d="M26 17.2l1.15 2.35 2.6.38-1.88 1.83.44 2.59L26 23.13l-2.31 1.22.44-2.59-1.88-1.83 2.6-.38z" fill="#003078"/></svg>',
 'tying-bundling':'<svg viewBox="0 0 36 36" aria-hidden="true" focusable="false"><rect width="36" height="36" rx="7" fill="#003078"/><path d="M5 29.5h26" stroke="#ffcc00" stroke-width="1.7" stroke-linecap="round"/><rect x="5.5" y="5" width="11" height="11" rx="2" fill="#ffffff"/><rect x="19.5" y="5" width="11" height="11" rx="2" fill="#ffffff"/><rect x="13.6" y="8.6" width="5.4" height="3.8" rx="1.9" fill="none" stroke="#ffcc00" stroke-width="1.9"/><rect x="17" y="8.6" width="5.4" height="3.8" rx="1.9" fill="none" stroke="#ffcc00" stroke-width="1.9"/><g fill="#ffcc00" transform="translate(18 23.5)"><circle cx="0" cy="-3.4" r="2.6"/><path d="M-3.8 5.2C-3.8 1.4-2 0 0 0s3.8 1.4 3.8 5.2z"/></g></svg>',
 'exclusive-dealing-default-placement':'<svg viewBox="0 0 36 36" aria-hidden="true" focusable="false"><rect width="36" height="36" rx="7" fill="#003078"/><path d="M5 29.5h26" stroke="#ffcc00" stroke-width="1.7" stroke-linecap="round"/><g fill="#ffcc00" transform="translate(10 23)"><circle cx="0" cy="-3.4" r="2.6"/><path d="M-3.8 5.2C-3.8 1.4-2 0 0 0s3.8 1.4 3.8 5.2z"/></g><path d="M19 29V13a6.5 6.5 0 0 1 13 0v16" fill="none" stroke="#ffffff" stroke-width="2.6"/><rect x="21.6" y="17" width="7.8" height="12" rx="1.5" fill="#ffffff"/><path d="M23.4 22.6l1.8 1.9 3.1-3.9" fill="none" stroke="#003078" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
 'anti-steering':'<svg viewBox="0 0 36 36" aria-hidden="true" focusable="false"><rect width="36" height="36" rx="7" fill="#003078"/><path d="M5 29.5h26" stroke="#ffcc00" stroke-width="1.7" stroke-linecap="round"/><path d="M11.2 24.4 14.8 20.6" stroke="#ffcc00" stroke-width="2.4" stroke-linecap="round"/><g fill="#ffcc00" transform="translate(8 23.5)"><circle cx="0" cy="-3.4" r="2.6"/><path d="M-3.8 5.2C-3.8 1.4-2 0 0 0s3.8 1.4 3.8 5.2z"/></g><rect x="15.9" y="12.5" width="2.2" height="17" fill="#ffffff"/><path d="M12.5 5.8h13.2l4.6 4-4.6 4H12.5z" fill="#ffcc00"/><g transform="translate(17.3 9.8) scale(0.62)"><path d="M0 -4.2v8.4" stroke="#003078" stroke-width="1.7" stroke-linecap="round"/><path d="M2.3 -2.2c-.5-1-1.3-1.5-2.3-1.5-1.3 0-2.3.8-2.3 1.9 0 2.6 4.6 1.4 4.6 3.9 0 1.1-1 1.9-2.3 1.9-1 0-1.9-.6-2.4-1.6" fill="none" stroke="#003078" stroke-width="1.7" stroke-linecap="round"/></g><path d="M22.6 7.6v4.2M20.9 10.2l1.7 1.7 1.7-1.7" fill="none" stroke="#003078" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/><rect x="27.8" y="4.8" width="5.4" height="24.7" fill="#ffffff"/><path d="M29.1 17.5l2.8 3.4M31.9 17.5l-2.8 3.4" stroke="#003078" stroke-width="2.1" stroke-linecap="round"/></svg>',
 'parity-price-control':'<svg viewBox="0 0 36 36" aria-hidden="true" focusable="false"><rect width="36" height="36" rx="7" fill="#003078"/><path d="M5 29.5h26" stroke="#ffcc00" stroke-width="1.7" stroke-linecap="round"/><rect x="4" y="6.2" width="28" height="3.2" rx="1.6" fill="#ffffff"/><rect x="15.4" y="7" width="5.2" height="1.6" rx="0.8" fill="#003078"/><circle cx="18" cy="7.8" r="0.65" fill="#ffcc00"/><path d="M10 9.4v2.4M26 9.4v2.4" stroke="#ffcc00" stroke-width="2" stroke-linecap="round"/><circle cx="10" cy="7.8" r="1.5" fill="#ffcc00"/><circle cx="26" cy="7.8" r="1.5" fill="#ffcc00"/><path d="M6 11.8h8v7.2l-4 3.6-4-3.6z" fill="#ffffff"/><path d="M22 11.8h8v7.2l-4 3.6-4-3.6z" fill="#ffffff"/><circle cx="10" cy="14" r="1.2" fill="#003078"/><circle cx="26" cy="14" r="1.2" fill="#003078"/><g transform="translate(10 18.2) scale(0.55)"><path d="M0 -4.2v8.4" stroke="#003078" stroke-width="1.7" stroke-linecap="round"/><path d="M2.3 -2.2c-.5-1-1.3-1.5-2.3-1.5-1.3 0-2.3.8-2.3 1.9 0 2.6 4.6 1.4 4.6 3.9 0 1.1-1 1.9-2.3 1.9-1 0-1.9-.6-2.4-1.6" fill="none" stroke="#003078" stroke-width="1.7" stroke-linecap="round"/></g><g transform="translate(26 18.2) scale(0.55)"><path d="M0 -4.2v8.4" stroke="#003078" stroke-width="1.7" stroke-linecap="round"/><path d="M2.3 -2.2c-.5-1-1.3-1.5-2.3-1.5-1.3 0-2.3.8-2.3 1.9 0 2.6 4.6 1.4 4.6 3.9 0 1.1-1 1.9-2.3 1.9-1 0-1.9-.6-2.4-1.6" fill="none" stroke="#003078" stroke-width="1.7" stroke-linecap="round"/></g><rect x="16.1" y="14.2" width="3.8" height="1.6" rx="0.8" fill="#ffcc00"/><rect x="16.1" y="17.2" width="3.8" height="1.6" rx="0.8" fill="#ffcc00"/><path d="M15.2 25.2 12.2 21.8M20.8 25.2l3-3.4" stroke="#ffcc00" stroke-width="2.4" stroke-linecap="round"/><g fill="#ffcc00" transform="translate(18 24.3)"><circle cx="0" cy="-3.4" r="2.6"/><path d="M-3.8 5.2C-3.8 1.4-2 0 0 0s3.8 1.4 3.8 5.2z"/></g></svg>',
 'refusal-interoperability-access':'<svg viewBox="0 0 36 36" aria-hidden="true" focusable="false"><rect width="36" height="36" rx="7" fill="#003078"/><path d="M5 29.5h26" stroke="#ffcc00" stroke-width="1.7" stroke-linecap="round"/><path d="M6.2 10.6C3.6 12.4 4.8 21 8.6 29.5" fill="none" stroke="#ffffff" stroke-width="2.6" stroke-linecap="round"/><path d="M29.8 14.6c2.6 1.8 1.4 7.9-2.4 14.9" fill="none" stroke="#ffffff" stroke-width="2.6" stroke-linecap="round"/><rect x="6.2" y="7.8" width="6.6" height="5.6" rx="1.8" fill="#ffffff"/><rect x="12.8" y="9.2" width="5" height="2.9" rx="0.7" fill="none" stroke="#ffffff" stroke-width="1.8"/><rect x="13.5" y="10.2" width="3" height="1" fill="#ffffff"/><rect x="23.2" y="11.8" width="6.6" height="5.6" rx="1.8" fill="#ffffff"/><rect x="18.2" y="13.2" width="5" height="3.2" rx="1.6" fill="#ffffff"/><rect x="19.1" y="14.2" width="3" height="1.1" rx="0.55" fill="#003078"/><path d="M18.5 5.5l4.2 4.2M22.7 5.5l-4.2 4.2" stroke="#ffcc00" stroke-width="2.3" stroke-linecap="round"/><g fill="#ffcc00" transform="translate(17 23.8)"><circle cx="0" cy="-3.4" r="2.6"/><path d="M-3.8 5.2C-3.8 1.4-2 0 0 0s3.8 1.4 3.8 5.2z"/></g></svg>',
 'using-business-users-data':'<svg viewBox="0 0 36 36" aria-hidden="true" focusable="false"><rect width="36" height="36" rx="7" fill="#003078"/><path d="M5 29.5h26" stroke="#ffcc00" stroke-width="1.7" stroke-linecap="round"/><path d="M12.6 16.8C16 11.4 19 9.6 22.6 10.2" fill="none" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round" stroke-dasharray="0.1 3.7"/><rect x="20" y="9" width="11" height="19" rx="2" fill="#ffffff"/><circle cx="25.5" cy="18.5" r="3.1" fill="#ffcc00"/><g fill="#ffcc00" transform="translate(9.5 23)"><circle cx="0" cy="-3.4" r="2.6"/><path d="M-3.8 5.2C-3.8 1.4-2 0 0 0s3.8 1.4 3.8 5.2z"/></g></svg>',
 'acquisitions-nascent-rivals':'<svg viewBox="0 0 36 36" aria-hidden="true" focusable="false"><rect width="36" height="36" rx="7" fill="#003078"/><path d="M5 29.5h26" stroke="#ffcc00" stroke-width="1.7" stroke-linecap="round"/><path d="M18.8 18.5a6.2 6.2 0 0 1 12.4 0" fill="none" stroke="#ffffff" stroke-width="2.4"/><g fill="#ffcc00" transform="translate(25 15.8)"><circle cx="0" cy="-3.4" r="2.6"/><path d="M-3.8 5.2C-3.8 1.4-2 0 0 0s3.8 1.4 3.8 5.2z"/></g><path d="M25 9.6c.1-2.4 1.8-4 4.2-4.2-.1 2.4-1.7 4.1-4.2 4.2zM25 9.6c-.1-2.4-1.8-4-4.2-4.2.1 2.4 1.7 4.1 4.2 4.2z" fill="#ffffff"/><path d="M15.8 18.5h18.4l-1.8 11H17.6z" fill="#ffffff"/><path d="M19.5 23.5h11" stroke="#003078" stroke-width="2" stroke-linecap="round"/><path d="M7.9 20.2l-1.1-2.7h5.6l-1.1 2.7z" fill="#ffcc00"/><path d="M7.9 20.2h3.4l.6 1.4c1.9.9 3 2.4 3 4.4 0 2.5-2.2 3.5-5.3 3.5S4.3 28.5 4.3 26c0-2 1.1-3.5 3-4.4z" fill="#ffcc00"/><path d="M9.6 22.6v5.2" stroke="#003078" stroke-width="1.55" stroke-linecap="round"/><path d="M11.1 23.5c-.35-.65-.9-1-1.5-1-.85 0-1.5.55-1.5 1.3 0 1.75 3 1 3 2.6 0 .75-.65 1.3-1.5 1.3-.6 0-1.2-.35-1.55-1" fill="none" stroke="#003078" stroke-width="1.55" stroke-linecap="round"/></svg>',
 'restrictions-switching-multi-homing':'<svg viewBox="0 0 36 36" aria-hidden="true" focusable="false"><rect width="36" height="36" rx="7" fill="#003078"/><path d="M5 29.5h26" stroke="#ffcc00" stroke-width="1.7" stroke-linecap="round"/><g fill="#ffcc00" transform="translate(8.5 23.5)"><circle cx="0" cy="-3.4" r="2.6"/><path d="M-3.8 5.2C-3.8 1.4-2 0 0 0s3.8 1.4 3.8 5.2z"/></g><path d="M16.8 18v-2.7a2.9 2.9 0 0 1 5.8 0V18" fill="none" stroke="#ffffff" stroke-width="2.5"/><rect x="14.2" y="18" width="11" height="8.2" rx="2" fill="#ffffff"/><circle cx="19.7" cy="21.2" r="1.45" fill="#003078"/><path d="M19.7 22.2v1.9" stroke="#003078" stroke-width="1.9" stroke-linecap="round"/><path d="M25.8 12.8h5.4" stroke="#ffcc00" stroke-width="2.4" stroke-linecap="round"/><path d="M29.1 10.2l2.8 2.6-2.8 2.6" fill="none" stroke="#ffcc00" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
 'unfair-trading-frand-access':'<svg viewBox="0 0 36 36" aria-hidden="true" focusable="false"><rect width="36" height="36" rx="7" fill="#003078"/><path d="M8 15 4.8 21.5M8 15l3.2 6.5M28 9.8l-3.2 7.2M28 9.8l3.2 7.2" stroke="#ffffff" stroke-width="1.6"/><path d="M18 12.4V27" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round"/><path d="M8 15 28 9.8" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round"/><rect x="5.2" y="15.6" width="5.6" height="5.6" rx="1" fill="#ffffff" stroke="#003078" stroke-width="1.2"/><g fill="#ffcc00" transform="translate(28 11.6)"><circle cx="0" cy="-3.4" r="2.6"/><path d="M-3.8 5.2C-3.8 1.4-2 0 0 0s3.8 1.4 3.8 5.2z"/></g><path d="M4.2 21.5Q8 24.8 11.8 21.5M24.2 17Q28 20.3 31.8 17" fill="none" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round"/><circle cx="18" cy="12.4" r="2.1" fill="#ffcc00"/><path d="M12.5 28.5h11" stroke="#ffcc00" stroke-width="2.2" stroke-linecap="round"/></svg>',
 'consent-or-pay':'<svg viewBox="0 0 36 36" aria-hidden="true" focusable="false"><rect width="36" height="36" rx="7" fill="#003078"/><path d="M5 29.5h26" stroke="#ffcc00" stroke-width="1.7" stroke-linecap="round"/><path d="M18 21.5v-3.2M18 18.3 10.8 15.6M18 18.3l7.2-2.7" fill="none" stroke="#ffffff" stroke-width="2.3" stroke-linecap="round"/><rect x="5" y="4.5" width="11.6" height="11.6" rx="2.2" fill="#ffffff"/><path d="M7.9 10.4l2.1 2.2 3.8-4.4" fill="none" stroke="#003078" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/><rect x="19.4" y="4.5" width="11.6" height="11.6" rx="2.2" fill="#ffcc00"/><path d="M25.2 6.1v8.4" stroke="#003078" stroke-width="1.9" stroke-linecap="round"/><path d="M27.5 8.1c-.5-1-1.3-1.5-2.3-1.5-1.3 0-2.3.8-2.3 1.9 0 2.6 4.6 1.4 4.6 3.9 0 1.1-1 1.9-2.3 1.9-1 0-1.9-.6-2.4-1.6" fill="none" stroke="#003078" stroke-width="1.9" stroke-linecap="round"/><g fill="#ffcc00" transform="translate(18 23.8)"><circle cx="0" cy="-3.4" r="2.6"/><path d="M-3.8 5.2C-3.8 1.4-2 0 0 0s3.8 1.4 3.8 5.2z"/></g></svg>',
 'dark-patterns':'<svg viewBox="0 0 36 36" aria-hidden="true" focusable="false"><rect width="36" height="36" rx="7" fill="#003078"/><path d="M5 29.5h26" stroke="#ffcc00" stroke-width="1.7" stroke-linecap="round"/><path d="M5 14.5h26l-9.3 8.8v6.2h-7.4v-6.2z" fill="#ffffff"/><path d="M18 17.6v7.6M14.9 22.4 18 25.6l3.1-3.2" fill="none" stroke="#003078" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/><g fill="#ffcc00" transform="translate(18 9.8)"><circle cx="0" cy="-3.4" r="2.6"/><path d="M-3.8 5.2C-3.8 1.4-2 0 0 0s3.8 1.4 3.8 5.2z"/></g></svg>'
};
const ORGAN_BADGE_SVG='<svg viewBox="0 0 36 36" aria-hidden="true" focusable="false"><rect width="36" height="36" rx="7" fill="#003078"/><defs><path id="organStar" d="M0-2.2l.52 1.49L2.09-.68.84.27l.45 1.51L0 .88l-1.29.9.45-1.51L-2.09-.68l1.57.03z"/></defs><g fill="#ffcc00"><use href="#organStar" transform="translate(18 7.5)"/><use href="#organStar" transform="translate(23.25 8.91)"/><use href="#organStar" transform="translate(27.09 12.75)"/><use href="#organStar" transform="translate(28.5 18)"/><use href="#organStar" transform="translate(27.09 23.25)"/><use href="#organStar" transform="translate(23.25 27.09)"/><use href="#organStar" transform="translate(18 28.5)"/><use href="#organStar" transform="translate(12.75 27.09)"/><use href="#organStar" transform="translate(8.91 23.25)"/><use href="#organStar" transform="translate(7.5 18)"/><use href="#organStar" transform="translate(8.91 12.75)"/><use href="#organStar" transform="translate(12.75 8.91)"/></g></svg>';
function renderOrgans(){
  const grid=document.getElementById('organSnapGrid'); if(!grid) return;
  Object.keys(ORGAN_DETAILS).forEach(function(key){
    const d=ORGAN_DETAILS[key]; if(!d||!d.snapshot) return;
    const art=document.createElement('article');
    art.className='snap snap-organ'; art.setAttribute('data-organ',key); art.tabIndex=0; art.setAttribute('role','button'); art.setAttribute('aria-label',d.ariaLabel||'');
    art.innerHTML='<span class="co-badge co-badge-lg organ-badge">'+(ORGAN_BADGES[key]||ORGAN_BADGE_SVG)+'</span><div class="snap-body"><h3>'+d.name+'</h3><p>'+d.snapshot+'</p><div class="snap-foot"><span class="read-more">Read more &rarr;</span></div></div>';
    grid.appendChild(art);
  });
}
function renderCoverage(){
  const hasBox=document.getElementById('coverageHasChips');
  if(hasBox){
    COUNTRIES.filter(function(c){ return c.hasCase; }).forEach(function(c){
      const n=CASES.filter(function(x){ return x.country===c.name; }).length;
      const b=document.createElement('button');
      b.type='button'; b.className='inner-link dpa-link'; b.setAttribute('data-country-filter',c.name);
      b.setAttribute('aria-pressed',coverageCountry===c.name?'true':'false');
      b.setAttribute('aria-label','Show cases linked to '+c.label.replace(/ \*$/,'')+' ('+n+' case'+(n===1?'':'s')+')');
      b.textContent=c.label;
      const arrow=document.createElement('span');
      arrow.setAttribute('aria-hidden','true'); arrow.textContent='\u2192';
      b.appendChild(arrow);
      hasBox.appendChild(b);
    });
  }
  const notesEl=document.getElementById('coverageNotes');
  if(notesEl){
    const notes=COUNTRIES.filter(function(c){ return c.note; }).map(function(c){ return c.note; });
    if(notes.length) notesEl.textContent='* '+notes.join(' ');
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
  /* Up to the six most recent items are shown, newest first (two rows of
     three on desktop); older items stay in news.json unrendered. Ties on
     date go to the item added later in the list, so a newly appended item
     leads its day. */
  const recent=NEWS_ITEMS
    .map(function(item,index){ return {item:item,index:index}; })
    .sort(function(a,b){
      if(a.item.dateISO!==b.item.dateISO) return a.item.dateISO<b.item.dateISO?1:-1;
      return b.index-a.index;
    })
    .slice(0,6)
    .map(function(entry){ return entry.item; });
  recent.forEach(function(item){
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
/* --- What could not be verified: title + body pairs for the About page list, rendered into #unverifiedList on load.
   An entry may carry an items array instead of a body; its points render as a vertical bullet list. --- */
let UNVERIFIED;
function renderUnverified(){
  var container=document.getElementById('unverifiedList');
  if(!container) return;
  UNVERIFIED.forEach(function(entry){
    var details=document.createElement('details');
    var summary=document.createElement('summary');
    summary.textContent=entry.title;
    details.appendChild(summary);
    if(Array.isArray(entry.items)){
      var ul=document.createElement('ul');
      ul.className='unverified-items';
      entry.items.forEach(function(item){
        var li=document.createElement('li');
        li.innerHTML=item;
        ul.appendChild(li);
      });
      details.appendChild(ul);
    }else{
      var p=document.createElement('p');
      p.setAttribute('style','color:var(--muted);font-size:14px');
      p.innerHTML=entry.body;
      details.appendChild(p);
    }
    container.appendChild(details);
  });
}
/* --- Data tables: the fourteen record tables live in assets/data/, one
   JSON file per table, and are loaded here before anything renders.
   Each table is declared with let where its inline const definition
   used to be; the fetches run in parallel and the startup calls below
   run only once every table has arrived, in the same order they ran
   when the tables were inline (case grids and filter dropdowns first,
   then the tag cloud / filter pass and the static-date rewrite, then
   the section renders). If any fetch fails the error is logged and
   nothing renders, rather than rendering with missing tables. --- */
function loadDataTable(url){
  return fetch(url).then(function(r){
    if(!r.ok) throw new Error("Could not load "+url+" (HTTP "+r.status+")");
    return r.json();
  });
}
Promise.all([
  loadDataTable("assets/data/news.json"),
  loadDataTable("assets/data/site_meta.json"),
  loadDataTable("assets/data/cases.json"),
  loadDataTable("assets/data/case_tags.json"),
  loadDataTable("assets/data/law_groups.json"),
  loadDataTable("assets/data/laws.json"),
  loadDataTable("assets/data/companies.json"),
  loadDataTable("assets/data/organs.json"),
  loadDataTable("assets/data/practices.json"),
  loadDataTable("assets/data/fines.json"),
  loadDataTable("assets/data/countries.json"),
  loadDataTable("assets/data/unverified.json"),
  loadDataTable("assets/data/civil_society.json"),
  loadDataTable("assets/data/case_actors.json")
]).then(function(tables){
  NEWS_ITEMS=tables[0];
  SITE_META=tables[1];
  CASES=tables[2];
  CASE_TAGS=tables[3];
  LAW_GROUPS=tables[4];
  LAW_DETAILS=tables[5];
  COMPANY_DETAILS=tables[6];
  ORGAN_DETAILS=tables[7];
  PRACTICE_DETAILS=tables[8];
  FINES=tables[9];
  COUNTRIES=tables[10];
  UNVERIFIED=tables[11];
  CIVIL_DETAILS=tables[12];
  CASE_ACTORS=tables[13];
  document.getElementById('commissionGrid').innerHTML = CASES.filter(c=>c.enforcer==='EC').map(c=>card(c)).join('');
  document.getElementById('dpaGrid').innerHTML = CASES.filter(c=>c.enforcer==='DPA').map(c=>card(c)).join('');
  fillFilterDropdowns();
  apply();
  /* A: rewrite every static date on the page into the compact slash form. */
  fmtDatesInDOM(document.querySelector('header.top'));
  fmtDatesInDOM(document.querySelector('main'));
  fmtDatesInDOM(document.querySelector('.site-footer'));
  applySiteMeta();
  fillDerivedStats();
  fillLawGroups();
  renderUnverified();
  renderLaws();
  renderPractices();
  renderCompanies();
  renderOrgans();
  renderCivilSociety();
  renderCoverage();
  renderNews();
  renderAll();
  renderTable();
}).catch(function(err){ console.error(err); });

