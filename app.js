const $=id=>document.getElementById(id);
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const EN={x1:'VAT / company no. (optional)',x2:'Number of employees',x3:'Invoices/documents per month',x4:'Preferred contact',x5:'Best time',e1:'Request a proposal',e2:'Step 1 of 3 · Your profile',e3:'Main service',e4:'Your contact details',e5:'Step 2 of 3 · So we can reply',e7:'Phone or mobile',e9:'Tell us about your case',e10:'Step 3 of 3 · The more detail, the better the proposal',e11:'Message',e12:'I have read and accept the <a href="privacidade.html" target="_blank">privacy policy</a> and authorise the processing of my data to answer this request.',e13:'Back',e14:'Request sent',e16:'New request',e17:'View on Google Maps',skip:'Skip to content',tb1:'Careers',tb2:'Send documents',tb3:'Contact',n1:'Services',n2:'International',n3:'Tax calendar',n4:'About us',n5:'FAQ',cta:'Contact us',cta2:'Request a proposal',
s1a:'We are NOXX.',s1b:'Accounting',s1c:'for life.',s1d:'Meet NOXX',s2a:'Since 1972',s2b:'alongside companies',s2c:'and families.',s2d:'Our story',s3a:'20+ nationalities.',s3b:'One team,',s3c:'in Portuguese and English.',s3d:'Contact us',next:'Next',
h0:'Certified accountants · Lisbon · since 1972',h1a:'We are NOXX.',h1b:'Accounting',h1c:'for life.',h2:'For more than 50 years we have supported companies, families and people moving to Portugal. A close team of certified accountants, in Portuguese and English, taking care of the numbers so you can focus on what matters.',h3:'Request a proposal',h4:'Meet NOXX',h5:'years',h6:'clients',h7:'nationalities',h8:'service',p0:'Who leads',p0b:'NOXX',p2:'Chief Operating Officer (COO)',p4:'Responsible for the management and operations of NOXX since 2022. Previously, administrative director for seven years (2015–2022). Executive Master in Management from Universidade Católica Portuguesa.',p5:'Talk to NOXX',p3:'A close leadership that knows clients by name and follows every case with the team.',f0:'Official services',f1:'The government portals you will use most, in one place.',u0:'Many numbers, one team',u1:'Years of experience',u2:'Clients',u3:'Nationalities',u4:'Client profiles',u5:'Working languages',
v0:'Expertise',v1:'A team of certified accountants supporting companies, freelancers, individuals and international clients with every obligation, from day-to-day work to the big decisions.',
a0:'Deadlines that matter',a1:'Next deadline',a2:'days',a3:'hours',a4:'min',a5:'sec',a6:'Let NOXX handle it',a7:'Calendar',a8:'Usual general dates. They can change by law or extension; we always confirm your case.',a9:'Get reminders',
b0:'More than numbers,',b0b:'a relationship of trust',b1:'Since 1972 NOXX has supported companies and families in Lisbon. Today we are a multidisciplinary team of certified accountants, with clients from more than 20 nationalities.',b2:'We turn tax into clear decisions, anticipate deadlines and stay close all year round, not only when returns are due.',b3:"Let's talk",
i0:'New to Portugal?',i0b:'We speak your language.',i1:'If you have recently arrived in Portugal or want to open a business here, we explain the Portuguese tax system simply and handle the legal obligations so you can start with confidence.',i2:'Talk to our international team',i3:'nationalities supported',i4:'service',i5:'team, from start to finish',
n6:'News',w0:'Tax news',w1:'News selected by NOXX from the Order of Certified Accountants, the State Budget and specialist press. Summaries are ours: always read the original source and talk to us before deciding.',l0:'The essentials of tax, once a month',l1:'This month\'s deadlines, changes in the law and what they mean for you. No spam; unsubscribe anytime.',l2:'Your e-mail',l3:'Subscribe',l4:'I agree to receive the NOXX newsletter and know I can unsubscribe at any time. <a href="privacidade.html" target="_blank">Privacy</a>',q0:'Frequently asked questions',q1:"Can't find what you need? Ask our assistant, call or write to us: we reply on business days.",q2:'Ask our assistant',r0:'Careers',r1:"We're hiring: Accounting Technician",r2:'Send CV',r3:'Send us your application',r4:'Accounting Technician · Lisbon',r7:'Message (optional)',r8:'I have read and accept the <a href="privacidade.html" target="_blank">privacy policy</a> and authorise the processing of my data for this recruitment process.',r9:'Close',r10:'Send application',r11:'Application sent',
c0:'Contact us',c1:'Phone',c2:'Address',c3:'Hours',c4:'Monday to Friday<br>9:00–13:00 · 14:00–18:00',c5:'Already a NOXX client? Your review helps others find us.',c6:'Review us on Google',c7:'Request a proposal',c8:'General enquiry',c9:'Name',c10:'Company (optional)',c11:'Phone',c12:'Profile',c13:'How can we help?',c14:'I agree that NOXX may use this data to reply to my request.',c15:'Your request goes to our team and we reply on business days.',c16:'Send request',c17:'Thank you!',c18:'We received your request and will reply on business days. (Preview: nothing was sent.)',ce:'Required',ce2:'Invalid e-mail',
o1:'Certified accountants since 1972',o2:'Companies',o3:'Freelancers',o4:'Individuals',o5:'Follow us',o6:'Complaints Book',o7:'© 2026 NOXX. All rights reserved.',o8:'Privacy policy',o9:'Cookies',o10:'Dispute resolution',o11:'Legal information',o12:'Certified accountants registered with the OCC',k1:'Call'};
const PT={};document.querySelectorAll('[data-i]').forEach(e=>{PT[e.dataset.i]??=e.innerHTML});

