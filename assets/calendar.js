
const calendars=document.querySelectorAll('[data-events]');
const englishCalendar=document.documentElement.lang==='en';
const trCal=(nl,en)=>englishCalendar?en:nl;
const titlesEN={'Ontdek AI Intro':'Discover AI Intro','Ontdek AI Praktijk':'Discover AI Practice','Individuele coaching':'Individual coaching'};
const formatEN={'Fysiek in Paramaribo':'In person in Paramaribo','Live online via Google Meet':'Live online via Google Meet'};
const descriptionsEN={'Voorstel · online video-editie':'Proposal · online video edition','Voorstel · vervolgtraining':'Proposal · follow-up training','Voorstel · online editie':'Proposal · online edition','Waarschijnlijke datum · nog niet bevestigd':'Likely date · not yet confirmed','Optionele extra editie, afhankelijk van belangstelling':'Optional additional session, depending on interest'};
if(calendars.length){
const el=(tag,cls,txt)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(txt)n.textContent=txt;return n};
const known=['Ontdek AI Intro','Ontdek AI Praktijk','AI Video Creation','Individuele coaching','Corporate workshops'];
function dateValid(e){return e && typeof e.title==='string' && typeof e.end==='string' && Number.isFinite(Date.parse(e.end)) && Date.parse(e.end)>Date.now()}
function link(e){const params=new URLSearchParams();if(known.includes(e.service))params.set('dienst',e.service);if(['Fysiek','Live online','In-company'].includes(e.format))params.set('vorm',e.format);if(e.start&&/^\d{4}-\d{2}-\d{2}/.test(e.start))params.set('datum',e.start.slice(0,10));if(e.example)params.set('voorbeeld','1');if(e.tentative)params.set('tentatief','1');return (englishCalendar?'/en/contact/':'/contact/')+(params.size?'?'+params.toString():'')+'#interesse'}
function make(e,featured){const article=el('article',featured?'event-feature':'event-row');const details=el('div','event-details');
if(e.dateNumber&&e.dateMonth){const date=el('div','date-tile');date.append(el('b','',e.dateNumber),el('span','',e.dateMonth));article.append(date)}
details.append(el('div','promo-status',e.example?trCal('VOORBEELD · NIET BEVESTIGD','EXAMPLE · NOT CONFIRMED'):e.tentative?trCal('TENTATIEF · NOG NIET BEVESTIGD','TENTATIVE · NOT CONFIRMED'):e.type==='promotion'?trCal('ACTUELE ACTIE','CURRENT OFFER'):trCal('AANKOMENDE WORKSHOP','UPCOMING WORKSHOP')),el('h3','',englishCalendar?(e.titleEn||titlesEN[e.title]||e.title):e.title));if(e.dateLabel)details.append(el('p','event-date',englishCalendar?(e.dateLabelEn||(e.start?new Intl.DateTimeFormat('en-GB',{weekday:'short',day:'numeric',month:'long',timeZone:'America/Paramaribo'}).format(new Date(e.start)):e.dateLabel)):e.dateLabel));if(e.formatLabel)details.append(el('p','',englishCalendar?(e.formatLabelEn||formatEN[e.formatLabel]||e.formatLabel):e.formatLabel));if(e.description)details.append(el('p','event-detail',englishCalendar?(e.descriptionEn||descriptionsEN[e.description]||e.description):e.description));if(e.flyer && /^\/assets\/[a-zA-Z0-9_.-]+\.(?:png|jpe?g|webp)$/.test(e.flyer)){const image=el('img','event-flyer');image.src=e.flyer;image.alt=trCal('Promotieflyer bij ','Promotional flyer for ')+e.title;article.append(image)}
const button=el('a','btn btn-dark',(e.example||e.tentative)?trCal('Interesse in deze training','Interested in this training'):trCal('Registreer uw interesse','Register your interest'));button.href=link(e);details.append(button);article.append(details);return article}
fetch('/assets/agenda.json',{cache:'no-cache'}).then(r=>{if(!r.ok)throw Error('agenda');return r.json()}).then(data=>{
const approved=e=>dateValid(e)&&e.approved===true;
const sort=(a,b)=>Date.parse(a.start||a.end)-Date.parse(b.start||b.end);
const workshops=(Array.isArray(data.workshops)?data.workshops:[]).filter(approved).sort(sort).map(e=>({...e,type:'workshop'}));
const promos=(Array.isArray(data.promoties)?data.promoties:[]).filter(approved).map(e=>({...e,type:'promotion'}));
const examples=data.showExamples===true&&Array.isArray(data.examples)?data.examples.filter(dateValid).sort(sort).map(e=>({...e,example:true,type:'workshop'})):[];
for(const node of calendars){
 const featured=node.dataset.events==='featured';
 const actual=featured?[...promos,...workshops].slice(0,2):workshops;
 const items=actual.length?actual:featured?examples.slice(0,2):examples;
 if(!items.length)continue;
 const nodes=[];
 if(!actual.length&&examples.length)nodes.push(el('div','example-banner',trCal('Fictieve voorbeeldplanning · januari 2027 · niet bevestigd','Fictional example schedule · January 2027 · not confirmed')));
 let group=null;
 for(const e of items){if(!featured&&e.monthLabel&&e.monthLabel!==group){group=e.monthLabel;nodes.push(el('h3','month-label',englishCalendar?(e.monthLabelEn||(e.start?new Intl.DateTimeFormat('en-GB',{month:'long',year:'numeric',timeZone:'America/Paramaribo'}).format(new Date(e.start)):group)):group))}nodes.push(make(e,featured))}
 node.replaceChildren(...nodes);
}}).catch(()=>{});
}
