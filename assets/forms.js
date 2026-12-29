(() => {
const frame=document.getElementById('google-interest-frame');
if (!frame) return;
const en=document.documentElement.lang==='en', q=new URLSearchParams(location.search);
const service={'Ontdek AI Intro':'Ontdek AI Intro / Discover AI Intro','Ontdek AI Praktijk':'Ontdek AI Praktijk / Discover AI Practice','AI Video Creation':'AI Video Creation','Individuele coaching':'Individuele coaching / Individual coaching','Corporate workshops':'Corporate workshops','AI-advies':'AI-advies / AI advisory','Project Management':'Project Management','ICT & Business Advisory':'ICT & Business Advisory','Anders / nog niet zeker':'Anders / Other or undecided'};
const formats={'Geen voorkeur':'Geen voorkeur / No preference','Fysiek':'Fysiek / In person','Live online':'Live online via Google Meet','In-company':'In-company'};
const lang={'Nederlands':'Nederlands / Dutch','Engels':'Engels / English','Geen voorkeur':'Geen voorkeur / No preference'};
const url=new URL(frame.src);const d=q.get('dienst'),v=q.get('vorm'),l=q.get('taal'),date=q.get('datum');
if(Object.prototype.hasOwnProperty.call(service,d))url.searchParams.set('entry.37205709',service[d]);
if(Object.prototype.hasOwnProperty.call(formats,v))url.searchParams.set('entry.899064179',formats[v]);
if(Object.prototype.hasOwnProperty.call(lang,l))url.searchParams.set('entry.267787907',lang[l]);else if(en)url.searchParams.set('entry.267787907',lang.Engels);
if(date&&/^\d{4}-\d{2}-\d{2}$/.test(date)&&Number.isFinite(Date.parse(date))){let pretty=new Intl.DateTimeFormat(en?'en-GB':'nl-NL',{dateStyle:'long',timeZone:'UTC'}).format(new Date(date));if(q.get('voorbeeld')==='1')pretty+=(en?' (example, not confirmed)':' (voorbeeld, niet bevestigd)');else if(q.get('tentatief')==='1')pretty+=(en?' (tentative, not confirmed)':' (tentatief, niet bevestigd)');url.searchParams.set('entry.592209745',pretty)}
if(url.href!==frame.src)frame.src=url.href;
const fallback=document.getElementById('google-interest-link');url.searchParams.delete('embedded');fallback.href=url.href;
})();