const D={pt:{
 slides:['Desde 1972 ao lado de empresas e famílias','+20 nacionalidades, uma só equipa','Somos a NOXX. Contabilidade para a vida.'],
 cats:['Todos','Particulares','Empresas','Independentes','Internacional'],
 cards:[[1,'Portal das Finanças','Entregar e consultar o IRS, pagar impostos e ver a sua situação fiscal','https://www.portaldasfinancas.gov.pt',3],[1,'e-Fatura','Confirmar as faturas que contam para as deduções do IRS','https://faturas.portaldasfinancas.gov.pt',4],[3,'Segurança Social Direta','Declaração trimestral, contribuições e situação contributiva','https://app.seg-social.pt',1],[2,'ePortugal','Criar uma empresa, alterar a atividade e outros serviços públicos online','https://eportugal.gov.pt',0],[4,'Portal das Finanças','Pedir o NIF e tratar da representação fiscal de não residentes','https://www.portaldasfinancas.gov.pt',2],[2,'Diário da República','Consultar a legislação fiscal e laboral publicada oficialmente','https://diariodarepublica.pt',5],[9,'Ordem dos Contabilistas','Notícias e informação técnica da Ordem dos Contabilistas Certificados','https://www.occ.pt',0]],
 more:'Abrir site oficial',
 sv:[['Contabilidade organizada','Registos, reconciliações e fecho de contas com rigor, para que a sua empresa esteja sempre em conformidade.',['Contabilidade organizada','Reconciliação bancária','Relatórios de gestão','Fecho de contas anual']],
  ['Fiscalidade','Cumprimento de todas as obrigações fiscais e planeamento para pagar o imposto justo, sem surpresas.',['Declarações periódicas de IVA','IRC: Modelo 22','IES','Planeamento fiscal']],
  ['IRS e particulares','Preparação e entrega do IRS com análise do regime mais favorável para o seu agregado.',['IRS de residentes e não residentes','Rendimentos prediais e de capitais','Validação de faturas no e-Fatura','Resposta a notificações da AT']],
  ['Trabalhadores independentes','Acompanhamento de ENI e trabalhadores por conta própria, das faturas-recibo à Segurança Social.',['Início e alteração de atividade','Declaração trimestral à Segurança Social','IVA e retenções na fonte','Regime simplificado ou organizado']],
  ['Processamento salarial','Salários processados a tempo e conforme a lei, com toda a comunicação obrigatória.',['Recibos de vencimento','DMR e Segurança Social','Relatório Único','Gestão administrativa de pessoal']],
  ['Consultoria e constituição','Apoio na criação da empresa e nas decisões de gestão que fazem crescer o negócio.',['Constituição de sociedades','Escolha da forma jurídica','Análise financeira','Apoio à decisão']]],
 ev:[['Segurança Social','Declaração trimestral (independentes)',[2027,0,31]],['IRS','Abre a entrega do IRS',[2027,3,1]],['IRC · IMI','Modelo 22 e 1.ª prestação do IMI',[2027,4,31]],['IRS','Fim da entrega do IRS',[2027,5,30]],['Empresas','IES',[2027,6,15]]],
 M:['jan','fev','mar','abr','mai','jun','jul','ago','set','out','nov','dez'],
 mq:['Contabilidade para a vida','Accounting for life'],
 vals:[['Proximidade','Contacto próximo e contínuo durante todo o ano.'],['Rigor técnico','Equipa experiente, com visão estratégica.'],['Serviço à medida','Cada cliente é único; a proposta também.'],['Visão internacional','Clientes de mais de 20 nacionalidades.']],
 itags:['Início de atividade','Constituição de sociedades','Sistema fiscal português','IRS de residentes e não residentes','Atendimento em inglês'],
 qs:[['Quanto custa ter a NOXX como contabilista?','Cada proposta é feita à medida, conforme o perfil, o volume de documentos e os serviços de que precisa. Peça uma proposta sem compromisso.'],['Posso mudar de contabilista a meio do ano?','Sim. Explicamos os passos e acompanhamos a passagem de pasta e os prazos em curso, para que nada fique para trás.'],['Tratam do IRS de particulares?','Sim. Preparamos e entregamos o IRS e analisamos o regime mais favorável para o seu agregado.'],['Atendem em inglês?','Sim. Acompanhamos clientes de mais de 20 nacionalidades, em português e em inglês.'],['Como envio os meus documentos?','Pode enviar por e-mail para archive@noxx.pt ou entregar no escritório, na Rua Castilho, em Lisboa.']],
 ncats:['Todas','Ordem','OE 2027','Empresas','Particulares'],
 read:'Ler na fonte',
 nlok:'Obrigado! A sua subscrição foi registada.',nlfail:'Não foi possível registar agora. Tente novamente mais tarde.',nlbad:'Indique um e-mail válido e aceite a subscrição.',
 pf:['Empresa','Independente / ENI','Particular','Internacional'],
 svcta:'Pedir proposta para este serviço',f3:{next:'Continuar',send:'Enviar pedido',other:'Ainda não sei / outro assunto',err0:'Escolha o seu perfil para continuar.',err1:'Indique o seu nome e um e-mail válido.',err2:'Para enviar, aceite o tratamento dos dados.',thanks:'Obrigado, {n}. Recebemos o seu pedido e respondemos em dias úteis.',sending:'A enviar…',fail:'Não foi possível enviar agora. Tente novamente ou escreva para <a href="mailto:financeiro@noxx.pt">financeiro@noxx.pt</a>.',l1:'Perfil',l2:'Serviço'},
 fx:{w:['Prefiro não indicar','Sem trabalhadores','1 a 5','6 a 20','21 a 50','Mais de 50'],d:['Prefiro não indicar','Até 50','51 a 200','201 a 500','Mais de 500'],c:['Indiferente','Por e-mail','Por telefone'],h:['Indiferente','De manhã (9h–13h)','À tarde (14h–18h)']}
},en:{
 slides:['Since 1972 alongside companies and families','20+ nationalities, one team','We are NOXX. Accounting for life.'],
 cats:['All','Individuals','Companies','Freelancers','International'],
 cards:[[1,'Tax Portal','File and check your IRS, pay taxes and see your tax status','https://www.portaldasfinancas.gov.pt',3],[1,'e-Fatura','Confirm the invoices that count for IRS deductions','https://faturas.portaldasfinancas.gov.pt',4],[3,'Social Security Online','Quarterly return, contributions and contribution status','https://app.seg-social.pt',1],[2,'ePortugal','Set up a company, change your activity and other public services online','https://eportugal.gov.pt',0],[4,'Tax Portal','Get a NIF and arrange tax representation for non-residents','https://www.portaldasfinancas.gov.pt',2],[2,'Official Gazette','Read tax and labour law as officially published','https://diariodarepublica.pt',5],[9,'Order of Accountants','News and technical information from the Order of Certified Accountants','https://www.occ.pt',0]],
 more:'Open official site',
 sv:[['Accounting','Records, reconciliations and year-end closing done rigorously, so your company is always compliant.',['Full accounting','Bank reconciliation','Management reports','Year-end closing']],
  ['Tax','Every tax obligation met, plus planning so you pay the right tax, with no surprises.',['Periodic VAT returns','Corporate tax: Modelo 22','IES','Tax planning']],
  ['Personal income tax','IRS prepared and filed, with analysis of the most favourable option for your household.',['IRS for residents and non-residents','Rental and capital income','Checking invoices on e-Fatura','Replies to tax authority notices']],
  ['Freelancers','Support for sole traders and the self-employed, from invoices to Social Security.',['Opening or changing activity','Quarterly Social Security return','VAT and withholding tax','Simplified or full regime']],
  ['Payroll','Salaries processed on time and by the book, with all mandatory reporting.',['Payslips','DMR and Social Security','Single Report (Relatório Único)','HR administration']],
  ['Consulting and incorporation','Help setting up your company and with the decisions that grow it.',['Company incorporation','Choosing the legal form','Financial analysis','Decision support']]],
 ev:[['Social Security','Quarterly return (freelancers)',[2027,0,31]],['IRS','IRS filing opens',[2027,3,1]],['Corporate tax · IMI','Modelo 22 and 1st IMI instalment',[2027,4,31]],['IRS','IRS filing closes',[2027,5,30]],['Companies','IES',[2027,6,15]]],
 M:['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'],
 mq:['Accounting for life','Contabilidade para a vida'],
 vals:[['Closeness','Close, continuous contact all year round.'],['Technical rigour','An experienced team with strategic vision.'],['Tailored service','Every client is unique; so is the proposal.'],['International view','Clients from more than 20 nationalities.']],
 itags:['Opening your activity','Company incorporation','Portuguese tax system','IRS for residents and non-residents','Service in English'],
 qs:[['How much does NOXX cost?','Every proposal is tailored to your profile, document volume and the services you need. Request a proposal with no obligation.'],['Can I switch accountants mid-year?','Yes. We explain the steps and handle the handover and ongoing deadlines so nothing is missed.'],['Do you handle personal tax returns?','Yes. We prepare and file IRS and look for the most favourable option for your household.'],['Do you work in English?','Yes. We support clients from more than 20 nationalities, in Portuguese and English.'],['How do I send my documents?','By e-mail to archive@noxx.pt or in person at our office on Rua Castilho, Lisbon.']],
 ncats:['All','Order','Budget 2027','Companies','Individuals'],
 read:'Read the source',
 nlok:'Thank you! Your subscription has been saved.',nlfail:'We could not save it right now. Please try again later.',nlbad:'Enter a valid e-mail and accept the subscription.',
 pf:['Company','Freelancer / sole trader','Individual','International'],
 svcta:'Request a proposal for this service',f3:{next:'Continue',send:'Send request',other:'Not sure yet / other matter',err0:'Choose your profile to continue.',err1:'Please enter your name and a valid e-mail.',err2:'To send, please accept the data processing.',thanks:'Thank you, {n}. We received your request and will reply on business days.',sending:'Sending…',fail:'We could not send it right now. Please try again or write to <a href="mailto:financeiro@noxx.pt">financeiro@noxx.pt</a>.',l1:'Profile',l2:'Service'},
 fx:{w:['Prefer not to say','No employees','1 to 5','6 to 20','21 to 50','More than 50'],d:['Prefer not to say','Up to 50','51 to 200','201 to 500','More than 500'],c:['No preference','By e-mail','By phone'],h:['No preference','Morning (9:00–13:00)','Afternoon (14:00–18:00)']}
}};
let L='pt';

/* card art: abstract compositions in the NOXX palette */
const ART=[
 '<rect width="300" height="350" fill="#16385F"/><g fill="none" stroke-linecap="round"><path d="M40 40l220 270" stroke="#fff" stroke-opacity=".9" stroke-width="34"/><path d="M40 310l80-100" stroke="#9DB03F" stroke-width="34"/><path d="M180 140l80-100" stroke="#fff" stroke-opacity=".35" stroke-width="34"/></g>',
 '<rect width="300" height="350" fill="#375F8D"/><g fill="none" stroke="#fff" stroke-opacity=".35"><circle cx="150" cy="175" r="40"/><circle cx="150" cy="175" r="75"/><circle cx="150" cy="175" r="110"/><circle cx="150" cy="175" r="145"/></g><circle cx="150" cy="175" r="22" fill="#9DB03F"/>',
 '<rect width="300" height="350" fill="#20466f"/><g fill="none" stroke="#fff" stroke-opacity=".4" stroke-width="1.5"><circle cx="150" cy="175" r="105"/><ellipse cx="150" cy="175" rx="45" ry="105"/><ellipse cx="150" cy="175" rx="80" ry="105"/><path d="M45 175h210M60 120h180M60 230h180"/></g><circle cx="110" cy="140" r="7" fill="#9DB03F"/><circle cx="200" cy="205" r="7" fill="#9DB03F"/>',
 '<rect width="300" height="350" fill="#e9eef4"/><g fill="#16385F"><rect x="50" y="210" width="34" height="90"/><rect x="100" y="170" width="34" height="130"/><rect x="150" y="120" width="34" height="180"/></g><rect x="200" y="70" width="34" height="230" fill="#9DB03F"/><path d="M40 300h220" stroke="#16385F" stroke-width="2"/>',
 '<rect width="300" height="350" fill="#869E4F"/><g fill="none" stroke="#fff" stroke-width="3" stroke-opacity=".8"><rect x="70" y="70" width="160" height="210" rx="4"/><path d="M95 115h110M95 145h110M95 175h70"/></g><path d="M160 230l22 22 42-48" fill="none" stroke="#16385F" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>',
 '<rect width="300" height="350" fill="#16385F"/><g fill="#fff" fill-opacity=".1"><circle cx="90" cy="120" r="34"/><circle cx="210" cy="120" r="34"/><circle cx="150" cy="200" r="40"/></g><path d="M60 300c10-50 50-70 90-70s80 20 90 70" fill="#9DB03F"/><circle cx="150" cy="190" r="30" fill="#fff" fill-opacity=".9"/>'
];
let cat=0,focoReady=false;
function renderFoco(){const d=D[L];
 $('chips').innerHTML=d.cats.map((c,i)=>`<button type="button" aria-pressed="${i===cat}" data-c="${i}">${c}</button>`).join('');
 $('track').innerHTML=d.cards.map(c=>`<article class="card${cat&&c[0]!==cat?' hide':''}"><a class="im" href="${c[3]}" target="_blank" rel="noopener" tabindex="-1" aria-hidden="true"><svg viewBox="0 0 300 350" preserveAspectRatio="xMidYMid slice">${ART[c[4]]}</svg></a><span class="lbl">${c[1]}</span><h3>${c[2]}</h3><a class="go" href="${c[3]}" target="_blank" rel="noopener"><span>${d.more}</span><span class="ar"></span></a></article>`).join('');
 if(focoReady)requestAnimationFrame(()=>{$('track').scrollLeft=0;updPl()});focoReady=true;}
$('chips').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;cat=+b.dataset.c;renderFoco()});
function step(){const c=$('track').querySelector('.card:not(.hide)');return c?c.getBoundingClientRect().width+26:300}
$('cp').onclick=()=>$('track').scrollBy({left:-step(),behavior:RM?'auto':'smooth'});
$('cn').onclick=()=>$('track').scrollBy({left:step(),behavior:RM?'auto':'smooth'});
function updPl(){const t=$('track'),max=t.scrollWidth-t.clientWidth,w=t.clientWidth/t.scrollWidth*100;const b=$('plb');b.style.width=Math.min(100,w)+'%';b.style.left=(max>0?t.scrollLeft/max*(100-w):0)+'%';$('cp').disabled=t.scrollLeft<4;$('cn').disabled=t.scrollLeft>max-4;$('cp').classList.toggle('f',!$('cp').disabled);$('cn').classList.toggle('f',!$('cn').disabled)}
new ResizeObserver(()=>updPl()).observe($('track')); /* mede depois do layout, sem forçar reflow */
let plRaf=0;const updPlR=()=>{if(!plRaf)plRaf=requestAnimationFrame(()=>{plRaf=0;updPl()})};$('track').addEventListener('scroll',updPlR,{passive:true});addEventListener('resize',updPlR,{passive:true});

/* hero slider */
let cur=0,timer=null;const DUR=7000;const sls=[...document.querySelectorAll('.sl')],bgs=[...document.querySelectorAll('.bg')],bars=[...$('bars').children];
function go(n){cur=(n+3)%3;sls.forEach((s,i)=>{s.classList.toggle('on',i===cur);s.setAttribute('aria-hidden',i!==cur);s.inert=i!==cur});bgs.forEach((b,i)=>b.classList.toggle('on',i===cur));
 bars.forEach((b,i)=>{b.className=i<cur?'done':'';if(i===cur){requestAnimationFrame(()=>requestAnimationFrame(()=>{if(cur===i)b.className=RM?'done':'run'}))}});
 $('cnt').textContent=(cur+1)+'/3';const nx=$('nxt');nx.style.opacity=0;setTimeout(()=>{nx.textContent=D[L].slides[cur];nx.style.opacity=1},200);
 clearTimeout(timer);if(!RM)timer=setTimeout(()=>{if(!$('hero').classList.contains('paused'))go(cur+1);else waitResume()},DUR)}
function waitResume(){const h=$('hero');const f=()=>{h.removeEventListener('mouseleave',f);go(cur+1)};h.addEventListener('mouseleave',f)}
$('hero').style.setProperty('--dur',DUR+'ms');
$('pv').onclick=()=>go(cur-1);$('nv').onclick=()=>go(cur+1);
$('hero').addEventListener('mouseenter',()=>$('hero').classList.add('paused'));
$('hero').addEventListener('mouseleave',()=>$('hero').classList.remove('paused'));
let tx0=null;$('hero').addEventListener('touchstart',e=>tx0=e.touches[0].clientX,{passive:true});$('hero').addEventListener('touchend',e=>{if(tx0==null)return;const dx=e.changedTouches[0].clientX-tx0;if(Math.abs(dx)>50)go(cur+(dx<0?1:-1));tx0=null});

/* odometers */
function buildOdo(el){const v=el.dataset.v;el.innerHTML='';el.setAttribute('aria-label',v);[...v].forEach(ch=>{if(/\d/.test(ch)){const c=document.createElement('span');c.className='c';c.innerHTML='<span>'+[0,1,2,3,4,5,6,7,8,9].map(n=>`<span>${n}</span>`).join('')+'</span>';c.dataset.d=ch;el.appendChild(c)}else{const s=document.createElement('span');s.className='s';s.textContent=ch;el.appendChild(s)}})}
function runOdo(el){[...el.querySelectorAll('.c')].forEach((c,i)=>{const col=c.firstChild;col.style.transitionDelay=(i*.15)+'s';col.style.transform=`translateY(-${c.dataset.d}em)`})}
document.querySelectorAll('.odo').forEach(buildOdo);

/* services */
let open=0;
function renderSv(){$('svl').innerHTML=D[L].sv.map((s,i)=>`<div class="sv${i===open?' op':''}"><button type="button" aria-expanded="${i===open}" data-k="${i}"><span class="no">0${i+1}</span><h3>${s[0]}</h3><span class="pm"><svg width="18" height="18"><use href="#pl"/></svg></span></button><div class="bd"><div><div class="in2"><p>${s[1]}</p><ul>${s[2].map(x=>`<li>${x}</li>`).join('')}</ul><a class="bt sm" href="#contactos" data-sv="${i}"><span>${D[L].svcta}</span><span class="ar"></span></a></div></div></div></div>`).join('')}
$('svl').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const k=+b.dataset.k;open=open===k?-1:k;document.querySelectorAll('.sv').forEach((s,i)=>{s.classList.toggle('op',i===open);s.firstChild.setAttribute('aria-expanded',i===open)})});

/* agenda */
function dt(a){return new Date(a[0],a[1],a[2],23,59,59)}
function fmt(a){const d=D[L];return L==='pt'?`${a[2]} ${d.M[a[1]]} ${a[0]}`:`${a[2]} ${d.M[a[1]]} ${a[0]}`}
function renderEv(){const now=new Date();$('evs').innerHTML=D[L].ev.map(e=>`<div class="ev${dt(e[2])<now?' pa':''}"><span class="lbl">${e[0]}</span><h4>${e[1]}</h4><time>${fmt(e[2])}</time></div>`).join('')}
function tick(){const now=new Date(),n=D[L].ev.find(e=>dt(e[2])>now);if(!n)return;$('nxT').textContent=n[1];$('nxD').textContent=fmt(n[2]);let s=Math.max(0,(dt(n[2])-now)/1000|0);$('cdd').textContent=s/86400|0;s%=86400;$('cdh').textContent=String(s/3600|0).padStart(2,'0');s%=3600;$('cdm').textContent=String(s/60|0).padStart(2,'0');$('cds').textContent=String(s%60).padStart(2,'0')}
setInterval(tick,1000);

/* marquee (scroll-linked + slow drift) */
function renderMq(){const d=D[L].mq;const one=`<span><b data-t="${d[0]}"></b><svg><use href="#nm"/></svg><b data-t="${d[1]}"></b><svg><use href="#xm"/></svg></span>`;$('mqt').innerHTML=one.repeat(4)}
let drift=0,mqTop=0,mqHalf=1,mqVis=false,mqRaf=0;
function mqMeasure(){const m=$('mqt');mqTop=m.getBoundingClientRect().top+scrollY;mqHalf=m.scrollWidth/2||1}
function mqFrame(){mqRaf=0;if(!mqVis)return;drift+=.35;const sc=(innerHeight-(mqTop-scrollY))*.45;$('mqt').style.transform=`translateX(${-((sc+drift)%mqHalf)}px)`;mqRaf=requestAnimationFrame(mqFrame)}
function mqLoop(){if(RM)return;new IntersectionObserver(es=>{mqVis=es[0].isIntersecting;if(mqVis){mqMeasure();if(!mqRaf)mqRaf=requestAnimationFrame(mqFrame)}}).observe($('mqt').parentElement);addEventListener('resize',()=>{if(mqVis)mqMeasure()},{passive:true})}

function renderRest(){const d=D[L];
 $('vals').innerHTML=d.vals.map((v,i)=>`<div class="vl rv${i?' d'+Math.min(i,3):''} in"><span class="n">0${i+1}</span><h3>${v[0]}</h3><p>${v[1]}</p></div>`).join('');
 $('itags').innerHTML=d.itags.map(t=>`<span>${t}</span>`).join('');
 $('qs').innerHTML=d.qs.map((q,i)=>`<div class="q${i===0?' op':''}"><button type="button" aria-expanded="${i===0}">${q[0]}<i></i></button><div class="bd"><div><p>${q[1]}</p></div></div></div>`).join('');
}
$('qs').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const q=b.parentElement;const o=!q.classList.contains('op');q.classList.toggle('op',o);b.setAttribute('aria-expanded',o)});

/* form 3 passos */
let fpg=0,fprof=-1,sending=false;
const FORM_TO='financeiro@noxx.pt';
const W3KEY=''; // chave Web3Forms (web3forms.com) ligada a financeiro@noxx.pt; vazia = FormSubmit
async function sendForm(data){if($('f-hp')&&$('f-hp').value)return true;
 try{const r=await fetch('/api/enviar',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)});
  const j=await r.json().catch(()=>({}));if(r.ok&&j.success)return true;
  if(r.status===400){window.lastFormMsg=j.message||'';return false}console.warn('api/enviar:',r.status,j)}catch(e){console.warn('api/enviar:',e)}
 try{data=Object.assign({},data);delete data.tipo;let url='https://formsubmit.co/ajax/'+FORM_TO,body=Object.assign({_template:'box',_captcha:'false'},data);
  if(W3KEY){body={access_key:W3KEY,from_name:'Site NOXX'};for(const k in data){if(k==='_subject')body.subject=data[k];else if(k==='_replyto')body.replyto=data[k];else body[k]=data[k]}url='https://api.web3forms.com/submit'}
  const r=await fetch(url,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(body)});
  const j=await r.json().catch(()=>({}));const ok=r.ok&&(j.success===true||j.success==='true');
  if(!ok){window.lastFormMsg=(j&&j.message)||('HTTP '+r.status);console.warn('FormSubmit:',r.status,j)}return ok}catch(e){window.lastFormMsg=String(e);console.warn('FormSubmit:',e);return false}}
function renderForm(){const d=D[L];
 $('e-t').innerHTML=d.pf.map((p,i)=>`<label><input type="radio" name="perfil" value="${i}"${i===fprof?' checked':''}><span>${p}</span></label>`).join('');
 const sel=$('e-s'),v=sel.selectedIndex;sel.innerHTML=d.sv.map(x=>`<option>${x[0]}</option>`).join('')+`<option>${d.f3.other}</option>`;sel.selectedIndex=Math.max(0,v);
 ['w','d'].forEach(k=>{const e=$('x-'+k),v=e.selectedIndex;e.innerHTML=d.fx[k].map(o=>`<option>${o}</option>`).join('');e.selectedIndex=Math.max(0,v)});
 $('e-nl').textContent=fpg<2?d.f3.next:d.f3.send;$('e-err').textContent=''}
$('e-t').addEventListener('change',e=>{fprof=+e.target.value;$('e-err').textContent=''});
function showPg(n,back){fpg=n;document.querySelectorAll('#fm .pg').forEach(p=>{const on=+p.dataset.pg===n;p.classList.toggle('on',on);p.classList.toggle('bkw',on&&!!back)});
 document.querySelectorAll('.s3 i').forEach((i,k)=>i.classList.toggle('on',k<=n));
 $('e-back').style.visibility=n?'visible':'hidden';$('e-nl').textContent=n<2?D[L].f3.next:D[L].f3.send;$('e-err').textContent='';
 const f=document.querySelector(`#fm .pg[data-pg="${n}"] input:not([type=radio]),#fm .pg[data-pg="${n}"] textarea`);if(f&&n)setTimeout(()=>f.focus({preventScroll:true}),60)}
$('e-back').addEventListener('click',()=>showPg(fpg-1,true));
$('fm').addEventListener('submit',e=>{e.preventDefault();const t=D[L].f3,er=$('e-err');
 if(fpg===0){if(fprof<0){er.textContent=t.err0;return}return showPg(1)}
 if(fpg===1){const n=$('f-n'),m=$('f-e');const okn=!!n.value.trim(),oke=/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(m.value.trim());
  n.parentElement.classList.toggle('err',!okn);m.parentElement.classList.toggle('err',!oke);
  if(!okn||!oke){er.textContent=t.err1;(okn?m:n).focus();return}return showPg(2)}
 const c=$('f-ok');c.parentElement.classList.toggle('err',!c.checked);if(!c.checked){er.textContent=t.err2;return}
 if(sending)return;sending=true;const nb=$('e-next');nb.disabled=true;$('e-nl').textContent=t.sending;
 sendForm({_subject:'Novo pedido de proposta · '+$('e-s').value+' · '+$('f-n').value.trim(),'Nome':$('f-n').value.trim(),'E-mail':$('f-e').value.trim(),'Telefone':$('f-t').value.trim()||'(não indicado)','Empresa':$('f-c').value.trim()||'(não indicado)','NIF / NIPC':$('f-nif').value.trim()||'(não indicado)','Perfil':D[L].pf[fprof],'Serviço pretendido':$('e-s').value,'N.º de trabalhadores':D.pt.fx.w[$('x-w').selectedIndex],'Documentos por mês':D.pt.fx.d[$('x-d').selectedIndex],'Mensagem':$('f-m').value.trim()||'(sem mensagem)','Referência':'NX-'+new Date().toISOString().slice(2,16).replace(/[-:T]/g,''),'Recebido em':new Date().toLocaleString('pt-PT',{timeZone:'Europe/Lisbon'}),'Idioma do site':L==='pt'?'Português':'Inglês','Clicou em':fOrig||'(formulário diretamente)','Chegou ao site por':document.referrer||'acesso direto','Dispositivo':matchMedia('(max-width:760px)').matches?'Telemóvel':'Computador','Consentimento RGPD':'Sim, aceitou a política de privacidade','Como responder':'Responda a este e-mail: a resposta vai diretamente para o cliente.',_replyto:$('f-e').value.trim()}).then(ok=>{sending=false;nb.disabled=false;$('e-nl').textContent=t.send;if(!ok){er.innerHTML=t.fail+(/activ/i.test(window.lastFormMsg||'')?' <br><small>(O formulário ainda aguarda ativação: falta clicar em “Activate Form” no e-mail enviado para financeiro@noxx.pt.)</small>':(window.lastFormMsg?' <br><small>('+String(window.lastFormMsg).replace(/[<>&]/g,'')+')</small>':''));return}
 const nm=$('f-n').value.trim().split(/\s+/)[0];
 $('done-t').innerHTML=`<p>${t.thanks.replace('{n}',nm.replace(/[<>&]/g,''))}</p><dl><dt>${t.l1}</dt><dd>${D[L].pf[fprof]}</dd><dt>${t.l2}</dt><dd>${$('e-s').value}</dd><dt>E-mail</dt><dd>${$('f-e').value.trim().replace(/[<>&]/g,'')}</dd></dl>`;
 const w=document.querySelector('.fw');w.classList.add('sent');$('done').focus({preventScroll:true})})});
$('e-new').addEventListener('click',()=>{$('fm').reset();fprof=-1;renderForm();showPg(0);document.querySelector('.fw').classList.remove('sent')});
['f-n','f-e'].forEach(id=>$(id).addEventListener('input',e=>{e.target.parentElement.classList.remove('err');$('e-err').textContent=''}));
$('f-ok').addEventListener('change',e=>{e.target.parentElement.classList.remove('err');$('e-err').textContent=''});
let fOrig='';document.addEventListener('click',e=>{const a=e.target.closest('a[href="#contactos"],[data-sv],[data-pre]');if(a)fOrig=(a.closest('section')&&a.closest('section').id||'topo')+' · '+(a.textContent||'').trim().slice(0,40)},true);
document.addEventListener('click',e=>{const b=e.target.closest('[data-sv]');if(b){$('e-s').selectedIndex=+b.dataset.sv;showPg(0)}});
document.addEventListener('click',e=>{const a=e.target.closest('[data-pre]');if(!a)return;fprof=+a.dataset.pre;renderForm();showPg(0)});


/* candidaturas (CV) */
const CVT={pt:{pick:'Escolher o CV',hint:'PDF ou Word, até 3 MB',err1:'Indique o seu nome e um e-mail válido.',errf:'Anexe o seu CV (PDF ou Word).',errt:'O CV tem de ser PDF ou Word (.pdf, .doc, .docx).',errs:'O ficheiro tem mais de 3 MB. Guarde-o como um PDF mais leve e tente de novo.',errc:'Para enviar, aceite o tratamento dos dados.',sending:'A enviar…',send:'Enviar candidatura',fail:'Não foi possível enviar agora. Tente novamente ou envie o CV para <a href="mailto:beatrizsilva@noxx.pt">beatrizsilva@noxx.pt</a>.',thanks:'Obrigado, {n}. Recebemos a sua candidatura e enviámos uma confirmação para {e}. Entraremos em contacto se o seu perfil corresponder ao que procuramos.'},
 en:{pick:'Choose your CV',hint:'PDF or Word, up to 3 MB',err1:'Please enter your name and a valid e-mail.',errf:'Please attach your CV (PDF or Word).',errt:'Your CV must be a PDF or Word file (.pdf, .doc, .docx).',errs:'The file is larger than 3 MB. Please save a lighter PDF and try again.',errc:'To send, please accept the data processing.',sending:'Sending…',send:'Send application',fail:'We could not send it right now. Please try again or e-mail your CV to <a href="mailto:beatrizsilva@noxx.pt">beatrizsilva@noxx.pt</a>.',thanks:'Thank you, {n}. We received your application and sent a confirmation to {e}. We will get in touch if your profile matches what we are looking for.'}};
const CVMAX=3*1024*1024,cvEsc=v=>String(v).replace(/[<>&"]/g,c=>({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;'}[c]));
function cvToggle(o){const b=$('cv-box');b.hidden=!o;$('cv-open').setAttribute('aria-expanded',o);if(o){b.classList.remove('sent');setTimeout(()=>{b.scrollIntoView({behavior:'smooth',block:'start'});$('cv-n').focus({preventScroll:true})},60)}}
$('cv-open').addEventListener('click',()=>cvToggle($('cv-box').hidden));
$('cv-close').addEventListener('click',()=>{cvToggle(false);$('carreiras').scrollIntoView({behavior:'smooth',block:'start'})});
function cvCheck(f){if(!f)return 'errf';if(!/\.(pdf|docx?)$/i.test(f.name))return 'errt';if(f.size>CVMAX)return 'errs';return ''}
function cvShow(){const f=$('cv-f').files[0],d=$('cv-drop'),t=CVT[L];d.classList.remove('err');$('cv-err').textContent='';
 if(!f){d.classList.remove('has');$('cv-fn').textContent=t.pick;$('cv-fs').textContent=t.hint;return}
 const bad=cvCheck(f);d.classList.toggle('has',!bad);$('cv-fn').textContent=f.name;$('cv-fs').textContent=(f.size/1048576).toFixed(f.size<1048576?2:1)+' MB';
 if(bad){d.classList.add('err');$('cv-err').textContent=t[bad]}}
$('cv-f').addEventListener('change',cvShow);
['dragenter','dragover'].forEach(ev=>$('cv-drop').addEventListener(ev,()=>$('cv-drop').classList.add('drag')));
['dragleave','drop'].forEach(ev=>$('cv-drop').addEventListener(ev,()=>$('cv-drop').classList.remove('drag')));
['cv-n','cv-e'].forEach(id=>$(id).addEventListener('input',e=>{e.target.parentElement.classList.remove('err');$('cv-err').textContent=''}));
$('cv-ok').addEventListener('change',e=>{e.target.parentElement.classList.remove('err');$('cv-err').textContent=''});
const cvB64=f=>new Promise((ok,ko)=>{const r=new FileReader();r.onload=()=>ok(String(r.result).split(',')[1]||'');r.onerror=()=>ko(r.error);r.readAsDataURL(f)});
let cvSending=false;
$('cvf').addEventListener('submit',async e=>{e.preventDefault();const t=CVT[L],er=$('cv-err');
 if($('cv-hp').value){$('cv-box').classList.add('sent');return}
 const n=$('cv-n'),m=$('cv-e');const okn=!!n.value.trim(),oke=/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(m.value.trim());
 n.parentElement.classList.toggle('err',!okn);m.parentElement.classList.toggle('err',!oke);
 if(!okn||!oke){er.textContent=t.err1;(okn?m:n).focus();return}
 const f=$('cv-f').files[0],bad=cvCheck(f);if(bad){$('cv-drop').classList.add('err');er.textContent=t[bad];return}
 const c=$('cv-ok');c.parentElement.classList.toggle('err',!c.checked);if(!c.checked){er.textContent=t.errc;return}
 if(cvSending)return;cvSending=true;const sb=$('cv-send');sb.disabled=true;$('cv-sl').textContent=t.sending;er.textContent='';
 let ok=false;
 try{const data=await cvB64(f);
  const r=await fetch('/api/enviar',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({tipo:'cv','Nome':n.value.trim(),'E-mail':m.value.trim(),'Telefone':$('cv-t').value.trim(),'Mensagem':$('cv-m').value.trim(),'Função':'Técnico/a de Contabilidade','Idioma do site':L==='pt'?'Português':'Inglês','Recebido em':new Date().toLocaleString('pt-PT',{timeZone:'Europe/Lisbon'}),cv:{name:f.name,type:f.type,data}})});
  const j=await r.json().catch(()=>({}));ok=r.ok&&j.success;if(!ok)console.warn('api/enviar (cv):',r.status,j)}catch(x){console.warn('api/enviar (cv):',x)}
 cvSending=false;sb.disabled=false;$('cv-sl').textContent=t.send;
 if(!ok){er.innerHTML=t.fail;return}
 $('cv-dt').innerHTML=t.thanks.replace('{n}',cvEsc(n.value.trim().split(/\s+/)[0])).replace('{e}',cvEsc(m.value.trim()));
 $('cvf').reset();cvShow();$('cv-box').classList.add('sent');$('cv-done').focus({preventScroll:true})});

/* news: lidas de noticias.json (atualizado automaticamente) */
let ncat=0,NEWS=[];
const EXT='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M7 17L17 7M9 7h8v8"/></svg>';
function nd(iso){const [y,m,d]=iso.split('-').map(Number);return `${d} ${D[L].M[m-1]} ${y}`}
function nesc(x){return String(x).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function renderNews(){const d=D[L];
 $('nchips').innerHTML=d.ncats.map((c,i)=>`<button type="button" aria-pressed="${i===ncat}" data-c="${i}">${c}</button>`).join('');
 const K=['','ordem','oe','empresas','particulares'];
 const match=n=>!ncat||(n.temas||[]).includes(K[ncat]);
 let first=true;
 $('news').innerHTML=NEWS.map(n=>{const t=n[L]||n.pt;const ok=match(n);const ft=ok&&first;if(ok)first=false;const u=/^https:\/\//.test(n.url)?n.url:'#';return `<article class="nw${ft?' ft':''}${ok?'':' hide'}"><div class="mt"><span class="src${(n.temas||[]).includes('ordem')?' occ':''}">${nesc(n.fonte)}</span><time datetime="${nesc(n.data)}">${nd(n.data)}</time></div><h3>${nesc(t.titulo)}</h3><p>${nesc(t.resumo)}</p><a class="go" href="${nesc(u)}" target="_blank" rel="noopener">${d.read} ${EXT}</a></article>`}).join('')}
fetch('noticias.json',{cache:'no-cache'}).then(r=>r.ok?r.json():{noticias:[]}).then(j=>{NEWS=(j.noticias||[]).slice().sort((a,b)=>b.data.localeCompare(a.data)).slice(0,10);renderNews()}).catch(()=>{});
$('nchips').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;ncat=+b.dataset.c;renderNews()});
$('nlf').addEventListener('submit',async e=>{e.preventDefault();const em=$('nl-e').value.trim(),v=/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)&&$('nl-ok').checked;const m=$('nlm');if(!v){m.className='nlm bad';m.textContent=D[L].nlbad;return}
 m.className='nlm';m.textContent=D[L].f3.sending;const ok=await sendForm({tipo:'newsletter',_subject:'Nova subscrição da newsletter · '+em,'E-mail':em,'Consentimento':'Sim (caixa assinalada no site)','Recebido em':new Date().toLocaleString('pt-PT',{timeZone:'Europe/Lisbon'}),'Idioma do site':L==='pt'?'Português':'Inglês'});
 m.className='nlm'+(ok?'':' bad');m.textContent=ok?D[L].nlok:D[L].nlfail;if(ok){$('nl-e').value='';$('nl-ok').checked=false}});

/* i18n */
function apply(){const T=L==='en'?EN:PT;document.title=L==='en'?'NOXX Accounting for Life · Chartered accountants in Lisbon':'NOXX Accounting for Life · Contabilistas certificados em Lisboa';document.querySelectorAll('[data-i]').forEach(e=>{const k=e.dataset.i;if(T[k]!=null)e.innerHTML=T[k]});
 document.documentElement.lang=L==='en'?'en':'pt-PT';$('l-pt').setAttribute('aria-pressed',L==='pt');$('l-en').setAttribute('aria-pressed',L==='en');
 renderFoco();renderNews();$('nl-e').placeholder=L==='en'?EN.l2:'O seu e-mail';$('nlm').textContent='';renderSv();renderEv();tick();renderMq();if(mqVis)requestAnimationFrame(mqMeasure);renderRest();renderForm();cvShow()}
$('l-pt').onclick=()=>{L='pt';apply()};$('l-en').onclick=()=>{L='en';apply()};

/* header, menu, spy, reveal */
const hdr=$('hdr');
const SPY=['servicos','atualidade','internacional','agenda','sobre'].map(id=>$(id)),navA=[...document.querySelectorAll('nav.mn a')],dock=$('dock'),ctt=$('contactos');
let sRaf=0,spyOn='';
function onS(){sRaf=0;const y=scrollY,vh=innerHeight;
 let best='',bt=-1e9;SPY.forEach(el=>{const t=el.getBoundingClientRect().top;if(t<vh*.35&&t>bt){bt=t;best=el.id}});
 if(ctt.getBoundingClientRect().top<vh*.35)best='';
 hdr.classList.toggle('sc',y>40);dock.classList.toggle('on',y>vh*.6);
 if(best!==spyOn){spyOn=best;navA.forEach(a=>a.classList.toggle('on',a.getAttribute('href')==='#'+best))}}
addEventListener('scroll',()=>{if(!sRaf)sRaf=requestAnimationFrame(onS)},{passive:true});
function mobSet(o){document.body.classList.toggle('mo',o);$('burg').setAttribute('aria-expanded',o);$('mob').setAttribute('aria-hidden',!o);$('mob').inert=!o}
$('burg').onclick=()=>mobSet(!document.body.classList.contains('mo'));
addEventListener('keydown',e=>{if(e.key==='Escape'&&document.body.classList.contains('mo')){mobSet(false);$('burg').focus()}});
$('mob').addEventListener('click',e=>{if(e.target.closest('a'))mobSet(false)});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');const o=e.target.querySelector('.odo');if(o)runOdo(o);io.unobserve(e.target)}}),{threshold:.15,rootMargin:'0px 0px -6% 0px'});

apply();
document.querySelectorAll('.rv').forEach(el=>RM?(el.classList.add('in'),el.querySelector('.odo')&&runOdo(el.querySelector('.odo'))):io.observe(el));
go(0);requestAnimationFrame(onS);mqLoop();
