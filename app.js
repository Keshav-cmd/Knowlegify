/* ================= KNOWLEGIFY // RESEARCH TERMINAL v3 ================= */
(function(){
'use strict';

/* ---------- utils ---------- */
const $ = (s, r) => (r||document).querySelector(s);
const $$ = (s, r) => Array.from((r||document).querySelectorAll(s));
const esc = s => String(s==null?'':s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pad2 = n => String(n).padStart(2,'0');
const todayStr = () => { const d=new Date(); return d.getFullYear()+'-'+pad2(d.getMonth()+1)+'-'+pad2(d.getDate()); };
const nowT = () => { const d=new Date(); return pad2(d.getHours())+':'+pad2(d.getMinutes())+':'+pad2(d.getSeconds()); };
const addDays = (iso, n) => { const d=new Date(iso+'T12:00:00'); d.setDate(d.getDate()+n); return d.getFullYear()+'-'+pad2(d.getMonth()+1)+'-'+pad2(d.getDate()); };
function weekNum(){ const d=new Date(); d.setHours(0,0,0,0); d.setDate(d.getDate()+3-((d.getDay()+6)%7)); const w1=new Date(d.getFullYear(),0,4); return d.getFullYear()+'-W'+pad2(1+Math.round(((d-w1)/864e5-3+((w1.getDay()+6)%7))/7)); }
function mulberry32(a){ return function(){ a|=0; a=a+0x6D2B79F5|0; let t=Math.imul(a^a>>>15,1|a); t=t+Math.imul(t^t>>>7,61|t)^t; return ((t^t>>>14)>>>0)/4294967296; }; }
const uid = p => (p||'id')+'_'+Date.now().toString(36)+Math.floor(Math.random()*1e4).toString(36);
function downloadFile(name, text, mime){
  const blob=new Blob([text],{type:mime||'text/plain;charset=utf-8'});
  const a=document.createElement('a'); a.href=URL.createObjectURL(blob); a.download=name;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(()=>URL.revokeObjectURL(a.href),2000);
}

/* ---------- static data ---------- */
const KGP = 'https://ndl.iitkgp.ac.in/';
const CATS = [
  {id:'all', icon:'M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z'},
  {id:'paper', url:'https://ndl.iitkgp.ac.in/ndl_re', icon:'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z M14 2v6h6'},
  {id:'article', url:'https://ndl.iitkgp.ac.in/ndl_nw', icon:'M4 22h16 M4 2v20 M20 2v20 M8 6h8 M8 10h8 M8 14h5'},
  {id:'experiment', url:'https://phet.colorado.edu/en/simulations/browse', icon:'M9 3h6 M10 3v6L4.5 18.5A2 2 0 0 0 6.2 21.5h11.6a2 2 0 0 0 1.7-3L14 9V3'},
  {id:'journal', url:'https://doaj.org/', icon:'M4 19.5A2.5 2.5 0 0 1 6.5 17H20 M4 19.5A2.5 2.5 0 0 0 6.5 22H20V2H6.5A2.5 2.5 0 0 0 4 4.5z'},
  {id:'dataset', url:'https://datasetsearch.research.google.com/', icon:'M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z M3.3 7L12 12l8.7-5 M12 22V12'},
  {id:'official', url:KGP, icon:'M22 10L12 5 2 10l10 5 10-5z M6 12v5c0 1.7 2.7 3 6 3s6-1.3 6-3v-5'},
  {id:'mine', icon:'M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4 M17 8l-5-5-5 5 M12 3v12'},
  {id:'saved', icon:'M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z'}
];
const catName = id => t('cat.'+id) || id;
const TYPE_BADGE = {paper:'paper', article:'article', experiment:'experiment', journal:'journal', dataset:'dataset', official:'official'};

const RESOURCES = [
 {id:'r1', type:'paper', title:'Attention, Revisited: What 9 Years of Transformers Taught Us', author:'Dr. Anaya Sharma', org:'IIT Kharagpur · AI Lab', date:'2026-11-08', read:14, tags:['AI','transformers','NLP'], rating:4.8, ratings:212, likes:342, url:KGP, featured:1,
  abs:'A retrospective meta-analysis of 400+ transformer papers tracing how attention mechanisms evolved from machine translation to multimodal reasoning — and where the architecture goes next.',
  findings:['Sparse attention cuts inference cost by 61% with <1% accuracy loss on long-context benchmarks.','Hybrid SSM-attention models now match pure transformers on 7 of 9 reasoning suites.','The "context wall" is economic, not architectural: retrieval still wins past 1M tokens.'],
  methods:'Systematic review of 412 peer-reviewed papers (2017–2026) plus reproduced benchmarks on 6 open model families using a fixed 2,000-prompt evaluation harness.'},
 {id:'r2', type:'paper', title:'Solid-State Batteries: The 2026 Commercial Outlook', author:'Prof. Rahul Verma', org:'IIT Bombay · Energy Storage Group', date:'2026-11-02', read:11, tags:['energy','batteries','materials'], rating:4.6, ratings:148, likes:287, url:KGP, featured:1,
  abs:'Techno-economic modelling of sulfide vs. oxide solid electrolytes, mapping which chemistries actually reach $75/kWh first — and which startups will survive the ramp.',
  findings:['Sulfide cells hit 420 Wh/kg in pilot lines but yield above 80% remains elusive.','Oxide routes are slower yet bankable: 3 GWh of capacity financed in 2026.','Sodium solid-state is the dark horse for stationary storage at $52/kWh projected.'],
  methods:'Bottom-up cost modelling across 11 pilot facilities, interviews with 34 cell engineers, and cycle-life testing of 240 pouch cells over 1,200 cycles.'},
 {id:'r3', type:'article', title:'CRISPR Diagnostics Move Out of the Lab', author:'Meera Iyer', org:'Knowlegify Science Desk', date:'2026-10-28', read:7, tags:['bio','CRISPR','health'], rating:4.5, ratings:96, likes:198, url:'https://ndl.gov.in/',
  abs:'Shelf-stable, paper-strip CRISPR tests are now detecting tuberculosis and dengue in rural clinics at $0.40 a test. Here is how the field trials actually performed.',
  findings:['Field sensitivity of 94.2% vs. PCR across 6,100 patients in 3 states.','Cold-chain-free reagents survived 45°C storage for 90 days.','Health-worker training time dropped from 3 days to 4 hours with visual guides.'],
  methods:'Reporting from 14 primary health centres; trial data shared by the diagnostics consortium under open-access terms.'},
 {id:'r4', type:'journal', title:'Quantum Error Correction Breaks Even at 1,024 Physical Qubits', author:'Dr. Ken Watanabe', org:'Quantum Systems Journal · Vol 12', date:'2026-10-20', read:18, tags:['quantum','computing'], rating:4.9, ratings:301, likes:415, url:KGP, featured:1,
  abs:'Peer-reviewed results showing a surface-code logical qubit surviving longer than any of its physical parts — the field\'s most-watched milestone, finally quantified.',
  findings:['Logical error rate of 0.8× physical baseline sustained over 10^6 cycles.','Real-time decoding latency under 900ns using on-chip neural decoders.','Overhead projections fall from 1,000:1 to ~220:1 with new lattice surgery.'],
  methods:'Surface-code distance-11 implementation on a 1,024-qubit superconducting processor; full error-budget tomography published alongside.'},
 {id:'r5', type:'experiment', title:'Low-Cost Desalination Membranes from Rice Husk Ash', author:'Arjun Nair', org:'Community Lab · Kochi', date:'2026-10-15', read:9, tags:['energy','water','materials'], rating:4.4, ratings:77, likes:176, url:'https://ndl.gov.in/',
  abs:'A reproducible community-lab protocol: silica membranes from agricultural waste that desalinate brackish water at one-tenth the cost of commercial RO.',
  findings:['Salt rejection of 96.1% at 4 bar operating pressure.','Membrane cost of ₹140/m² vs. ₹1,600/m² commercial.','Flux decline stabilises after 40 hours — full fouling curves included.'],
  methods:'Open hardware build (BOM under ₹8,000), 3 replicate membrane casts, 200-hour continuous filtration runs with daily TDS logging.'},
 {id:'r6', type:'dataset', title:'Urban Heat Islands: India Satellite Dataset 2015–2026', author:'Climate Data Collective', org:'Open Data · CC-BY-4.0', date:'2026-10-09', read:5, tags:['climate','dataset','satellite'], rating:4.7, ratings:189, likes:264, url:KGP,
  abs:'11 years of harmonised land-surface temperature for 42 Indian cities at 100m resolution, with night-time UHI intensity indices and ward-level aggregates.',
  findings:['Night-time UHI intensity rose 0.9°C on average across tier-1 cities.','Green cover above 18% correlates with 2.3°C cooler wards.','Heat-wave days doubled in 6 of the 10 largest metros since 2015.'],
  methods:'Landsat 8/9 + MODIS fusion, cloud-masked and validated against 310 ground stations; full pipeline notebooks included.'},
 {id:'r7', type:'article', title:'Edge AI Spots Crop Disease Before Farmers Can', author:'Priya Desai', org:'Knowlegify Science Desk', date:'2026-09-30', read:6, tags:['AI','agriculture','edge'], rating:4.3, ratings:64, likes:143, url:'https://ndl.gov.in/',
  abs:'A ₹2,500 phone attachment plus a 4MB neural net now flags blight and rust a week before visible symptoms — tested across 900 farms.',
  findings:['Early detection 6–9 days before human scouts at 91% precision.','Runs fully offline on 2GB-RAM phones at 12 fps.','Pesticide use fell 23% in the treatment group over one season.'],
  methods:'Randomised control trial across 900 farms in Maharashtra and Punjab; model card and training set released openly.'},
 {id:'r8', type:'paper', title:'Fusion Ignition: What the NIF Campaigns Taught Us', author:'Dr. Elena Petrova', org:'Plasma Physics Review', date:'2026-09-22', read:16, tags:['energy','fusion','physics'], rating:4.7, ratings:176, likes:298, url:KGP,
  abs:'A clear-eyed engineering review of inertial confinement ignition shots: what scaled, what surprised everyone, and what laser fusion must prove by 2030.',
  findings:['Gain above unity repeated in 9 of 14 recent shots — repeatability is the new record.','Target fabrication, not lasers, is now the binding constraint.','Hybrid inertial-magnetic concepts cut driver energy needs by ~40% in simulation.'],
  methods:'Review of published shot data 2022–2026 with independent re-analysis of neutron yields and energy-balance accounting.'},
 {id:'r9', type:'experiment', title:'Open Robotics Control Stacks, Benchmarked', author:'Team Actuator', org:'Community Lab · Bengaluru', date:'2026-09-14', read:10, tags:['robotics','open-source'], rating:4.2, ratings:58, likes:121, url:'https://ndl.gov.in/',
  abs:'Five open-source arm-control stacks tested on identical hardware: latency, jitter, sim-to-real gap, and the real cost of "free".',
  findings:['Fastest stack hit 240Hz control loops on a Raspberry Pi 5.','Sim-to-real success varied 41–83% across stacks on the same task.','Documentation quality predicted adoption better than raw performance.'],
  methods:'Standardised pick-and-place suite, 500 trials per stack, identical 6-DOF arm and camera rig; all configs versioned.'},
 {id:'r10', type:'official', title:'IIT KGP National Digital Library — Official Portal', author:'IIT Kharagpur', org:'National Digital Library of India', date:'2026-11-12', read:2, tags:['library','official','papers'], rating:5.0, ratings:1024, likes:520, url:KGP, featured:1,
  abs:'The official gateway: millions of research papers, journals, theses and academic resources from IIT Kharagpur\'s National Digital Library.',
  findings:['Single search across journals, theses, patents and coursework.','Free access to a vast open collection for learners.','Curated subject portals for engineering and science.'],
  methods:'Maintained by IIT Kharagpur as part of the National Digital Library of India initiative.'},
 {id:'r11', type:'journal', title:'mRNA Beyond COVID: Cancer, Malaria and the Next 20 Trials', author:'Dr. Sofia Almeida', org:'BioFrontiers · Vol 8', date:'2026-09-05', read:13, tags:['bio','health','mRNA'], rating:4.6, ratings:134, likes:231, url:KGP,
  abs:'A tour of the mRNA pipeline now that the platform is proven: personalised cancer vaccines, malaria, and self-amplifying second-gen shots.',
  findings:['Personalised melanoma vaccine shows 44% lower recurrence in phase 2b.','Self-amplifying shots need 1/10th the dose in early trials.','Thermostable formulations reach 6 months at 2–8°C.'],
  methods:'Trial-registry analysis of 214 active mRNA studies plus interviews with 12 principal investigators.'},
 {id:'r12', type:'dataset', title:'Neuromorphic Chips: Open Benchmark Suite v3', author:'Hardware Commons', org:'Open Data · Apache-2.0', date:'2026-08-27', read:4, tags:['hardware','AI','dataset'], rating:4.4, ratings:82, likes:157, url:'https://ndl.gov.in/',
  abs:'Energy-per-inference benchmarks for 9 neuromorphic and edge accelerators on vision, audio and spiking-network workloads.',
  findings:['Best spiking chip hits 0.4 mJ/inference on keyword spotting.','Analog in-memory compute leads on dense vision, lags on sparse.','Full raw traces included for 1.2M inference runs.'],
  methods:'Standardised harness, wall-plug power measurement, 3 runs per workload with thermal soak controls.'}
];

const SEED_COMMENTS = {
 r1:[{u:'sarah_chen',t:'The retrieval-vs-context analysis alone is worth the read. Section 4 changed how I design RAG pipelines.',ts:Date.now()-86400000*2},{u:'alex_kim',t:'Anyone reproduced the hybrid SSM benchmarks? Getting slightly different numbers on my runs.',ts:Date.now()-86400000}],
 r4:[{u:'maria_r',t:'Below-threshold logical qubit, finally. The decoder latency numbers are the real story here.',ts:Date.now()-86400000*3}],
 r2:[{u:'james_w',t:'The $75/kWh crossover chart should be required reading for every battery investor.',ts:Date.now()-86400000*4}],
 r10:[{u:'prof_iyer',t:'Pinning this for all new lab members. Start every literature review here.',ts:Date.now()-86400000*5}]
};

const QUIZZES = [
 {id:'q1', title:'ml_basics.exe', name:'Machine Learning Basics', desc:'Overfitting, gradients, evaluation — the fundamentals every researcher should have on tap.', tags:['AI'], qs:[
   {q:'Your training accuracy is 99% but validation accuracy is 71%. What is most likely happening?',o:['Underfitting','Overfitting','Vanishing gradients','Data leakage in validation'],a:1,x:'A large train/validation gap is the classic signature of overfitting — the model memorised training noise instead of learning general patterns.'},
   {q:'Which metric is most appropriate for a fraud-detection model where 99.8% of transactions are legitimate?',o:['Accuracy','Precision-Recall / F1','R² score','Mean squared error'],a:1,x:'Accuracy is misleading on imbalanced data (a "never fraud" model scores 99.8%). Precision, recall and F1 measure what actually matters.'},
   {q:'What does the learning rate control in gradient descent?',o:['Model depth','Step size of weight updates','Number of epochs','Batch normalisation'],a:1,x:'The learning rate scales each gradient step: too large diverges, too small crawls. Schedulers adjust it during training.'},
   {q:'Why do we split data into train / validation / test sets?',o:['To train faster','To tune on validation and get one unbiased test estimate','To use more memory','It is only needed for neural nets'],a:1,x:'Validation guides tuning decisions; the test set is touched once for an honest, unbiased estimate of real-world performance.'},
   {q:'Dropout regularises a network mainly by…',o:['Removing layers permanently','Randomly zeroing activations during training','Clipping gradients','Augmenting the dataset'],a:1,x:'Dropout randomly drops units per batch, forcing redundant representations — effectively training an ensemble in one network.'}]},
 {id:'q2', title:'energy_2030.exe', name:'Energy & Sustainability', desc:'Batteries, grids, and the numbers behind the energy transition.', tags:['energy'], qs:[
   {q:'A lithium-ion cell rated 5 Ah at 3.7 V stores roughly how much energy?',o:['1.35 Wh','18.5 Wh','37 Wh','185 Wh'],a:1,x:'Energy = capacity × voltage = 5 Ah × 3.7 V = 18.5 Wh. A useful rule of thumb for pack sizing.'},
   {q:'Why is solar power "intermittent" a grid problem even when it is cheap?',o:['Panels degrade in rain','Supply peaks at midday but demand peaks in the evening','Solar inverters cannot connect to AC grids','Sunlight damages transformers'],a:1,x:'The mismatch between midday solar peaks and evening demand peaks forces grids to add storage, flexible demand, or backup capacity.'},
   {q:'What does "round-trip efficiency" of storage mean?',o:['How fast it charges','Energy recovered ÷ energy stored','Cycle life in years','Charge/discharge current ratio'],a:1,x:'Round-trip efficiency = energy out / energy in. Li-ion is ~85–95%; green hydrogen is ~30–40%.'},
   {q:'Which sector is hardest to decarbonise ("hard to abate")?',o:['Residential lighting','Steel and cement','Office heating','Consumer electronics'],a:1,x:'Steel and cement need extreme heat and involve chemical CO₂ release — requiring hydrogen, CCS, or entirely new processes.'},
   {q:'A 1 kW rooftop system in India generates roughly how much per day?',o:['0.4 kWh','4 kWh','24 kWh','100 kWh'],a:1,x:'With ~4–5 peak sun hours, 1 kW yields about 4–5 kWh/day — hence the common "4 units per kW per day" estimate.'}]},
 {id:'q3', title:'research_methods.exe', name:'Research Methods', desc:'P-values, controls, and how to read a paper without fooling yourself.', tags:['methods'], qs:[
   {q:'A p-value of 0.03 means…',o:['There is a 3% chance the hypothesis is false','Such extreme data would occur 3% of the time if the null were true','The effect size is 3%','The result will replicate with 97% probability'],a:1,x:'A p-value is P(data|null), not P(null|data). It says nothing direct about effect size or replication odds.'},
   {q:'Why run a randomised control group?',o:['To double the sample size','To isolate the treatment effect from confounders','To satisfy reviewers','To reduce measurement cost'],a:1,x:'Randomisation balances known and unknown confounders across groups, so differences can be attributed to the treatment.'},
   {q:'What is "p-hacking"?',o:['Hacking journal servers','Trying many analyses until one is significant','Citing predatory journals','Using p-values in physics'],a:1,x:'P-hacking — testing many outcomes/subgroups and reporting only hits — inflates false positives. Pre-registration is the fix.'},
   {q:'A confidence interval of [2.1, 5.4] for a treatment effect tells you…',o:['95% of patients improved by 2.1–5.4','The procedure captures the true effect 95% of the time over repeats','The effect is exactly 3.75','Significance is guaranteed'],a:1,x:'A 95% CI means: over many repeats, 95% of such intervals would contain the true effect. It also shows precision.'},
   {q:'The best first step when reading an unfamiliar paper is…',o:['Memorise every equation','Read abstract → figures → conclusions, then decide','Email the authors','Check the reference count'],a:1,x:'Skim abstract, figures and conclusions first (first pass), then decide if a deep read is worth your time — the classic three-pass method.'}]}
];

const ACHS = [
 {id:'booted', n:'Hello, World', d:'Complete onboarding and boot the terminal', b:0, i:'▣'},
 {id:'first-like', n:'Signal Detected', d:'Like your first resource', b:10, i:'♥'},
 {id:'curator', n:'Curator', d:'Bookmark 3 resources', b:15, i:'◆'},
 {id:'commentator', n:'Peer Reviewer', d:'Post your first comment', b:10, i:'✎'},
 {id:'scholar', n:'Scholar', d:'Complete reading 1 resource', b:20, i:'▲'},
 {id:'bookworm', n:'Bookworm', d:'Complete reading 3 resources', b:40, i:'▤'},
 {id:'quiz-rookie', n:'Quiz Rookie', d:'Finish your first quiz', b:20, i:'?'},
 {id:'perfectionist', n:'Perfectionist', d:'Score 100% on any quiz', b:50, i:'★'},
 {id:'uploader', n:'Published', d:'Upload your own research', b:30, i:'⇪'},
 {id:'networker', n:'Networker', d:'Follow 2 authors', b:20, i:'⎇'},
 {id:'explorer', n:'Explorer', d:'Browse 4 different categories', b:20, i:'⌖'},
 {id:'focused', n:'Deep Focus', d:'Complete a focus session', b:25, i:'◉'},
 {id:'streak3', n:'On Fire', d:'Reach a 3-day streak', b:60, i:'♨'},
 {id:'thousand', n:'1K Club', d:'Reach 1,000 research points', b:100, i:'⬢'}
];

const RIVALS = [
 {name:'Sarah Chen', base:1380, total:8420},
 {name:'Alex Kim', base:1240, total:7310},
 {name:'Maria Rodriguez', base:1150, total:6890},
 {name:'James Wilson', base:1060, total:6140},
 {name:'Priya Nair', base:940, total:5210},
 {name:'Tom Becker', base:870, total:4980},
 {name:'Liu Wei', base:790, total:4460}
];
const LEVELS = ['novice','explorer','researcher','scholar','scientist','visionary','luminary','legend'];
const LEVEL_AT = [0,150,400,800,1400,2200,3200,4500];
const INTERESTS = ['AI','energy','bio','quantum','climate','robotics','space','hardware','methods'];
const REVIEW_INT = [1,3,7];

/* ---------- i18n runtime ---------- */
const I18N = window.KG_I18N || {en:{}, hi:{}};
function lang(){ return S && S.lang==='hi' ? 'hi' : 'en'; }
function t(key){
  const d = I18N[lang()] || {};
  if(d[key]!=null) return d[key];
  const e = I18N.en || {};
  return e[key]!=null ? e[key] : key;
}
function content(r){
  if(lang()==='hi' && window.KG_CONTENT_HI && window.KG_CONTENT_HI[r.id]) return Object.assign({}, r, window.KG_CONTENT_HI[r.id]);
  return r;
}
function achDesc(a){ return (lang()==='hi' && window.KG_ACH_HI && window.KG_ACH_HI[a.id]) || a.d; }
function quizLoc(q){
  if(lang()==='hi' && window.KG_CONTENT_HI && window.KG_CONTENT_HI[q.id]) return Object.assign({}, q, window.KG_CONTENT_HI[q.id]);
  return q;
}
function timeAgo(ts){
  const s=Math.max(1,Math.floor((Date.now()-ts)/1000));
  if(s<60) return s+t('time.s');
  const m=Math.floor(s/60); if(m<60) return m+t('time.m');
  const h=Math.floor(m/60); if(h<24) return h+t('time.h');
  const d=Math.floor(h/24); if(d<30) return d+t('time.d');
  return new Date(ts).toLocaleDateString(lang()==='hi'?'hi-IN':'en-IN');
}

/* ---------- state ---------- */
const KEY = 'kgx_state_v3', OLD_KEY = 'kgx_state_v2';
function defaults(){
  return {v:3, onboarded:false, lang:null, user:{name:'guest', interests:[]},
    theme:'green', sound:false, points:0,
    streak:{count:0,last:''}, daily:{date:'',earned:0,read:0,bonus:false,review:false}, weekly:{week:'',pts:0},
    likes:{}, bookmarks:[], ratings:{}, progress:{}, completed:[], history:[],
    comments:{}, uploads:[], quizBest:{}, quizRuns:0, perfects:[],
    ach:[], follows:[], searches:[], notifs:[], pointsHist:[], activity:{},
    explored:{date:'',cats:[]}, focusDone:0, read:0,
    notes:{}, hl:{}, collections:[], review:{}};
}
let S;
function load(){
  try{
    let raw=localStorage.getItem(KEY);
    if(!raw){ raw=localStorage.getItem(OLD_KEY); if(raw){ const old=JSON.parse(raw); const s=Object.assign(defaults(),old); s.v=3; return s; } return defaults(); }
    const s=Object.assign(defaults(), JSON.parse(raw));
    if(s.v!==3){ return defaults(); }
    return s;
  }catch(e){ return defaults(); }
}
function save(){ try{ localStorage.setItem(KEY, JSON.stringify(S)); }catch(e){} }
S = load();

function ensureDaily(){ const td=todayStr(); if(S.daily.date!==td){ S.daily={date:td,earned:0,read:0,bonus:false,review:false}; } if(S.explored.date!==td){ S.explored={date:td,cats:[]}; } }
function ensureWeekly(){ const w=weekNum(); if(S.weekly.week!==w){ S.weekly={week:w,pts:0}; } }
function checkin(){
  ensureDaily(); ensureWeekly();
  const td=todayStr(), y=new Date(Date.now()-864e5); const ys=y.getFullYear()+'-'+pad2(y.getMonth()+1)+'-'+pad2(y.getDate());
  if(S.streak.last!==td){
    S.streak.count=(S.streak.last===ys)?S.streak.count+1:1;
    S.streak.last=td;
    addPts(20,'daily check-in · streak '+S.streak.count);
    notify('<b>'+t('toast.checkin')+'</b> '+t('toast.streak')+': '+S.streak.count+(lang()==='hi'?' दिन':' day'+(S.streak.count>1?'s':''))+'. +20 pts.');
    if(S.streak.count>=3) grant('streak3');
  }
}

/* ---------- audio ---------- */
let AC=null;
function beep(f,dur){ if(!S.sound) return; try{ AC=AC||new (window.AudioContext||window.webkitAudioContext)(); const o=AC.createOscillator(),g=AC.createGain(); o.type='square'; o.frequency.value=f||660; g.gain.value=0.03; o.connect(g); g.connect(AC.destination); o.start(); g.gain.exponentialRampToValueAtTime(0.0001,AC.currentTime+(dur||0.08)); o.stop(AC.currentTime+(dur||0.08)); }catch(e){} }

/* ---------- derived data ---------- */
const allRes = () => S.uploads.concat(RESOURCES);
const getRes = id => allRes().find(r=>r.id===id);
function likeCount(r){ return (r.likes||0)+(S.likes[r.id]?1:0); }
function commentsOf(id){ return (SEED_COMMENTS[id]||[]).concat(S.comments[id]||[]); }
function ratingOf(r){
  const u=S.ratings[r.id];
  if(u!=null){ const tot=(r.rating||0)*(r.ratings||0)+u, c=(r.ratings||0)+1; return {avg:tot/c, n:c}; }
  return {avg:r.rating||0, n:r.ratings||0};
}
function levelIdx(){ let i=0; LEVEL_AT.forEach((th,k)=>{ if(S.points>=th) i=k; }); return i; }
function catCount(id){
  const all=allRes();
  if(id==='all') return all.length;
  if(id==='official') return all.filter(r=>r.type==='official').length;
  if(id==='mine') return S.uploads.length;
  if(id==='saved') return S.bookmarks.length;
  return all.filter(r=>r.type===id).length;
}
function inCat(r,cat){
  if(cat==='all') return true;
  if(cat==='mine') return !!r.mine;
  if(cat==='saved') return S.bookmarks.indexOf(r.id)>=0;
  return r.type===cat;
}
function searchScore(r,q){
  q=q.toLowerCase(); let s=0;
  if(r.title.toLowerCase().includes(q)) s+=5;
  if(r.author.toLowerCase().includes(q)) s+=3;
  r.tags.forEach(tag=>{ if(tag.toLowerCase().includes(q)) s+=3; });
  if(r.abs.toLowerCase().includes(q)) s+=2;
  if((r.org||'').toLowerCase().includes(q)) s+=1;
  return s;
}
function recoScore(r){
  const likedTags={};
  Object.keys(S.likes).forEach(id=>{ const g=getRes(id); if(g&&S.likes[id]) g.tags.forEach(tag=>likedTags[tag.toLowerCase()]=(likedTags[tag.toLowerCase()]||0)+1); });
  const ints=S.user.interests.map(i=>i.toLowerCase());
  let s=r.rating||0;
  r.tags.forEach(tag=>{ const tl=tag.toLowerCase(); if(ints.indexOf(tl)>=0) s+=2.5; if(likedTags[tl]) s+=2*likedTags[tl]; });
  s+=Math.min(2,(r.likes||0)/200);
  return s;
}
function recoWhy(r){
  const ints=S.user.interests.map(i=>i.toLowerCase());
  const hit=r.tags.find(tag=>ints.indexOf(tag.toLowerCase())>=0);
  if(hit) return (lang()==='hi'?'आपकी रुचि से मेल: ':'matches your interest: ')+hit;
  for(const id of Object.keys(S.likes)){ const g=getRes(id); if(g&&S.likes[id]){ const sh=g.tags.find(tag=>r.tags.indexOf(tag)>=0); if(sh) return (lang()==='hi'?'क्योंकि आपने पसंद किया “':'because you liked “')+g.title.slice(0,34)+'…”'; } }
  return (lang()==='hi'?'इस सप्ताह लैब में ट्रेंडिंग':'trending in the lab this week');
}
function inCollection(collId, rid){
  const c=S.collections.find(x=>x.id===collId);
  return !!(c&&c.items.indexOf(rid)>=0);
}

/* ---------- points / goals / achievements ---------- */
function addPts(n, reason, silent){
  if(!n) return;
  const before=levelIdx();
  S.points=Math.max(0,S.points+n);
  ensureDaily(); ensureWeekly();
  if(n>0){
    S.daily.earned+=n; S.weekly.pts+=n;
    const td=todayStr(); S.activity[td]=(S.activity[td]||0)+n;
    const keys=Object.keys(S.activity); if(keys.length>400){ keys.sort(); keys.slice(0,keys.length-400).forEach(k=>delete S.activity[k]); }
  }
  const td=todayStr(), last=S.pointsHist[S.pointsHist.length-1];
  if(last&&last.d===td) last.p=S.points; else { S.pointsHist.push({d:td,p:S.points}); if(S.pointsHist.length>14) S.pointsHist.shift(); }
  save(); renderStats();
  if(!silent&&n>0){ toast('<b>+'+n+' pts</b> — '+esc(reason||''),'pts'); beep(740,0.07); }
  if(levelIdx()>before){ const li=levelIdx(); toast('<b>'+t('toast.levelup')+'</b> — '+t('toast.now')+' <b>'+LEVELS[li]+'</b> (lvl '+(li+1)+')','pts'); notify('<b>'+t('toast.levelup')+'</b> '+LEVELS[li]+' (lvl '+(li+1)+').'); beep(520,0.12); setTimeout(()=>beep(780,0.12),130); }
  if(S.points>=1000) grant('thousand');
  checkGoal();
}
function checkGoal(){
  ensureDaily();
  const pe=Math.min(100,Math.round(S.daily.earned)), re=S.daily.read>=1?100:0;
  const gp=$('#goalPtsBar'), gr=$('#goalReadBar');
  if(!gp||!gr) return;
  gp.style.width=pe+'%'; $('#goalPtsTxt').textContent=Math.min(S.daily.earned,100)+'/100';
  gr.style.width=re+'%'; $('#goalReadTxt').textContent=Math.min(S.daily.read,1)+'/1';
  const due=dueList().length;
  const gd=$('#goalDueTxt'); if(gd) gd.textContent = (S.daily.review?'✓ · ':'') + due;
  const gb=$('#goalDueBar'); if(gb) gb.style.width=(S.daily.review||!due?100:0)+'%';
  if(S.daily.earned>=100&&S.daily.read>=1&&!S.daily.bonus){
    S.daily.bonus=true; save();
    $('#goalDone').hidden=false;
    addPts(30,'daily objective complete'); notify('<b>'+t('toast.goal')+'</b> '+t('toast.bonus'));
  } else { $('#goalDone').hidden=!S.daily.bonus; }
}
function svgChevron(){ return '<svg viewBox="0 0 24 24" width="9" height="9" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:1px" aria-hidden="true"><polyline points="6 4 16 12 6 20"/></svg>'; }
function grant(id){
  const a=ACHS.find(x=>x.id===id);
  if(!a||S.ach.indexOf(id)>=0) return;
  S.ach.push(id); save();
  toast('<b>'+t('toast.ach')+'</b> '+svgChevron()+' '+esc(a.n)+' — '+esc(achDesc(a))+(a.b?' · +'+a.b+' pts':''),'pts');
  notify('<b>'+esc(a.n)+'</b> — '+esc(achDesc(a)));
  beep(660,0.1); setTimeout(()=>beep(990,0.14),120);
  if(a.b) addPts(a.b,'achievement: '+a.n,true);
  if(state.view==='ranks') render();
}
function notify(html){
  S.notifs.unshift({id:uid('n'), t:html, ts:Date.now(), read:false});
  if(S.notifs.length>40) S.notifs.length=40;
  save(); renderBell(); renderNotifs();
}
function toast(html,kind){
  const d=document.createElement('div');
  d.className='toast '+(kind||''); d.innerHTML='<span class="prompt">></span> '+html;
  const holder=$('#toasts'); if(!holder) return;
  holder.appendChild(d);
  setTimeout(()=>{ d.classList.add('out'); setTimeout(()=>d.remove(),320); },3400);
}
function syslog(msg){
  const el=$('#sysLog'); if(!el) return;
  const d=document.createElement('div');
  d.innerHTML='<span class="t">['+nowT()+']</span> '+esc(msg);
  el.prepend(d);
  while(el.children.length>30) el.lastChild.remove();
}

/* ---------- spaced repetition ---------- */
function reviewAdd(qid, qi){
  S.review[qid]=S.review[qid]||{};
  const prev=S.review[qid][qi]||{};
  S.review[qid][qi]={due:addDays(todayStr(),1), stage:0, seen:0, miss:(prev.miss||0)+1};
}
function reviewHit(qid, qi){
  const item=S.review[qid]&&S.review[qid][qi]; if(!item) return;
  item.seen=(item.seen||0)+1;
  if(item.seen>=2){ delete S.review[qid][qi]; if(!Object.keys(S.review[qid]).length) delete S.review[qid]; }
  else { item.stage=Math.min((item.stage||0)+1, REVIEW_INT.length-1); item.due=addDays(todayStr(), REVIEW_INT[item.stage]); }
}
function reviewMiss(qid, qi){
  const item=S.review[qid]&&S.review[qid][qi]; if(!item) return;
  item.stage=0; item.seen=0; item.miss=(item.miss||0)+1; item.due=addDays(todayStr(),1);
}
function dueList(){
  const td=todayStr(), out=[];
  Object.keys(S.review).forEach(qid=>{
    const q=QUIZZES.find(x=>x.id===qid); if(!q) return;
    Object.keys(S.review[qid]).forEach(k=>{
      const it=S.review[qid][k], qi=parseInt(k,10);
      if(q.qs[qi] && it.due<=td) out.push({qid, qi, due:it.due, miss:it.miss||0});
    });
  });
  return out.sort((a,b)=>a.due.localeCompare(b.due));
}
function dueForQuiz(qid){
  const td=todayStr(); let n=0;
  Object.keys((S.review[qid]||{})).forEach(k=>{ if(S.review[qid][k].due<=td) n++; });
  return n;
}

/* ---------- header / sidebar / rail ---------- */
function renderStats(){
  $('#pointsVal').textContent=S.points.toLocaleString(lang()==='hi'?'hi-IN':'en-IN');
  $('#streakVal').textContent=S.streak.count;
  const pill=$('#pointsPill'); pill.classList.remove('pulse'); void pill.offsetWidth; pill.classList.add('pulse');
  const nm=(S.user.name||'guest');
  $('#avatarBtn').textContent=(nm.trim()[0]||'?');
  $('#menuName').textContent=nm;
  const li=levelIdx(); $('#menuLevel').textContent='lvl '+(li+1)+' · '+LEVELS[li];
}
function renderBell(){
  const u=S.notifs.filter(n=>!n.read).length;
  const b=$('#bellBadge'); if(!b) return;
  b.hidden=u===0; b.textContent=u>9?'9+':u;
}
function renderTree(){
  const el=$('#tree'); if(!el) return;
  el.innerHTML=CATS.map(c=>
    '<li data-act="setcat" data-cat="'+c.id+'" class="'+(state.cat===c.id?'is-active':'')+'" tabindex="0" role="button" aria-label="'+esc(catName(c.id))+'">'+
    '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="'+c.icon+'"/></svg>'+
    '<span>'+esc(catName(c.id))+'</span><span class="cnt">'+catCount(c.id)+'</span>'+(c.url?'<a class="tree-link" href="'+esc(c.url)+'" target="_blank" rel="noopener noreferrer" title="open '+esc(catName(c.id))+'" aria-label="open '+esc(catName(c.id))+'">↗</a>':'')+'</li>'
  ).join('');
  $$('#tree .tree-link').forEach(a=>a.addEventListener('click',e=>e.stopPropagation()));
}
function weeklyBoard(){
  const seed=parseInt(weekNum().replace(/\D/g,''),10)||1;
  const rnd=mulberry32(seed);
  const rows=RIVALS.map(r=>({name:r.name,pts:r.base+Math.floor(rnd()*120),me:false,total:r.total}));
  rows.push({name:(S.user.name||'guest')+' ('+t('ranks.you')+')',pts:S.weekly.pts,me:true,total:S.points});
  rows.sort((a,b)=>b.pts-a.pts);
  return rows;
}
function renderMiniRanks(){
  const el=$('#miniRankList'); if(!el) return;
  const rows=weeklyBoard().slice(0,5);
  el.innerHTML=rows.map((r,i)=>'<li class="'+(r.me?'me':'')+'"><span class="rank-pos">'+(i+1)+'</span><span>'+esc(r.name)+'</span><span class="pts">'+r.pts.toLocaleString()+' pts</span></li>').join('');
}
function renderReco(){
  const el=$('#recoList'); if(!el) return;
  const scored=allRes().map(r=>({r,s:recoScore(r)})).sort((a,b)=>b.s-a.s).slice(0,3);
  el.innerHTML=scored.map((x,i)=>
    '<button class="reco" data-act="read" data-id="'+x.r.id+'" type="button"><span class="ri">0'+(i+1)+'</span><span><b>'+esc(x.r.title)+'</b><span>'+esc(recoWhy(x.r))+'</span></span></button>'
  ).join('');
}

/* ---------- router ---------- */
const state={view:'feed', cat:'all', q:'', sort:'reco', tag:'', mytab:'uploads', ranktab:'weekly', listView:false};
let visibleIds=[];

function switchView(v){
  state.view=v;
  $$('.tab').forEach(t=>t.classList.toggle('is-active',t.dataset.view===v));
  render();
  const root=$('#viewRoot'); if(root) root.focus({preventScroll:true});
}
function setCat(c,quiet){
  state.view='explore'; state.cat=c; state.q=''; state.tag='';
  $$('.tab').forEach(t=>t.classList.toggle('is-active',t.dataset.view==='explore'));
  ensureDaily();
  if(!quiet){
    if(S.explored.cats.indexOf(c)<0){ S.explored.cats.push(c); if(S.explored.cats.length>=4) grant('explorer'); }
    addPts(5,'exploring '+catName(c));
    save();
  }
  render();
}

/* ---------- cards ---------- */
function cardHTML(r, n){
  const liked=!!S.likes[r.id], saved=S.bookmarks.indexOf(r.id)>=0;
  const rt=ratingOf(r), prog=S.progress[r.id]||0, done=S.completed.indexOf(r.id)>=0;
  const hasNote=!!(S.notes[r.id]&&S.notes[r.id].text);
  return '<article class="card" data-card="'+r.id+'">'+
    '<div class="card-top"><span class="card-num">#'+pad2(n)+'</span>'+
    '<span class="type-badge '+(TYPE_BADGE[r.type]||'paper')+'">'+esc(r.type==='official'?'official':r.type)+'</span>'+
    (done?'<span class="type-badge" style="color:var(--acc)">✓ done</span>':'')+
    (hasNote?'<span class="note-flag" title="'+esc(t('my.notes'))+'">✎</span>':'')+
    '<button class="icon-btn'+(saved?' on':'')+'" data-act="save" data-id="'+r.id+'" type="button" title="'+(saved?esc(t('action.bookmarkRemoved')):esc(t('action.save')))+'" aria-label="'+esc(t('action.save'))+'">'+
    '<svg viewBox="0 0 24 24" width="16" height="16" fill="'+(saved?'currentColor':'none')+'" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg></button></div>'+
    '<h3><a href="#" data-act="read" data-id="'+r.id+'">'+esc(r.title)+'</a></h3>'+
    '<div class="card-meta"><span>'+esc(r.author)+'</span><span>·</span><span>'+esc(r.date)+'</span><span>·</span><span>'+r.read+' min</span><span>·</span><span style="color:var(--amber)">★ '+rt.avg.toFixed(1)+' ('+rt.n+')</span></div>'+
    '<p class="card-abs">'+esc(r.abs)+'</p>'+
    '<div class="tags">'+r.tags.map(tag=>'<button class="tag" data-act="tag" data-tag="'+esc(tag)+'" type="button">#'+esc(tag)+'</button>').join('')+'</div>'+
    (prog>0?'<div class="progress-wrap"><div class="bar"><i style="width:'+prog+'%"></i></div><span>'+prog+'%</span></div>':'')+
    '<div class="card-foot">'+
      '<button class="act'+(liked?' liked':'')+'" data-act="like" data-id="'+r.id+'" type="button" title="'+esc(t('reader.like'))+'"><svg viewBox="0 0 24 24" width="14" height="14" fill="'+(liked?'currentColor':'none')+'" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21.2l7.8-7.8 1-1a5.5 5.5 0 0 0 0-7.8z"/></svg>'+likeCount(r)+'</button>'+
      '<button class="act" data-act="comments" data-id="'+r.id+'" type="button"><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>'+commentsOf(r.id).length+'</button>'+
      '<button class="act" data-act="open" data-id="'+r.id+'" type="button" title="'+esc(t('reader.source'))+'"><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>source</button>'+
      '<button class="btn sm open-btn" data-act="read" data-id="'+r.id+'" type="button">'+(prog>0&&!done?t('reader.continue'):t('reader.read'))+'</button>'+
    '</div></article>';
}

/* ---------- hero / views ---------- */
function heroHTML(){
  return '<section class="hero"><div class="hero-bar"><span class="dot r"></span><span class="dot y"></span><span class="dot g"></span><span class="t">visitor@knowlegify: ~/feed</span></div>'+
  '<div class="hero-body"><h1><span class="prompt">></span> '+esc(t('hero.tagline'))+'</h1>'+
  '<p class="hero-sub">'+esc(t('hero.sub'))+'</p>'+
  '<div class="typed-line"><span class="prompt">$</span> <span id="typed"></span><span class="cursor">▊</span></div>'+
  '<div class="hero-stats"><div class="hstat"><b>'+allRes().length+'</b>'+esc(t('hero.resources'))+'</div><div class="hstat"><b>'+QUIZZES.length+'</b>'+esc(t('hero.quizmodules'))+'</div><div class="hstat"><b>'+S.ach.length+'/'+ACHS.length+'</b>'+esc(t('hero.achievements'))+'</div><div class="hstat"><b>'+S.points.toLocaleString()+'</b>'+esc(t('hero.points'))+'</div></div>'+
  '<div class="hero-cta"><button class="btn primary" data-act="goto" data-view="explore" type="button">'+t('hero.browse')+'</button><button class="btn" data-act="goto" data-view="quizzes" type="button">'+t('hero.quiz')+'</button><button class="btn ghost" data-act="kgp" type="button">'+esc(t('hero.kgp'))+'</button></div>'+
  '</div></section>';
}
function chev(){ return '<svg class="chev" viewBox="0 0 24 24" width="11" height="11" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 4 16 12 6 20"/></svg>'; }
function secHead(title,link){ return '<div class="sec-head"><h2><span class="prompt">'+chev()+'</span> '+esc(title)+'</h2><span class="line"></span>'+(link||'')+'</div>'; }

function feedView(){
  const rec=allRes().map(r=>({r,s:recoScore(r)})).sort((a,b)=>b.s-a.s).slice(0,3);
  const trend=allRes().slice().sort((a,b)=>likeCount(b)-likeCount(a)).slice(0,4);
  const fresh=allRes().slice().sort((a,b)=>String(b.date).localeCompare(String(a.date))).slice(0,4);
  return heroHTML()+
    secHead(t('feed.reco'),'<button class="link" data-act="goto" data-view="explore" type="button">'+esc(t('feed.all'))+'</button>')+
    '<div class="grid">'+rec.map(x=>{const n=visibleIds.push(x.r.id); return cardHTML(x.r,n).replace('</h3>','</h3><div class="why">▸ '+esc(recoWhy(x.r))+'</div>');}).join('')+'</div>'+
    secHead(t('feed.trend'))+
    '<div class="grid">'+trend.map(r=>{const n=visibleIds.push(r.id); return cardHTML(r,n);}).join('')+'</div>'+
    secHead(t('feed.fresh'))+
    '<div class="grid">'+fresh.map(r=>{const n=visibleIds.push(r.id); return cardHTML(r,n);}).join('')+'</div>';
}

function exploreList(){
  let list=allRes().filter(r=>inCat(r,state.cat));
  if(state.tag) list=list.filter(r=>r.tags.map(x=>x.toLowerCase()).indexOf(state.tag.toLowerCase())>=0);
  if(state.q){ list=list.map(r=>({r,s:searchScore(r,state.q)})).filter(x=>x.s>0).sort((a,b)=>b.s-a.s).map(x=>x.r); }
  const sorters={
    reco:(a,b)=>recoScore(b)-recoScore(a),
    trend:(a,b)=>likeCount(b)-likeCount(a),
    rating:(a,b)=>ratingOf(b).avg-ratingOf(a).avg,
    newest:(a,b)=>String(b.date).localeCompare(String(a.date)),
    az:(a,b)=>a.title.localeCompare(b.title)
  };
  if(!state.q) list.sort(sorters[state.sort]||sorters.reco);
  return list;
}
function exploreView(){
  const list=exploreList();
  const chips=['all','paper','article','experiment','journal','dataset','official'];
  return '<section class="toolbar" aria-label="Search and filter">'+
    '<div class="search-wrap"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.5" y2="16.5"/></svg>'+
    '<input id="searchInput" type="text" placeholder="'+esc(t('explore.searchph'))+'" value="'+esc(state.q)+'" autocomplete="off" aria-label="'+esc(t('explore.searchph'))+'"><div id="suggest" class="suggest" hidden></div></div>'+
    '<select id="sortSel" aria-label="'+esc(t('explore.sort'))+'"><option value="reco">'+esc(t('explore.sort'))+': '+esc(t('explore.sort.reco'))+'</option><option value="trend">'+esc(t('explore.sort'))+': '+esc(t('explore.sort.trend'))+'</option><option value="rating">'+esc(t('explore.sort'))+': '+esc(t('explore.sort.rating'))+'</option><option value="newest">'+esc(t('explore.sort'))+': '+esc(t('explore.sort.newest'))+'</option><option value="az">'+esc(t('explore.sort'))+': '+esc(t('explore.sort.az'))+'</option></select>'+
    '<div class="view-toggle" role="group" aria-label="View"><button data-act="vgrid" class="'+(state.listView?'':'is-active')+'" type="button">'+esc(t('explore.grid'))+'</button><button data-act="vlist" class="'+(state.listView?'is-active':'')+'" type="button">'+esc(t('explore.list'))+'</button></div>'+
  '</section>'+
  '<div class="chips">'+chips.map(c=>'<button class="chip'+(state.cat===c?' is-active':'')+'" data-act="setcat" data-cat="'+c+'" type="button">'+esc(t('explore.chip.'+c))+'</button>').join('')+
  (state.tag?'<button class="chip is-active" data-act="cleartag" type="button">#'+esc(state.tag)+' ✕</button>':'')+'</div>'+
  '<p class="count-line"><span class="prompt">$</span> ls '+esc(catName(state.cat))+' — <b style="color:var(--tx)">'+list.length+'</b> '+(list.length===1?t('explore.result'):t('explore.results'))+(state.q?' '+t('explore.for')+' “'+esc(state.q)+'”':'')+'</p>'+
  (list.length? '<div class="grid'+(state.listView?' list':'')+'">'+list.map(r=>{const n=visibleIds.push(r.id); return cardHTML(r,n);}).join('')+'</div>'
   : '<div class="empty"><span class="big">∅</span>'+esc(t('explore.empty'))+'<br>'+esc(t('explore.tryother'))+' <button class="link" data-act="cleartag" type="button">'+esc(t('explore.clearfilters'))+'</button></div>');
}

function noteRowHTML(r){
  const note=S.notes[r.id];
  return '<div class="note-item"><div class="note-body"><h3>'+esc(r.title)+'</h3>'+
    '<div class="card-meta"><span>'+esc(r.author)+'</span><span>·</span><span>'+esc(r.date)+'</span>'+(note&&note.ts?'<span>·</span><span>'+esc(timeAgo(note.ts))+'</span>':'')+'</div>'+
    '<p class="note-excerpt">'+esc((note&&note.text)||'')+'</p></div>'+
    '<button class="btn sm" data-act="read" data-id="'+r.id+'" type="button">'+t('my.open')+'</button></div>';
}

function myView(){
  const tabs=[['uploads',t('my.uploads')+' ('+S.uploads.length+')'],['saved',t('my.saved')+' ('+S.bookmarks.length+')'],['collections',t('my.collections')+' ('+S.collections.length+')'],['notes',t('my.notes')+' ('+Object.keys(S.notes).length+')'],['review',t('my.review')+' ('+dueList().length+')'],['progress',t('my.progress')],['history',t('my.history')]];
  let body='';
  if(state.mytab==='uploads'){
    body = S.uploads.length
      ? '<div class="grid">'+S.uploads.map(r=>{const n=visibleIds.push(r.id); return cardHTML(r,n);}).join('')+'</div>'
      : '<div class="empty"><span class="big">⇪</span>'+esc(t('my.empty.uploads'))+'<br><br><button class="btn primary" data-act="upload" type="button">'+t('my.uploadcta')+'</button></div>';
  } else if(state.mytab==='saved'){
    const list=S.bookmarks.map(getRes).filter(Boolean);
    body = list.length ? '<div class="grid">'+list.map(r=>{const n=visibleIds.push(r.id); return cardHTML(r,n);}).join('')+'</div>'
      : '<div class="empty"><span class="big">◇</span>'+esc(t('my.empty.saved'))+'</div>';
  } else if(state.mytab==='collections'){
    body = collectionsHTML();
  } else if(state.mytab==='notes'){
    const ids=Object.keys(S.notes).filter(id=>S.notes[id]&&S.notes[id].text&&getRes(id));
    body = ids.length ? '<div class="note-list">'+ids.map(id=>noteRowHTML(content(getRes(id)))).join('')+'</div>'
      : '<div class="empty"><span class="big">✎</span>'+esc(t('my.empty.notes'))+'</div>';
  } else if(state.mytab==='review'){
    body = reviewTabHTML();
  } else if(state.mytab==='progress'){
    const list=allRes().filter(r=>(S.progress[r.id]||0)>0);
    body = list.length ? '<div class="grid">'+list.map(r=>{const n=visibleIds.push(r.id); return cardHTML(r,n);}).join('')+'</div>'
      : '<div class="empty"><span class="big">…</span>'+esc(t('my.empty.progress'))+'</div>';
  } else {
    const list=S.history.map(h=>getRes(h.id)).filter(Boolean);
    body = list.length ? '<div class="grid">'+list.map(r=>{const n=visibleIds.push(r.id); return cardHTML(r,n);}).join('')+'</div>'
      : '<div class="empty"><span class="big">↺</span>'+esc(t('my.empty.history'))+'</div>';
  }
  return secHead(t('my.title')+' // '+(S.user.name||'guest'))+
    '<div class="tabs-sm tabs-wrap">'+tabs.map(x=>'<button class="'+(state.mytab===x[0]?'is-active':'')+'" data-act="mytab" data-tab="'+x[0]+'" type="button">'+esc(x[1])+'</button>').join('')+'</div>'+body;
}

function collectionsHTML(){
  let out='<div class="coll-new"><input id="collName" type="text" maxlength="60" placeholder="'+esc(t('collect.namePh'))+'"><button class="btn primary" data-act="newcoll" type="button">'+t('collect.create')+'</button></div>';
  if(!S.collections.length) return out+'<div class="empty"><span class="big">▤</span>'+esc(t('collect.empty'))+'</div>';
  out+='<div class="coll-grid">'+S.collections.map(c=>{
    const items=c.items.map(getRes).filter(Boolean);
    return '<div class="coll-card"><div class="coll-head"><h3>'+esc(c.name)+'</h3><span class="dim">'+items.length+' '+esc(t('collect.items'))+'</span></div>'+
      (items.length? '<ol class="coll-items">'+items.map(r=>'<li><button class="link" data-act="read" data-id="'+r.id+'" type="button">'+esc(r.title)+'</button><span class="dim">'+esc(r.author.split(' ').pop())+'</span><button class="icon-btn" data-act="collremove" data-cid="'+c.id+'" data-id="'+r.id+'" type="button" title="'+esc(t('collect.remove'))+'" aria-label="'+esc(t('collect.remove'))+'">✕</button></li>').join('')+'</ol>'
        : '<p class="dim" style="font-size:.75rem">'+esc(t('collect.none'))+'</p>')+
      '<div class="coll-actions"><button class="btn sm" data-act="collmd" data-cid="'+c.id+'" type="button">'+t('collect.md')+'</button><button class="btn sm" data-act="collbib" data-cid="'+c.id+'" type="button">'+t('collect.bib')+'</button><button class="btn sm" data-act="colljson" data-cid="'+c.id+'" type="button">'+t('collect.json')+'</button><button class="btn sm" data-act="collshare" data-cid="'+c.id+'" type="button">'+t('collect.share')+'</button><button class="btn sm danger-ghost" data-act="colldel" data-cid="'+c.id+'" type="button">'+esc(t('collect.remove'))+'</button></div>'+
    '</div>';
  }).join('')+'</div>';
  return out;
}

function reviewTabHTML(){
  const due=dueList();
  const upcoming=Object.keys(S.review).flatMap(qid=>Object.keys(S.review[qid]).map(k=>({qid, qi:+k, due:S.review[qid][k].due, miss:S.review[qid][k].miss||0})));
  upcoming.sort((a,b)=>a.due.localeCompare(b.due));
  const pendingTotal=upcoming.length;
  let out='<p class="count-line"><span class="prompt">$</span> '+esc(t('quiz.review.desc'))+'</p>';
  out+='<div class="panel review-panel"><div class="review-top"><div class="hstat"><b>'+due.length+'</b>'+esc(t('quiz.due'))+'</div><div class="hstat"><b>'+pendingTotal+'</b>'+(lang()==='hi'?'कुल निर्धारित':'scheduled')+'</div>'+
    '<button class="btn primary" data-act="review" type="button" '+(due.length?'':'disabled')+'>'+t('quiz.review.start')+'</button></div>';
  if(due.length){
    out+='<table class="board" style="margin-top:10px"><thead><tr><th>#</th><th>'+(lang()==='hi'?'प्रश्न':'question')+'</th><th>'+(lang()==='hi'?'मॉड्यूल':'module')+'</th><th>'+(lang()==='hi'?'नियत':'due')+'</th></tr></thead><tbody>'+
      due.map((d,i)=>{ const q=QUIZZES.find(x=>x.id===d.qid); const item=q.qs[d.qi];
        return '<tr><td>'+(i+1)+'</td><td>'+esc(item.q.slice(0,70))+'…</td><td>'+esc(quizLoc(q).name)+'</td><td class="'+ (d.due<todayStr()?'overdue':'') +'">'+esc(d.due)+'</td></tr>';
      }).join('')+'</tbody></table>';
  }
  const future=upcoming.filter(u=>u.due>todayStr());
  if(future.length){
    out+='<h3 class="mini-head">'+(lang()==='hi'?'आगामी':'upcoming')+'</h3><div class="upcoming">'+future.slice(0,12).map(u=>{ const q=QUIZZES.find(x=>x.id===u.qid); return '<span class="pill-date">'+esc(u.due)+' · '+esc(quizLoc(q).name)+'</span>'; }).join('')+'</div>';
  }
  return out+'</div>';
}

function quizzesView(){
  const due=dueList().length;
  return secHead(t('quiz.title'))+
  '<p class="count-line"><span class="prompt">$</span> '+t('quiz.meta')+' <b style="color:var(--tx)">'+S.quizRuns+'</b></p>'+
  (due? '<div class="review-banner"><span class="big">⟳</span><div><b>'+due+' '+esc(t('quiz.due'))+'</b><br><span class="dim">'+esc(t('quiz.review.desc'))+'</span></div><button class="btn primary" data-act="review" type="button">'+t('quiz.review.start')+'</button></div>' : '')+
  '<div class="quiz-grid">'+QUIZZES.map(q=>{
    const best=S.quizBest[q.id], qd=dueForQuiz(q.id), loc=quizLoc(q);
    return '<div class="quiz-card"><span class="type-badge paper">'+esc(q.title)+'</span><h3>'+esc(loc.name)+'</h3><p>'+esc(loc.desc)+'</p>'+
    '<div class="quiz-meta"><span>'+q.qs.length+' '+esc(t('quiz.questions'))+'</span><span>·</span><span>'+esc(t('quiz.best'))+': '+(best!=null?best+'/'+q.qs.length:'—')+'</span>'+(S.perfects.indexOf(q.id)>=0?'<span style="color:var(--amber)">'+esc(t('quiz.perfected'))+'</span>':'')+(qd?'<span class="due-flag">⟳ '+qd+' '+esc(t('quiz.due'))+'</span>':'')+'</div>'+
    '<button class="btn primary" data-act="quiz" data-id="'+q.id+'" type="button">'+t('quiz.run')+'</button></div>';
  }).join('')+'</div>';
}

function heatmapHTML(){
  const weeks=26, dayMs=86400000;
  const end=new Date(); end.setHours(12,0,0,0);
  /* align the grid to week columns (Mon–Sun) like GitHub */
  const dow=(end.getDay()+6)%7;            /* 0 = Monday */
  const lastMonday=new Date(end.getTime()-dow*dayMs);
  const start=new Date(lastMonday.getTime()-(weeks-1)*7*dayMs);
  let cols='';
  for(let w=0; w<weeks; w++){
    let col='<div class="heat-col">';
    for(let d=0; d<7; d++){
      const dt=new Date(start.getTime()+(w*7+d)*dayMs);
      const iso=dt.getFullYear()+'-'+pad2(dt.getMonth()+1)+'-'+pad2(dt.getDate());
      const pts=S.activity[iso]||0;
      const lvl=pts>=100?4:pts>=50?3:pts>=20?2:pts>0?1:0;
      const future=dt>end;
      col+='<i class="heat heat'+lvl+(future?' ghost':'')+'" title="'+iso+' · '+pts+' pts"></i>';
    }
    cols+=col+'</div>';
  }
  return '<div class="heat-wrap"><div class="heat-grid" aria-hidden="true">'+cols+'</div><div class="heat-legend"><span>'+esc(t('ranks.less'))+'</span><i class="heat heat0"></i><i class="heat heat1"></i><i class="heat heat2"></i><i class="heat heat3"></i><i class="heat heat4"></i><span>'+esc(t('ranks.more'))+'</span></div></div>';
}

function ranksView(){
  const weekly=weeklyBoard();
  const alltime=RIVALS.map(r=>({name:r.name,pts:r.total,me:false})).concat([{name:(S.user.name||'guest')+' ('+t('ranks.you')+')',pts:S.points,me:true}]).sort((a,b)=>b.pts-a.pts);
  const rows = state.ranktab==='weekly'?weekly:alltime;
  const myPos=rows.findIndex(r=>r.me)+1;
  const li=levelIdx();
  const hist=S.pointsHist.length?S.pointsHist:[{d:todayStr(),p:S.points}];
  const max=Math.max.apply(null,hist.map(h=>h.p).concat([1]));
  return secHead(t('ranks.title')+' // '+t('ranks.leaderboard'))+
  '<div class="panel"><h2><span class="prompt">'+chev()+'</span> '+esc(t('ranks.stats'))+'</h2>'+
    '<div class="hero-stats" style="margin-top:0"><div class="hstat"><b>'+S.points.toLocaleString()+'</b>'+esc(t('ranks.points'))+'</div><div class="hstat"><b>'+t('ranks.level')+' '+(li+1)+'</b>'+LEVELS[li]+'</div><div class="hstat"><b>'+S.streak.count+'</b>'+esc(t('ranks.streak'))+'</div><div class="hstat"><b>#'+myPos+'</b>'+esc(t('ranks.rank'))+'</div><div class="hstat"><b>'+S.completed.length+'</b>'+esc(t('ranks.completed'))+'</div><div class="hstat"><b>'+S.quizRuns+'</b>'+esc(t('ranks.quizzes'))+'</div></div>'+
    '<h2 style="margin-top:14px"><span class="prompt">'+chev()+'</span> '+esc(t('ranks.history'))+' <span class="dim">(14d)</span></h2><div class="hist-bars">'+hist.map(h=>'<i style="height:'+Math.max(4,Math.round(h.p/max*100))+'%" title="'+h.d+': '+h.p+' pts"></i>').join('')+'</div>'+
    '<h2 style="margin-top:18px"><span class="prompt">'+chev()+'</span> '+esc(t('ranks.heat'))+' <span class="dim">(26w)</span></h2>'+heatmapHTML()+'</div>'+
  '<div class="panel"><h2><span class="prompt">'+chev()+'</span> '+esc(t('ranks.leaderboard'))+'</h2>'+
    '<div class="tabs-sm"><button class="'+(state.ranktab==='weekly'?'is-active':'')+'" data-act="ranktab" data-tab="weekly" type="button">'+esc(t('ranks.weekly'))+'</button><button class="'+(state.ranktab==='alltime'?'is-active':'')+'" data-act="ranktab" data-tab="alltime" type="button">'+esc(t('ranks.alltime'))+'</button></div>'+
    '<div style="overflow-x:auto"><table class="board"><thead><tr><th>#</th><th>'+esc(t('ranks.col.researcher'))+'</th><th>'+esc(t('ranks.col.points'))+'</th><th>'+esc(t('ranks.col.status'))+'</th></tr></thead><tbody>'+
    rows.map((r,i)=>'<tr class="'+(r.me?'me':'')+'"><td>'+(i+1)+'</td><td>'+esc(r.name)+'</td><td>'+r.pts.toLocaleString()+'</td><td>'+(r.me?'◉ '+esc(t('ranks.you')):(i===0?esc(t('ranks.leader')):esc(t('ranks.active'))))+'</td></tr>').join('')+
    '</tbody></table></div></div>'+
  '<div class="panel"><h2><span class="prompt">'+chev()+'</span> '+esc(t('ranks.ach'))+' <span class="dim">('+S.ach.length+'/'+ACHS.length+')</span></h2><div class="ach-grid">'+
    ACHS.map(a=>{const un=S.ach.indexOf(a.id)>=0; return '<div class="ach'+(un?'':' locked')+'"><span class="medal">'+(un?a.i:'?')+'</span><span><b>'+esc(a.n)+'</b><span>'+esc(achDesc(a))+(a.b?' · +'+a.b+' pts':'')+'</span></span></div>';}).join('')+
  '</div></div>';
}

/* ---------- render root ---------- */
const TYPED_LINES_EN=['indexing 12 research modules… OK','linking IIT_KGP.lib… OK','syncing leaderboard… OK','ready. pick a resource and earn points.'];
const TYPED_LINES_HI=['12 रिसर्च मॉड्यूल अनुक्रमित… OK','IIT_KGP.lib लिंक हो रहा है… OK','लीडरबोर्ड सिंक… OK','तैयार। एक संसाधन चुनें और अंक कमाएँ।'];
let typedTimer=null;
function startTyped(){
  stopTyped();
  const el=$('#typed'); if(!el) return;
  const lines=lang()==='hi'?TYPED_LINES_HI:TYPED_LINES_EN;
  if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches){
    let li=0, ci=0, del=false;
    typedTimer=setInterval(()=>{
      const line=lines[li];
      if(!del){ ci++; if(ci>=line.length+14) del=true; }
      else { ci--; if(ci<=0){ del=false; li=(li+1)%lines.length; } }
      el.textContent=line.slice(0,Math.max(0,Math.min(ci,line.length)));
    },55);
  } else { el.textContent=lines[3]; }
}
function stopTyped(){ if(typedTimer){ clearInterval(typedTimer); typedTimer=null; } }

function render(){
  visibleIds=[];
  const root=$('#viewRoot'); if(!root) return;
  if(state.view==='feed') root.innerHTML=feedView();
  else if(state.view==='explore') root.innerHTML=exploreView();
  else if(state.view==='my') root.innerHTML=myView();
  else if(state.view==='quizzes') root.innerHTML=quizzesView();
  else if(state.view==='ranks') root.innerHTML=ranksView();
  renderTree(); renderStats(); renderMiniRanks(); renderReco(); renderBell(); checkGoal();
  if(state.view==='feed') startTyped(); else stopTyped();
  if(state.view==='explore') wireExplore();
  syslog('rendered view: '+state.view+(state.view==='explore'?' / '+state.cat:''));
}

/* ---------- explore wiring ---------- */
function wireExplore(){
  const inp=$('#searchInput'), box=$('#suggest'), sort=$('#sortSel');
  if(!inp) return;
  sort.value=state.sort;
  sort.addEventListener('change',()=>{ state.sort=sort.value; render(); });
  let deb=null;
  inp.addEventListener('input',()=>{
    clearTimeout(deb);
    deb=setTimeout(()=>{ state.q=inp.value.trim(); render(); const n=$('#searchInput'); if(n){ n.focus(); n.setSelectionRange(n.value.length,n.value.length); } },350);
    showSuggest(inp.value.trim());
  });
  inp.addEventListener('focus',()=>showSuggest(inp.value.trim()));
  inp.addEventListener('keydown',e=>{
    if(e.key==='Enter'){ e.preventDefault(); commitSearch(inp.value.trim()); }
    if(e.key==='Escape'){ inp.value=''; state.q=''; render(); }
  });
  inp.addEventListener('blur',()=>setTimeout(()=>{ if(box) box.hidden=true; },150));
}
function showSuggest(q){
  const box=$('#suggest'); if(!box) return;
  let items=[];
  if(!q){ items=S.searches.slice(0,5).map(s=>({t:s,tag:t('search.recent')})); }
  else {
    const seen={};
    allRes().forEach(r=>{ if(r.title.toLowerCase().includes(q.toLowerCase())&&!seen[r.title]){ seen[r.title]=1; items.push({t:r.title,tag:r.type}); } });
    allRes().forEach(r=>r.tags.forEach(tag=>{ if(tag.toLowerCase().includes(q.toLowerCase())&&!seen['#'+tag]){ seen['#'+tag]=1; items.push({t:'#'+tag,tag:t('search.tag')}); } }));
    items=items.slice(0,7);
  }
  if(!items.length){ box.hidden=true; return; }
  box.innerHTML=items.map(x=>'<button data-sug="'+esc(x.t)+'" type="button"><span class="prompt">▸</span> '+esc(x.t)+'<span class="tag">'+esc(x.tag)+'</span></button>').join('');
  box.hidden=false;
  $$('button',box).forEach(b=>b.addEventListener('mousedown',e=>{ e.preventDefault(); commitSearch(b.dataset.sug); }));
}
function commitSearch(q){
  if(q[0]==='#'){ state.tag=q.slice(1); state.q=''; }
  else { state.q=q; if(q&&S.searches.indexOf(q)<0){ S.searches.unshift(q); S.searches=S.searches.slice(0,8); save(); } }
  state.view='explore';
  $$('.tab').forEach(x=>x.classList.toggle('is-active',x.dataset.view==='explore'));
  render();
  const n=$('#searchInput'); if(n&&state.q) n.focus();
}

/* ---------- actions ---------- */
function openSourceURL(r){
  return r.type==='official' ? KGP : (r.mine ? (r.url||KGP) : 'https://scholar.google.com/scholar?q='+encodeURIComponent(r.title+' '+(r.author||'')));
}
function doLike(id){
  const r=getRes(id); if(!r) return;
  if(S.likes[id]){ delete S.likes[id]; toast(esc(t('action.unlike'))+' “'+esc(r.title.slice(0,40))+'…”'); }
  else { S.likes[id]=1; addPts(5,lang()==='hi'?'संसाधन पसंद करना':'liking a resource'); grant('first-like'); notify((lang()==='hi'?'आपने पसंद किया ':'You liked ')+'<b>'+esc(r.title)+'</b>.'); }
  save(); render();
  if(readerId===id) openReader(id,true);
}
function doSave(id){
  const r=getRes(id); if(!r) return;
  const i=S.bookmarks.indexOf(id);
  if(i>=0){ S.bookmarks.splice(i,1); toast(esc(t('action.bookmarkRemoved'))); }
  else { S.bookmarks.push(id); toast(t('action.saved')); if(S.bookmarks.length>=3) grant('curator'); }
  save(); render();
  if(readerId===id) openReader(id,true);
}
function doOpen(id){
  const r=getRes(id); if(!r) return;
  pushHistory(id);
  const p=Math.max(S.progress[id]||0,10); S.progress[id]=p; save();
  addPts(10,lang()==='hi'?'स्रोत खोलना':'opening '+(r.type==='official'?'library':'source'));
  syslog('opened external source: '+r.title.slice(0,40));
  const destination=openSourceURL(r);
  try{ window.open(destination,'_blank','noopener,noreferrer'); }catch(e){ location.href=destination; }
  render();
}
function pushHistory(id){
  S.history=S.history.filter(h=>h.id!==id);
  S.history.unshift({id:id,ts:Date.now()});
  if(S.history.length>30) S.history.length=30;
  save();
}

/* ---------- citation styles ---------- */
const CITE_STYLES=['apa','bibtex','mla','ieee'];
function citeString(r, style){
  const yr=String(r.date).slice(0,4);
  return buildCitation(r, style, yr);
}
function buildCitation(raw, style, yr){
  const title=raw.title.replace(/\.$/,'');
  const parts=raw.author.replace(/^(Dr|Prof|Mr|Ms|Mrs)\.?\s+/,'').split(/\s+/);
  const family=parts[parts.length-1];
  const given=parts.slice(0,-1);
  const initials=given.map(w=>w[0]?w[0].toUpperCase()+'.':'').join(' ');
  switch(style){
    case 'bibtex': {
      const key=(family+yr+title).toLowerCase().replace(/[^a-z0-9]/g,'').slice(0,22)||'kgref';
      const type = raw.type==='dataset' ? 'misc' : 'article';
      return '@'+type+'{'+key+',\n  author = {'+raw.author+'},\n  title = {'+title+'},\n  year = {'+yr+'},\n  publisher = {'+raw.org+'},\n  note = {Retrieved via Knowlegify Research Terminal}'+(raw.url?',\n  url = {'+raw.url+'}':'')+'\n}';
    }
    case 'mla': {
      const g=given.length? given[0]+' '+initials.replace(/\./g,'.').trim() : '';
      return family+', '+given.join(' ')+'. "'+title+'." '+raw.org+', '+yr+'.';
    }
    case 'ieee': {
      return (initials?initials+' ':'')+family+', "'+title+'," '+raw.org+', '+yr+'.';
    }
    default:
      return raw.author+' ('+yr+'). '+title+'. '+raw.org+'. Retrieved via Knowlegify Research Terminal.';
  }
}

/* ---------- modal ---------- */
let modalCleanup=null, readerId=null;
function openModal(title, html, wide){
  if(modalCleanup){ modalCleanup(); modalCleanup=null; }
  $('#modalTitle').textContent=title;
  $('#modalBody').innerHTML=html;
  const mw=$('.modal'); if(mw) mw.classList.toggle('wide',!!wide);
  $('#modalWrap').hidden=false;
  const f=$('#modalBody input, #modalBody button, #modalBody textarea, #modalBody select');
  if(f) f.focus();
}
function closeModal(){
  $('#modalWrap').hidden=true;
  if(modalCleanup){ modalCleanup(); modalCleanup=null; }
  readerId=null;
}

/* ---------- highlights ---------- */
function hlHTML(text, id){
  const hls=(S.hl[id]||[]);
  const found=[];
  hls.forEach((h,hi)=>{
    if(!h.t) return;
    let from=0; let idx=text.indexOf(h.t,from);
    while(idx>=0 && found.length<40){
      found.push({s:idx,e:idx+h.t.length,hi});
      from=idx+h.t.length; idx=text.indexOf(h.t,from);
    }
  });
  if(!found.length) return esc(text);
  found.sort((a,b)=>a.s-b.s);
  let out='', pos=0;
  found.forEach(r=>{
    if(r.s<pos) return;
    out+=esc(text.slice(pos,r.s))+'<mark class="hl" data-hl="'+r.hi+'" title="'+esc(t('hl.clickRemove'))+'">'+esc(text.slice(r.s,r.e))+'</mark>';
    pos=r.e;
  });
  out+=esc(text.slice(pos));
  return out;
}
function hlCapture(){
  const body=$('#modalBody'); if(!body||!readerId) return;
  const sel=window.getSelection(); if(!sel||sel.isCollapsed) return;
  const text=sel.toString().replace(/\s+/g,' ').trim();
  if(text.length<4||text.length>260) return;
  const host=sel.anchorNode&&(sel.anchorNode.nodeType===3?sel.anchorNode.parentElement:sel.anchorNode);
  if(!host||!body.contains(host)) return;
  if(host.closest('textarea,input,.cite,.hl-list,.cite-row')) return;
  const sec=host.closest('.reader-sec'); if(!sec) return;
  S.hl[readerId]=S.hl[readerId]||[];
  if(S.hl[readerId].some(h=>h.t===text)) return;
  S.hl[readerId].push({t:text,ts:Date.now()});
  save(); toast(esc(t('hl.saved'))+' <mark class="hl">'+esc(text.slice(0,28))+(text.length>28?'…':'')+'</mark>');
  sel.removeAllRanges();
  openReader(readerId, true);
}

/* ---------- reader ---------- */
function openReader(id, keepScroll){
  const r=getRes(id); if(!r) return;
  pushHistory(id);
  readerId=id;
  const loc=content(r);
  if(!S.progress[id]){ S.progress[id]=5; save(); }
  render();
  const rt=ratingOf(r), prog=S.progress[id]||0;
  const liked=!!S.likes[id], saved=S.bookmarks.indexOf(id)>=0, following=S.follows.indexOf(r.author)>=0;
  const note=(S.notes[id]&&S.notes[id].text)||'';
  const usedStyle = S.citeStyle && CITE_STYLES.indexOf(S.citeStyle)>=0 ? S.citeStyle : 'apa';
  const scroller = $('#modalBody');
  const prevTop = keepScroll && scroller ? scroller.scrollTop : 0;
  const hls=(S.hl[id]||[]);
  const inColls=S.collections.map(c=>({c, has:c.items.indexOf(id)>=0}));
  openModal('read // '+r.type, ''+
    '<span class="type-badge '+(TYPE_BADGE[r.type]||'paper')+'">'+esc(r.type)+'</span>'+
    '<h3 style="margin-top:10px">'+esc(loc.title)+'</h3>'+
    '<div class="card-meta"><span>'+esc(loc.author)+' · '+esc(loc.org)+'</span><span>·</span><span>'+esc(r.date)+'</span><span>·</span><span>'+r.read+' min read</span></div>'+
    '<div class="progress-wrap" style="margin-top:10px"><div class="bar"><i id="rdBar" style="width:'+prog+'%"></i></div><span id="rdPct">'+prog+'%</span></div>'+
    '<div class="reader-sec" data-sec-idx="0"><h4>'+esc(t('reader.abstract'))+'</h4><p>'+hlHTML(loc.abs,id)+'</p></div>'+
    '<div class="reader-sec" data-sec-idx="1"><h4>'+esc(t('reader.findings'))+'</h4><ul>'+loc.findings.map(f=>'<li>'+hlHTML(f,id)+'</li>').join('')+'</ul></div>'+
    '<div class="reader-sec" data-sec-idx="2"><h4>'+esc(t('reader.methods'))+'</h4><p>'+hlHTML(loc.methods,id)+'</p></div>'+
    (hls.length? '<div class="hl-list"><h4>'+esc(t('reader.highlights'))+' ('+hls.length+')</h4>'+hls.map((h,i)=>'<div class="hl-item"><mark class="hl" data-hl="'+i+'" title="'+esc(t('hl.clickRemove'))+'">'+esc(h.t.slice(0,90))+(h.t.length>90?'…':'')+'</mark><span class="dim">'+esc(timeAgo(h.ts))+'</span></div>').join('')+'</div>' : '')+
    '<div class="reader-sec notes-sec"><h4>'+esc(t('reader.notes'))+' <span class="dim">· '+esc(t('autoSave'))+'</span></h4>'+
      '<textarea id="rdNote" class="field" maxlength="2000" placeholder="'+esc(t('reader.notesPh'))+'">'+esc(note)+'</textarea>'+
      '<div class="note-foot"><span class="dim" id="noteState">'+((S.notes[id]&&S.notes[id].ts)?esc(timeAgo(S.notes[id].ts)):'')+'</span><button class="btn sm" data-act="savenote" type="button">'+t('reader.notesSave')+'</button></div></div>'+
    '<div class="cite-row"><label class="lbl" style="margin:0" for="citeStyle">'+esc(t('reader.citation'))+' · '+esc(t('reader.citeStyle'))+'</label><select id="citeStyle">'+CITE_STYLES.map(s=>'<option value="'+s+'" '+(s===usedStyle?'selected':'')+'>'+s.toUpperCase()+'</option>').join('')+'</select></div>'+
    '<div class="cite" id="citeTxt">'+esc(citeString(r,usedStyle))+'</div>'+
    '<div class="tags" style="margin-top:10px">'+r.tags.map(tag=>'<button class="tag" data-act="tag" data-tag="'+esc(tag)+'" type="button">#'+esc(tag)+'</button>').join('')+'</div>'+
    '<label class="checkline"><input type="checkbox" data-sec="0" '+(prog>=34?'checked':'')+'> '+esc(t('reader.check0'))+' <span class="dim">(+progress)</span></label>'+
    '<label class="checkline"><input type="checkbox" data-sec="1" '+(prog>=67?'checked':'')+'> '+esc(t('reader.check1'))+'</label>'+
    '<label class="checkline"><input type="checkbox" data-sec="2" '+(prog>=100||S.completed.indexOf(id)>=0?'checked':'')+'> '+esc(t('reader.check2'))+'</label>'+
    '<div class="set-row" style="margin-top:8px"><span>'+esc(t('reader.rating'))+' <span class="dim">(avg '+rt.avg.toFixed(1)+' · '+rt.n+')</span></span><span class="stars" id="rateStars">'+[1,2,3,4,5].map(i=>'<button data-star="'+i+'" class="'+((S.ratings[id]||0)>=i?'lit':'')+'" type="button" aria-label="'+i+' stars">★</button>').join('')+'</span></div>'+
    '<div class="read-actions">'+
      '<button class="btn primary" id="rdComplete" type="button">'+t('reader.complete')+' +25</button>'+
      '<button class="btn" data-act="like" data-id="'+id+'" type="button">'+(liked?t('reader.liked'):t('reader.like'))+'</button>'+
      '<button class="btn" data-act="comments" data-id="'+id+'" type="button">'+esc(t('reader.comments'))+' ('+commentsOf(id).length+')</button>'+
      '<button class="btn" data-act="save" data-id="'+id+'" type="button">'+(saved?t('reader.saved'):t('reader.save'))+'</button>'+
      '<button class="btn" data-act="collections" data-id="'+id+'" type="button">▤ '+esc(t('collect.add'))+'</button>'+
      '<button class="btn ghost" data-act="copycite" type="button">'+t('reader.copy')+'</button>'+
      '<button class="btn ghost" data-act="readprint" type="button">⎙ '+esc(t('print.title'))+'</button>'+
      '<button class="btn ghost" data-act="follow" data-author="'+esc(r.author)+'" type="button">'+(following?t('reader.following'):'+ follow '+esc(r.author.split(' ')[0]||r.author))+'</button>'+
    '</div>'+
    '<div class="source-row">'+
      '<button class="btn sm" data-act="open" data-id="'+id+'" type="button">'+t('reader.source')+'</button>'+
      '<a class="btn sm ghost" href="https://scholar.google.com/scholar?q='+encodeURIComponent(r.title+' '+r.author)+'" target="_blank" rel="noopener noreferrer">'+t('reader.openScholar')+'</a>'+
      '<a class="btn sm ghost" href="https://ndl.iitkgp.ac.in/" target="_blank" rel="noopener noreferrer">'+t('reader.openNdl')+'</a>'+
      (r.url&&r.mine? '<a class="btn sm ghost" href="'+esc(r.url)+'" target="_blank" rel="noopener noreferrer">'+t('reader.openUrl')+'</a>':'')+
    '</div>'+
    '<p class="explore-note"><b>'+esc(t('reader.explore.title'))+':</b> '+esc(t('reader.explore.body'))+'</p>'+
    (inColls.filter(x=>x.has).length? '<div class="in-colls">'+inColls.filter(x=>x.has).map(x=>'<span class="pill-date">▤ '+esc(x.c.name)+'</span>').join(' ')+'</div>':''),
    true);

  const sc=$('#modalBody'); if(sc) sc.scrollTop=prevTop;

  modalCleanup=()=>{ document.removeEventListener('mouseup',hlCapture); };

  $$('#modalBody [data-sec]').forEach(cb=>cb.addEventListener('change',()=>{
    const boxes=$$('#modalBody [data-sec]');
    const n=boxes.filter(b=>b.checked).length;
    const p=Math.round(n/3*100);
    S.progress[id]=p; save(); render();
    const bar=$('#rdBar'); if(bar) bar.style.width=p+'%';
    const pct=$('#rdPct'); if(pct) pct.textContent=p+'%';
    syslog('reading progress '+r.id+': '+p+'%');
  }));
  $$('#rateStars button').forEach(b=>b.addEventListener('click',()=>{
    S.ratings[id]=parseInt(b.dataset.star,10); save();
    $$('#rateStars button').forEach(x=>x.classList.toggle('lit',parseInt(x.dataset.star,10)<=S.ratings[id]));
    toast(esc(t('action.rated'))+' <b>'+S.ratings[id]+'★</b> '+esc(t('action.thanks'))); beep(880,0.07);
    render();
  }));
  const styleSel=$('#citeStyle');
  if(styleSel) styleSel.addEventListener('change',()=>{
    S.citeStyle=styleSel.value; save();
    const ct=$('#citeTxt'); if(ct) ct.textContent=citeString(r,S.citeStyle);
    syslog('citation style → '+S.citeStyle);
  });
  const rdNote=$('#rdNote');
  if(rdNote){
    let ndeb=null;
    rdNote.addEventListener('input',()=>{
      clearTimeout(ndeb);
      ndeb=setTimeout(()=>{
        S.notes[id]={text:rdNote.value, ts:Date.now()}; save();
        const st=$('#noteState'); if(st) st.textContent=t('autoSave')+' · '+nowT();
      },500);
    });
  }
  const doneBtn=$('#rdComplete');
  if(doneBtn) doneBtn.addEventListener('click',()=>{
    S.progress[id]=100;
    if(S.completed.indexOf(id)<0){
      S.completed.push(id); ensureDaily(); S.daily.read++;
      addPts(25,'completing “'+r.title.slice(0,32)+'…”');
      notify((lang()==='hi'?'पूर्ण किया ':'Completed ')+'<b>'+esc(r.title)+'</b>. +25 pts.');
      grant('scholar'); if(S.completed.length>=3) grant('bookworm');
    }
    save(); closeModal(); render();
  });
  /* highlight capture on selection */
  document.addEventListener('mouseup',hlCapture);
  syslog('reader opened: '+r.title.slice(0,44));
}

/* ---------- collections ---------- */
function collById(id){ return S.collections.find(c=>c.id===id); }
function openCollections(rid){
  const r=getRes(rid); if(!r) return;
  const rows=S.collections.map(c=>'<label class="coll-pick"><input type="checkbox" data-cpick="'+c.id+'" '+(c.items.indexOf(rid)>=0?'checked':'')+'> '+esc(c.name)+' <span class="dim">('+c.items.length+')</span></label>').join('');
  openModal('▤ '+t('collect.title'),
    '<p><b>'+esc(r.title)+'</b></p>'+
    '<div class="coll-picks">'+(rows||'<div class="empty" style="padding:18px">'+esc(t('collect.empty'))+'</div>')+'</div>'+
    '<div class="coll-new"><input id="collName2" type="text" maxlength="60" placeholder="'+esc(t('collect.namePh'))+'"><button class="btn primary" data-act="newcoll2" data-id="'+rid+'" type="button">'+t('collect.create')+'</button></div>'+
    '<div style="margin-top:12px"><button class="btn" data-act="read" data-id="'+rid+'" type="button">'+esc(t('common.back'))+'</button></div>');
  $$('#modalBody [data-cpick]').forEach(cb=>cb.addEventListener('change',()=>{
    const cid=cb.dataset.cpick, c=collById(cid); if(!c) return;
    const i=c.items.indexOf(rid);
    if(cb.checked && i<0) c.items.push(rid);
    if(!cb.checked && i>=0) c.items.splice(i,1);
    save(); render();
    toast(cb.checked?esc(t('collect.added')):esc(t('collect.removed')));
  }));
}
function createCollection(name, rid){
  if(!name) return null;
  const c={id:uid('col'), name:name.slice(0,60), items:rid?[rid]:[]};
  S.collections.push(c); save();
  toast(esc(t('collect.created'))+' <b>'+esc(c.name)+'</b>');
  return c;
}
function collectionExport(cid, kind){
  const c=collById(cid); if(!c) return;
  const items=c.items.map(getRes).filter(Boolean);
  const slug=c.name.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')||'collection';
  if(kind==='md'){
    let md='# '+c.name+'\n\n_('+items.length+' '+t('collect.items')+' · Knowlegify)_\n\n';
    items.forEach((r,i)=>{ md+=(i+1)+'. '+r.author+' ('+r.date.slice(0,4)+'). **'+r.title+'**. '+r.org+'.\n'; });
    downloadFile(slug+'.md', md, 'text/markdown;charset=utf-8');
  } else if(kind==='bib'){
    const bib=items.map(r=>citeString(r,'bibtex')).join('\n\n');
    downloadFile(slug+'.bib', bib||'% empty collection', 'application/x-bibtex;charset=utf-8');
  } else {
    downloadFile(slug+'.json', JSON.stringify({name:c.name, exportedVia:'Knowlegify', exported:todayStr(), items:items.map(slimRes)},null,2), 'application/json');
  }
  toast(esc(t('collect.exported'))+': <b>'+esc(slug)+'.'+kind+'</b>');
}
function slimRes(r){ const l=content(r); return {id:r.id,type:r.type,title:l.title,author:r.author,org:r.org,date:r.date,url:r.url,tags:r.tags,abs:l.abs}; }
function shareCollection(cid){
  const c=collById(cid); if(!c) return;
  const items=c.items.map(getRes).filter(Boolean);
  if(!items.length){ toast(esc(t('collect.shareEmpty')),'warn'); return; }
  const payload={t:c.name.slice(0,60), items:items.map(r=>({id:r.id,title:r.title,author:r.author,org:r.org,date:r.date}))};
  const b64=btoa(unescape(encodeURIComponent(JSON.stringify(payload)))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
  const link=location.href.split('#')[0]+'#c='+b64;
  const done=()=>toast(esc(t('share.copied')));
  if(navigator.clipboard&&navigator.clipboard.writeText) navigator.clipboard.writeText(link).then(done,()=>prompt('Copy:',link));
  else prompt('Copy:',link);
}
function importSharedCollection(){
  const m=location.hash.match(/^#c=([A-Za-z0-9_-]+)/);
  if(!m) return;
  try{
    const json=decodeURIComponent(escape(atob(m[1].replace(/-/g,'+').replace(/_/g,'/'))));
    const data=JSON.parse(json);
    if(!data||!Array.isArray(data.items)) throw 0;
    const items=data.items.map(x=>getRes(x.id)||allRes().find(r=>r.title===x.title)).filter(Boolean);
    openModal(t('share.title'), '<h3>▤ '+esc(data.t||'shared collection')+'</h3>'+
      '<p>'+data.items.length+' '+esc(t('collect.items'))+' · '+(lang()==='hi'?'लिंक से साझा':'shared via link')+'</p>'+
      '<div class="coll-items">'+data.items.map(x=>'<li>'+esc(x.author)+' — <b>'+esc(x.title)+'</b></li>').join('')+'</div>'+
      '<div style="display:flex;gap:8px;margin-top:12px"><button class="btn primary" id="impColl" type="button">'+t('collect.create')+'</button><button class="btn ghost" data-close-modal type="button">'+esc(t('common.close'))+'</button></div>');
    $('#impColl').addEventListener('click',()=>{
      const c=createCollection(data.t||'shared', null);
      c.items=Array.from(new Set(items.map(r=>r.id)));
      save(); closeModal(); state.view='my'; state.mytab='collections';
      $$('.tab').forEach(x=>x.classList.toggle('is-active',x.dataset.view==='my'));
      render();
    });
    try{ history.replaceState(null,'',location.pathname+location.search); }catch(_){ }
  }catch(e){ toast(esc(t('toast.badbackup')),'warn'); }
}

/* ---------- comments ---------- */
function openComments(id){
  const r=getRes(id); if(!r) return;
  const list=commentsOf(id);
  openModal(t('reader.comments')+' // '+r.title.slice(0,42), ''+
    '<div id="cList">'+(list.length?list.map(c=>'<div class="comment"><div class="chead"><b>'+esc(c.u)+'</b><span>'+timeAgo(c.ts)+'</span></div><p>'+esc(c.t)+'</p></div>').join(''):'<div class="empty"><span class="big">…</span>'+(lang()==='hi'?'अभी कोई टिप्पणी नहीं। समीक्षा शुरू करें।':'no comments yet. Start the peer review.')+'</div>')+'</div>'+
    '<form class="comment-form" id="cForm"><input id="cInput" type="text" placeholder="'+(lang()==='hi'?'टिप्पणी लिखें… ( +5 अंक )':'write a comment… ( +5 pts )')+'" maxlength="280" aria-label="'+(lang()==='hi'?'टिप्पणी':'comment')+'"><button class="btn primary" type="submit">'+(lang()==='hi'?'भेजें_':'post_')+'</button></form>');
  $('#cForm').addEventListener('submit',e=>{
    e.preventDefault();
    const v=$('#cInput').value.trim();
    if(v.length<2){ toast(esc(t('toast.commShort')),'warn'); return; }
    (S.comments[id]=S.comments[id]||[]).push({u:(S.user.name||'guest'),t:v,ts:Date.now()});
    save(); addPts(5,'posting a comment'); grant('commentator');
    openComments(id); render();
  });
}

/* ---------- upload ---------- */
function openUpload(){
  openModal(t('upload.title'),
    '<p>'+t('upload.blurb')+' <span class="prompt">+30 pts</span></p>'+
    '<label class="lbl" for="upTitle">'+esc(t('upload.titleLbl'))+' *</label><input id="upTitle" class="field" type="text" maxlength="120" placeholder="e.g. Solar Still from Scrap Aluminium — Field Results">'+
    '<div class="form-row"><div><label class="lbl" for="upType">'+esc(t('upload.typeLbl'))+'</label><select id="upType" class="field"><option value="paper">research paper</option><option value="article">article</option><option value="experiment">experiment</option><option value="journal">journal</option><option value="dataset">dataset</option></select></div>'+
    '<div><label class="lbl" for="upTags">'+esc(t('upload.tagsLbl'))+'</label><input id="upTags" class="field" type="text" placeholder="energy, solar, diy"></div></div>'+
    '<label class="lbl" for="upAbs">'+esc(t('upload.absLbl'))+' * <span class="dim">('+esc(t('upload.min'))+')</span></label><textarea id="upAbs" class="field" maxlength="900" placeholder="What did you build, find or measure?"></textarea>'+
    '<label class="lbl" for="upFind">'+esc(t('upload.findLbl'))+' <span class="dim">('+esc(t('upload.oneper'))+')</span></label><textarea id="upFind" class="field" style="min-height:64px" placeholder="Result one&#10;Result two"></textarea>'+
    '<label class="lbl" for="upUrl">'+esc(t('upload.urlLbl'))+' <span class="dim">('+esc(t('upload.optional'))+')</span></label><input id="upUrl" class="field" type="url" placeholder="https://…">'+
    '<div id="upErr" class="form-err"></div>'+
    '<div style="display:flex;gap:8px;margin-top:10px"><button class="btn primary" id="upGo" type="button">'+t('upload.publish')+' +30</button><button class="btn ghost" data-close-modal type="button">'+esc(t('upload.cancel'))+'</button></div>');
  $('#upGo').addEventListener('click',()=>{
    const title=$('#upTitle').value.trim(), abs=$('#upAbs').value.trim();
    const err=$('#upErr');
    if(title.length<8){ err.textContent=t('upload.titleErr'); return; }
    if(abs.length<30){ err.textContent=t('upload.absErr'); return; }
    let url=$('#upUrl').value.trim()||KGP;
    if(url&&!/^https?:\/\//i.test(url)) url='https://'+url;
    const tags=$('#upTags').value.split(',').map(x=>x.trim().toLowerCase()).filter(Boolean).slice(0,5);
    const r={id:uid('u'), type:$('#upType').value, title:title, author:(S.user.name||'guest'), org:'Community Lab · Knowlegify',
      date:todayStr(), read:Math.max(2,Math.round(abs.split(/\s+/).length/200)), tags:tags.length?tags:['research'],
      rating:0, ratings:0, likes:0, url:url, mine:true,
      abs:abs, findings:$('#upFind').value.split('\n').map(x=>x.trim()).filter(Boolean).slice(0,5),
      methods:'Community-submitted research. Methods as described by the author in the abstract and linked source.'};
    if(!r.findings.length) r.findings=['See abstract and linked source for full results.'];
    S.uploads.unshift(r); save();
    addPts(30,'publishing research'); grant('uploader');
    notify(t('toast.uploaded')+' <b>'+esc(title)+'</b>');
    syslog('new upload: '+title.slice(0,44));
    closeModal(); state.view='my'; state.mytab='uploads';
    $$('.tab').forEach(x=>x.classList.toggle('is-active',x.dataset.view==='my'));
    render();
  });
}

/* ---------- quiz engine ---------- */
let quiz=null;
function openQuiz(id){
  const q=QUIZZES.find(x=>x.id===id); if(!q) return;
  const best=S.quizBest[id], loc=quizLoc(q);
  openModal('quiz // '+q.title,
    '<h3>'+esc(loc.name)+'</h3><p>'+esc(loc.desc)+'</p>'+
    '<div class="quiz-meta"><span>'+q.qs.length+' '+esc(t('quiz.questions'))+'</span><span>·</span><span>'+esc(t('quiz.pts'))+'</span><span>·</span><span>'+esc(t('quiz.bonus'))+'</span><span>·</span><span>'+esc(t('quiz.best'))+': '+(best!=null?best+'/'+q.qs.length:'—')+'</span></div>'+
    '<div style="display:flex;gap:8px;margin-top:14px"><button class="btn primary" id="qzGo" type="button">'+t('quiz.start')+'</button><button class="btn ghost" data-close-modal type="button">'+esc(t('upload.cancel'))+'</button></div>');
  $('#qzGo').addEventListener('click',()=>{ quiz={q:q,i:0,score:0,locked:false,results:[],kind:'quiz'}; renderQ(); });
}
function startReview(){
  const due=dueList().slice(0,10);
  if(!due.length){ toast(esc(t('review.none')),'warn'); return; }
  const qs=due.map(d=>{
    const q=QUIZZES.find(x=>x.id===d.qid), item=q.qs[d.qi];
    return {q:item.q,o:item.o,a:item.a,x:item.x,mod:q.name,modId:d.qid,qi:d.qi};
  });
  quiz={q:{title:'review_session', qs:qs}, i:0, score:0, locked:false, results:[], kind:'review'};
  renderQ();
}
function renderQ(){
  const {q,i,score}=quiz;
  const item=q.qs[i];
  const titleTail = quiz.kind==='review' ? t('quiz.review.title')+' · '+(item.mod||'')+' · Q'+(i+1)+'/'+q.qs.length : 'quiz // '+q.title+' · Q'+(i+1)+'/'+q.qs.length;
  openModal(titleTail,
    '<div class="q-progress">'+q.qs.map((_,k)=>'<i class="'+(quiz.results[k]===1?'done':quiz.results[k]===0?'bad':'')+'"></i>').join('')+'</div>'+
    '<p class="count-line">score: <b style="color:var(--tx)">'+score+'</b></p>'+
    '<h3 style="margin-top:6px">'+esc(item.q)+'</h3>'+
    '<div id="qOpts">'+item.o.map((o,k)=>'<button class="q-opt" data-qi="'+k+'" type="button"><span class="prompt">'+'ABCD'[k]+'.</span> '+esc(o)+'</button>').join('')+'</div>'+
    '<div id="qFeed"></div>'+
    '<div style="display:flex;gap:8px;margin-top:14px"><button class="btn primary" id="qNext" type="button" disabled>'+(i===q.qs.length-1?'finish_':'next_')+'</button><button class="btn ghost" data-act="quizquit" type="button">quit</button></div>');
  $$('#qOpts .q-opt').forEach(b=>b.addEventListener('click',()=>{
    if(quiz.locked) return; quiz.locked=true;
    const pick=parseInt(b.dataset.qi,10), ok=pick===item.a;
    $$('#qOpts .q-opt').forEach(x=>{
      x.disabled=true;
      const k=parseInt(x.dataset.qi,10);
      if(k===item.a) x.classList.add('correct');
      else if(k===pick) x.classList.add('wrong');
    });
    quiz.results[i]=ok?1:0; if(ok){ quiz.score++; beep(880,0.08); } else beep(220,0.12);
    $('#qFeed').innerHTML='<div class="q-explain"><b style="color:'+(ok?'var(--acc)':'var(--red)')+'">'+(ok?'✓ correct · +10':'✕ not quite')+'</b><br>'+esc(item.x)+'</div>';
    $('#qNext').disabled=false;
  }));
  $('#qNext').addEventListener('click',()=>{
    if(quiz.i<quiz.q.qs.length-1){ quiz.i++; quiz.locked=false; renderQ(); }
    else finishQuiz();
  });
}
function finishQuiz(){
  const q=quiz.q, score=quiz.score, total=q.qs.length, perfect=score===total;
  const isReview=quiz.kind==='review';
  const srsResults=q.qs.map((item,idx)=>({item, idx, ok:quiz.results[idx]===1}));
  if(isReview){
    srsResults.forEach(r=>{ if(r.ok) reviewHit(r.item.modId, r.item.qi); else reviewMiss(r.item.modId, r.item.qi); });
    ensureDaily();
    if(!S.daily.review){ S.daily.review=true; }
    save();
    addPts(score*10,'review: '+score+'/'+total+' recalled');
    if(perfect) addPts(25,'PERFECT review session');
    toast('<b>'+esc(t('review.done'))+'</b> '+score+'/'+total);
    notify('<b>'+esc(t('quiz.review.title'))+'</b>: '+score+'/'+total+'.');
    const remaining=dueList().length;
    openModal(t('quiz.review.title'),
      '<div class="empty" style="border-style:solid"><span class="big" style="color:var(--acc)">'+(perfect?'★':'⟳')+'</span>'+
      '<b style="color:var(--tx);font-size:1.1rem">'+score+' / '+total+'</b><br>'+
      (lang()==='hi'?('शेष लंबित: ')+remaining:'remaining scheduled: '+remaining)+'<br><br>'+
      '<div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap"><button class="btn primary" data-act="review" type="button">'+t('quiz.review.start')+'</button><button class="btn" data-act="gotoreview" type="button">'+esc(t('my.review'))+'</button></div></div>');
    quiz=null; render();
    return;
  }
  S.quizRuns++;
  if(S.quizBest[q.id]==null||score>S.quizBest[q.id]) S.quizBest[q.id]=score;
  if(perfect&&S.perfects.indexOf(q.id)<0) S.perfects.push(q.id);
  /* schedule misses into spaced repetition */
  srsResults.forEach(r=>{ if(!r.ok) reviewAdd(q.id, r.idx); });
  save();
  addPts(score*10,'quiz: '+score+'/'+total+' correct');
  if(perfect) addPts(25,'PERFECT run on '+q.title);
  grant('quiz-rookie'); if(perfect) grant('perfectionist');
  notify('Quiz <b>'+esc(q.name)+'</b> '+(lang()==='hi'?'पूर्ण':'finished')+': '+score+'/'+total+'.');
  openModal('quiz // complete',
    '<div class="empty" style="border-style:solid"><span class="big" style="color:var(--acc)">'+(perfect?'★':score/total>=0.6?'▲':'●')+'</span>'+
    '<b style="color:var(--tx);font-size:1.1rem">'+score+' / '+total+'</b><br>'+
    (perfect?'flawless. the lab salutes you. +25 bonus.':score/total>=0.6?'solid run. review the misses and re-run.':'every expert was once a rookie. re-run to improve.')+'<br>'+
    ((total-score)>0? '<span class="dim">'+esc(t('quiz.review.desc'))+'</span>':'')+'<br><br>'+
    '<div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap"><button class="btn primary" id="qAgain" type="button">'+(lang()==='hi'?'फिर_चलाएँ_':'re-run_')+'</button><button class="btn" data-act="goto" data-view="quizzes" type="button">'+(lang()==='hi'?'सभी_मॉड्यूल_':'all_modules_')+'</button></div></div>');
  $('#qAgain').addEventListener('click',()=>openQuiz(q.id));
  render();
  quiz=null;
}

/* ---------- onboarding ---------- */
function openOnboarding(){
  openModal(t('onboard.title'),
    '<p>'+esc(t('onboard.welcome'))+' <span class="prompt">+50 pts</span></p>'+
    '<label class="lbl" for="obName">'+esc(t('onboard.callsign'))+' *</label><input id="obName" class="field" type="text" maxlength="24" placeholder="e.g. curious_mind">'+
    '<label class="lbl">'+esc(t('onboard.interests'))+' <span class="dim">('+esc(t('onboard.pick'))+')</span></label><div class="chip-pick" id="obInts">'+INTERESTS.map(i=>'<button class="chip" data-int="'+i+'" type="button">'+i+'</button>').join('')+'</div>'+
    '<div id="obErr" class="form-err"></div>'+
    '<div style="margin-top:12px"><button class="btn primary block" id="obGo" type="button">'+t('onboard.enter')+'</button></div>');
  const picked=new Set();
  $$('#obInts .chip').forEach(c=>c.addEventListener('click',()=>{
    const v=c.dataset.int;
    if(picked.has(v)){ picked.delete(v); c.classList.remove('is-active'); } else { picked.add(v); c.classList.add('is-active'); }
  }));
  $('#obGo').addEventListener('click',()=>{
    const nm=$('#obName').value.trim();
    if(nm.length<2){ $('#obErr').textContent=t('onboard.nameErr'); return; }
    if(!picked.size){ $('#obErr').textContent=t('onboard.intErr'); return; }
    S.user.name=nm.toLowerCase().replace(/\s+/g,'_'); S.user.interests=Array.from(picked);
    S.onboarded=true; save();
    grant('booted');
    addPts(50,'joining the lab');
    notify((lang()==='hi'?'स्वागत, ':'Welcome, ')+'<b>'+esc(S.user.name)+'</b>.');
    closeModal(); render(); cprint('whoami → '+S.user.name+' · interests: '+S.user.interests.join(', '),'mut');
  });
}

/* ---------- settings ---------- */
function openSettings(){
  openModal(t('settings.title'),
    '<div class="set-row"><span>'+esc(t('settings.callsign'))+'</span><span style="display:flex;gap:6px"><input id="setName" type="text" value="'+esc(S.user.name)+'" maxlength="24" style="width:150px"><button class="btn sm" id="setNameGo" type="button">'+esc(t('settings.save'))+'</button></span></div>'+
    '<div class="set-row"><span>'+esc(t('settings.lang'))+'</span><span class="seg" id="setLang"><button data-l="en" class="'+(lang()==='en'?'is-active':'')+'" type="button">English</button><button data-l="hi" class="'+(lang()==='hi'?'is-active':'')+'" type="button">हिन्दी</button></span></div>'+
    '<div class="set-row"><span>'+esc(t('settings.theme'))+'</span><span class="seg" id="setTheme"><button data-t="green" class="'+(S.theme==='green'?'is-active':'')+'" type="button">green</button><button data-t="amber" class="'+(S.theme==='amber'?'is-active':'')+'" type="button">amber</button><button data-t="cyan" class="'+(S.theme==='cyan'?'is-active':'')+'" type="button">cyan</button></span></div>'+
    '<div class="set-row"><span>'+esc(t('settings.sound'))+'</span><span class="seg"><button id="setSnd" class="'+(S.sound?'is-active':'')+'" type="button">'+(S.sound?t('settings.on'):t('settings.off'))+'</button></span></div>'+
    '<div class="set-row"><span>'+esc(t('settings.interests'))+'</span></div><div class="chip-pick" id="setInts" style="margin-top:0">'+INTERESTS.map(i=>'<button class="chip'+(S.user.interests.indexOf(i)>=0?' is-active':'')+'" data-int="'+i+'" type="button">'+i+'</button>').join('')+'</div>'+
    '<div class="set-row" style="margin-top:10px"><span>'+esc(t('print.title'))+' / PWA</span><span style="display:flex;gap:6px;flex-wrap:wrap"><button class="btn sm" data-act="print" type="button">print / pdf</button><button class="btn sm" data-act="install" type="button">install app</button></span></div>'+
    '<div class="set-row"><span>'+esc(t('settings.data'))+'</span><span style="display:flex;gap:6px;flex-wrap:wrap"><button class="btn sm" data-act="export" type="button">'+esc(t('settings.export'))+'</button><button class="btn sm" data-act="import" type="button">'+esc(t('settings.import'))+'</button><button class="btn sm danger-ghost" data-act="reset" type="button">'+esc(t('settings.reset'))+'</button></span></div>'+
    '<p class="dim" style="font-size:.72rem;margin-top:12px">'+esc(t('settings.note'))+'</p>');
  $$('#setLang button').forEach(b=>b.addEventListener('click',()=>{ setLang(b.dataset.l); openSettings(); }));
  $$('#setTheme button').forEach(b=>b.addEventListener('click',()=>{ setTheme(b.dataset.t); $$('#setTheme button').forEach(x=>x.classList.toggle('is-active',x===b)); }));
  $('#setSnd').addEventListener('click',e=>{ S.sound=!S.sound; save(); e.target.textContent=S.sound?t('settings.on'):t('settings.off'); e.target.classList.toggle('is-active',S.sound); beep(880,0.08); });
  $$('#setInts .chip').forEach(c=>c.addEventListener('click',()=>{
    const v=c.dataset.int, i=S.user.interests.indexOf(v);
    if(i>=0){ S.user.interests.splice(i,1); c.classList.remove('is-active'); } else { S.user.interests.push(v); c.classList.add('is-active'); }
    save(); renderReco();
  }));
  $('#setNameGo').addEventListener('click',()=>{
    const v=$('#setName').value.trim();
    if(v.length<2){ toast(esc(t('toast.levelShort')),'warn'); return; }
    S.user.name=v.toLowerCase().replace(/\s+/g,'_'); save(); renderStats(); toast(esc(t('toast.callsign'))+' <b>'+esc(S.user.name)+'</b>');
  });
}
function setTheme(th){
  if(['green','amber','cyan'].indexOf(th)<0) th='green';
  S.theme=th; document.documentElement.dataset.theme=th; save();
  syslog('theme → '+th);
}
function setLang(l){
  S.lang = l==='hi'?'hi':'en';
  document.documentElement.lang=S.lang;
  save(); translateStatic(); render();
  if(!$('#modalWrap').hidden){ /* keep settings readable */ }
  syslog('language → '+S.lang);
}

/* ---------- static translation ---------- */
function translateStatic(){
  $$('[data-i18n]').forEach(el=>{
    const key=el.dataset.i18n;
    const val=t(key);
    if(val!=null && val!==key){
      if(el.dataset.i18nHtml!==undefined) el.innerHTML=val; else el.textContent=val;
    }
  });
  $$('[data-i18n-ph]').forEach(el=>{ el.setAttribute('placeholder', t(el.dataset.i18nPh)); });
  $$('[data-i18n-title]').forEach(el=>{ el.setAttribute('title', t(el.dataset.i18nTitle)); });
  const sel=$('#langSel'); if(sel) sel.value=lang();
}

/* ---------- confirm ---------- */
function openConfirm(title,msg,okLabel,fn){
  openModal(title,'<p>'+msg+'</p><div style="display:flex;gap:8px;margin-top:14px"><button class="btn danger-ghost" id="cfOk" type="button">'+esc(okLabel)+'</button><button class="btn ghost" data-close-modal type="button">'+esc(t('upload.cancel'))+'</button></div>');
  $('#cfOk').addEventListener('click',()=>{ closeModal(); fn(); });
}

/* ---------- notifications drawer ---------- */
function renderNotifs(){
  const list=S.notifs;
  const el=$('#notifList'); if(!el) return;
  el.innerHTML=list.length?list.map(n=>'<div class="notif'+(n.read?'':' unread')+'">'+n.t+'<div class="nt">'+timeAgo(n.ts)+'</div></div>').join('')
    :'<div class="empty"><span class="big">∅</span>'+esc(t('notif.empty'))+'</div>';
}
function openDrawer(){ $('#drawerWrap').hidden=false; renderNotifs(); }
function closeDrawer(){ $('#drawerWrap').hidden=true; }

/* ---------- console ---------- */
const CMDS={
  help:{u:'help', d:'list every command', ex:['help']},
  man:{u:'man <command>', d:'detailed manual for one command with examples', ex:['man cite','man open']},
  goto:{u:'goto <feed|explore|my|quizzes|ranks>', d:'switch section (aliases: go, cd)', ex:['goto explore','cd ranks']},
  ls:{u:'ls', d:'list numbered cards in the current view — the numbers work with open/read/like/save', ex:['ls','read 2']},
  cat:{u:'cat <all|paper|article|experiment|journal|dataset|official|mine|saved>', d:'open a directory', ex:['cat paper']},
  search:{u:'search <query>', d:'full-text search across title, author, tags, abstract (aliases: find, grep)', ex:['search batteries','grep quantum']},
  open:{u:'open <n>', d:'open the external source for card #n (+10 pts)', ex:['open 1']},
  read:{u:'read <n>', d:'open the reader for card #n — notes, highlights, citations (+progress)', ex:['read 2']},
  like:{u:'like <n>', d:'toggle a like on card #n (+5 pts, once)', ex:['like 3']},
  save:{u:'save <n>', d:'toggle a bookmark on card #n (aliases: s, bookmark)', ex:['save 1']},
  cite:{u:'cite <apa|bibtex|mla|ieee> [n]', d:'copy a citation in the chosen style; n defaults to the reader', ex:['cite bibtex','cite ieee 2']},
  quiz:{u:'quiz <1-3>', d:'start a quiz module', ex:['quiz 1']},
  review:{u:'review', d:'start spaced-repetition review of missed quiz questions', ex:['review']},
  upload:{u:'upload', d:'publish your own research (+30 pts)', ex:['upload']},
  note:{u:'note <n> <text>', d:'append a note to resource #n without opening the reader', ex:['note 2 try the sulfide cost model']},
  stats:{u:'stats', d:'your points, level, streak, notes and review queue (alias: status)', ex:['stats']},
  whoami:{u:'whoami', d:'identity + interests', ex:['whoami']},
  points:{u:'points', d:'points balance today / this week', ex:['points']},
  focus:{u:'focus <minutes>', d:'start a focus session (15/25/50)', ex:['focus 25']},
  theme:{u:'theme <green|amber|cyan>', d:'switch the theme', ex:['theme amber']},
  lang:{u:'lang <en|hi>', d:'switch interface language', ex:['lang hi']},
  collections:{u:'collections', d:'open your collections / reading lists', ex:['collections']},
  print:{u:'print', d:'print the current screen or open reader', ex:['print']},
  date:{u:'date', d:'show the current date and time', ex:['date']},
  clear:{u:'clear', d:'clear the console log', ex:['clear']},
  exit:{u:'exit', d:'close the console (alias: quit)', ex:['exit']},
  sudo:{u:'sudo', d:'…', ex:['sudo make me a researcher']}
};
const CMD_ALIAS={go:'goto',cd:'goto',find:'search',grep:'search',s:'save',bookmark:'save',list:'ls',status:'stats',quit:'exit',o:'open',r:'read',l:'like'};
const CMD_NAMES=['help','man','goto','ls','cat','search','open','read','like','save','cite','quiz','review','upload','note','stats','whoami','points','focus','theme','lang','collections','print','date','clear','exit','sudo'];
let cmdHist=[], cmdPos=-1, lastCiteId=null;

function consoleOpen(){ const p=$('#consolePanel'); if(p.hidden){ p.hidden=false; } const i=$('#cmdInput'); if(i) i.focus(); }
function consoleToggle(){ const p=$('#consolePanel'); p.hidden=!p.hidden; if(!p.hidden){ const i=$('#cmdInput'); if(i) i.focus(); } }
function cprint(html,cls){
  const log=$('#consoleLog'); if(!log) return;
  const d=document.createElement('div'); if(cls) d.className=cls; d.innerHTML=html;
  log.appendChild(d); log.scrollTop=log.scrollHeight;
  while(log.children.length>120) log.firstChild.remove();
}
function completeCmd(val){
  const mCmd=val.match(/^\s*([A-Za-z]*)$/);
  if(mCmd){
    const list=CMD_NAMES.filter(c=>c.startsWith(mCmd[1]));
    if(!list.length) return null;
    if(list.length===1) return list[0]+' ';
    cprint('completions: '+list.join(' · '),'mut');
    return list[0]+' ';
  }
  const m=val.match(/^\s*(\S+)\s+(\S*)$/);
  if(!m) return null;
  const cmd=CMD_ALIAS[m[1]]||m[1], arg=m[2];
  if(cmd==='cite'){
    const styles=CITE_STYLES.filter(s=>s.startsWith(arg.toLowerCase()));
    if(styles.length){ cprint('citation styles: '+styles.join(' · '),'mut'); return m[1]+' '+styles[0]; }
    return null;
  }
  if(cmd==='theme'){ const th=['green','amber','cyan'].filter(x=>x.startsWith(arg)); return th.length?m[1]+' '+th[0]:null; }
  if(cmd==='lang'){ const ls=['en','hi'].filter(x=>x.startsWith(arg)); return ls.length?m[1]+' '+ls[0]:null; }
  if(cmd==='quiz'){ const n=['1','2','3'].filter(x=>x.startsWith(arg)); return n.length?m[1]+' '+n[0]:null; }
  if(cmd==='man'){ const c=['help','man','goto','ls','cat','search','open','read','like','save','cite','quiz','review','upload','note','stats','whoami','points','focus','theme','lang','collections','print','date','clear','exit','sudo'].filter(x=>x.startsWith(arg)); return c.length?m[1]+' '+c[0]:null; }
  if(['open','read','like','save','note'].indexOf(cmd)>=0){
    const nums=visibleIds.map((_,i)=>String(i+1)).filter(n=>n.startsWith(arg));
    if(nums.length){ return m[1]+' '+nums[0]; }
  }
  return null;
}
function navHist(dir){
  const inp=$('#cmdInput'); if(!inp) return;
  if(!cmdHist.length) return;
  if(dir<0){ cmdPos=Math.min(cmdPos+1, cmdHist.length-1); }
  else { cmdPos=Math.max(cmdPos-1, -1); }
  inp.value = cmdPos>=0 ? cmdHist[cmdHist.length-1-cmdPos] : '';
  setTimeout(()=>inp.setSelectionRange(inp.value.length,inp.value.length),0);
}
function runCmd(raw){
  const line=(raw||'').trim(); if(!line) return;
  if($('#consolePanel').hidden) $('#consolePanel').hidden=false;
  cprint('<span class="in">visitor@knowlegify:~$</span> '+esc(line));
  if(cmdHist[cmdHist.length-1]!==line){ cmdHist.push(line); if(cmdHist.length>60) cmdHist.shift(); }
  cmdPos=-1;
  const parts=line.split(/\s+/), rawCmd=parts[0].toLowerCase(), cmd=CMD_ALIAS[rawCmd]||rawCmd, arg=parts.slice(1).join(' ');
  const num=parseInt(parts[1],10);
  const pick=n=>visibleIds[n-1];
  const VIEWS=['feed','explore','my','quizzes','ranks'];
  switch(cmd){
    case 'help': cprint(t('cmd.help')); break;
    case 'man':
      if(!arg){ cprint('man pages: '+CMD_NAMES.join(' · ')+'<br><span class="mut">usage: man &lt;command&gt;</span>'); break; }
      {
        const key=CMD_ALIAS[arg]||arg, M=CMDS[key];
        if(!M){ cprint('no manual entry for “'+esc(arg)+'”','err'); break; }
        cprint('<b>'+esc(M.u)+'</b><br>'+esc(M.d)+'<br><span class="mut">examples:</span> '+M.ex.map(e=>'<span class="in">'+esc(e)+'</span>').join(' · '));
      }
      break;
    case 'goto':
      if(VIEWS.indexOf(arg)<0){ cprint('unknown view. try: '+VIEWS.join(' | '),'err'); }
      else { closeModal(); switchView(arg); cprint('→ '+arg+' <span class="mut">OK</span>'); }
      break;
    case 'ls':
      if(!visibleIds.length) cprint(t('empty.ls'),'mut');
      else visibleIds.slice(0,20).forEach((id,i)=>{ const r=getRes(id); if(r) cprint('#'+pad2(i+1)+' · ['+r.type+'] '+esc(r.title.slice(0,60))); });
      break;
    case 'cat':
      if(CATS.some(c=>c.id===arg)){ setCat(arg,true); cprint('→ '+catName(arg)+' <span class="mut">OK</span>'); }
      else cprint('unknown category. try: '+CATS.map(c=>c.id).join(' | '),'err');
      break;
    case 'search':
      if(!arg){ cprint('usage: search &lt;query&gt;','err'); } else { closeModal(); commitSearch(arg); cprint(exploreList().length+' result(s) for “'+esc(arg)+'”'); }
      break;
    case 'open':
      if(!num||!pick(num)){ cprint('usage: open &lt;n&gt; — numbers come from `ls`','err'); }
      else { const r=getRes(pick(num)); cprint('opening source: '+esc(r.title.slice(0,50))+'…'); doOpen(pick(num)); }
      break;
    case 'read':
      if(!num||!pick(num)){ cprint('usage: read &lt;n&gt;','err'); } else openReader(pick(num));
      break;
    case 'like':
      if(!num||!pick(num)){ cprint('usage: like &lt;n&gt;','err'); } else { const r=getRes(pick(num)); doLike(pick(num)); cprint('♥ '+esc(r.title.slice(0,50))); }
      break;
    case 'save':
      if(!num||!pick(num)){ cprint('usage: save &lt;n&gt;','err'); } else doSave(pick(num));
      break;
    case 'cite': {
      const words=arg.split(/\s+/).filter(Boolean);
      const style=(words[0]||'apa').toLowerCase();
      const lastN=parseInt(words[1]||'',10);
      const picked=(lastN&&pick(lastN))?pick(lastN):(visibleIds.indexOf(lastCiteId)>=0?lastCiteId:null);
      const id=picked||readerId||(num&&pick(num));
      if(CITE_STYLES.indexOf(style)<0){ cprint('usage: cite &lt;apa|bibtex|mla|ieee&gt; [n]','err'); break; }
      const r=id?getRes(id):null;
      if(!r){ cprint('cite: pass a number from `ls`, or open/read a resource first','err'); break; }
      lastCiteId=id;
      const txt=citeString(r,style);
      cprint('<span class="mut">'+style+' · '+esc(r.title.slice(0,46))+'</span><br><span class="cite-out">'+esc(txt).replace(/\n/g,'<br>')+'</span>');
      if(navigator.clipboard&&navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(()=>cprint('copied to clipboard <span class="mut">OK</span>'),()=>{});
      break; }
    case 'quiz':
      if(num>=1&&num<=QUIZZES.length) openQuiz(QUIZZES[num-1].id);
      else cprint('usage: quiz &lt;1-3&gt; · available: '+QUIZZES.map((q,i)=>(i+1)+'='+q.title).join(', '),'mut');
      break;
    case 'review': closeModal(); startReview(); break;
    case 'upload': openUpload(); break;
    case 'note': {
      const id=num&&pick(num)?pick(num):readerId;
      const txt=parts.slice(2).join(' ');
      if(!id||!getRes(id)||!txt){ cprint('usage: note &lt;n&gt; &lt;text&gt;','err'); break; }
      const r=getRes(id), prev=(S.notes[id]&&S.notes[id].text)||'';
      S.notes[id]={text:(prev?prev+'\n':'')+txt, ts:Date.now()}; save();
      cprint('✎ note saved on #'+num+' '+esc(r.title.slice(0,40))); toast(esc(t('note.saved')));
      render();
      break; }
    case 'collections': closeModal(); state.view='my'; state.mytab='collections'; $$('.tab').forEach(x=>x.classList.toggle('is-active',x.dataset.view==='my')); render(); cprint('→ collections <span class="mut">OK</span>'); break;
    case 'focus': {
      const mins=Math.max(5,Math.min(120,num||25));
      focus.left=mins*60; if(focus.timer){ clearInterval(focus.timer); }
      focus.timer=setInterval(focusTick,1000);
      const fl=$('#focusLen'); if(fl){ fl.value=String(mins*60); if(!fl.querySelector('option[value="'+(mins*60)+'"]')){ const o=document.createElement('option'); o.value=String(mins*60); o.textContent=mins+' min'; fl.appendChild(o); fl.value=String(mins*60); } }
      focusPaint(); toast('<b>focus '+mins+' min</b> — '+esc(t('focus.started')));
      cprint('focus session: '+mins+' min <span class="mut">OK</span>');
      break; }
    case 'theme':
      if(['green','amber','cyan'].indexOf(arg)<0) cprint(t('cmd.themeUsage'),'err');
      else { setTheme(arg); cprint('theme → '+arg+' <span class="mut">OK</span>'); }
      break;
    case 'lang':
      if(['en','hi'].indexOf(arg)<0) cprint('usage: lang &lt;en|hi&gt;','err');
      else { setLang(arg); cprint('language → '+arg+' <span class="mut">OK</span>'); }
      break;
    case 'print': doPrint(); break;
    case 'stats': {
      const li=levelIdx();
      cprint('user=<b>'+esc(S.user.name)+'</b> points=<b>'+S.points+'</b> level='+(li+1)+'/'+LEVELS.length+' ('+LEVELS[li]+') streak='+S.streak.count+'d completed='+S.completed.length+' quizzes='+S.quizRuns+' ach='+S.ach.length+'/'+ACHS.length);
      cprint('<span class="mut">notes='+Object.keys(S.notes).length+' · collections='+S.collections.length+' · review due='+dueList().length+' · bookmarks='+S.bookmarks.length+'</span>');
      break; }
    case 'whoami': cprint('visitor → <b>'+esc(S.user.name)+'</b> · interests: '+esc(S.user.interests.join(', ')||'none')+' · lang='+lang()); break;
    case 'points': cprint('balance: <b>'+S.points+' pts</b> · today +'+S.daily.earned+' · this week +'+S.weekly.pts); break;
    case 'date': cprint(new Date().toLocaleString(lang()==='hi'?'hi-IN':'en-IN'),'mut'); break;
    case 'sudo': cprint(lang()==='hi'?'अच्छी कोशिश। यह टर्मिनल फिर भी आप पर भरोसा करता है।':'nice try. this terminal believes in you anyway.','mut'); break;
    case 'clear': $('#consoleLog').innerHTML=''; break;
    case 'exit': $('#consolePanel').hidden=true; break;
    default: cprint('command not found: '+esc(rawCmd)+' — '+esc(t('cmd.typeman')),'err');
  }
}

/* ---------- focus timer ---------- */
let focus={left:1500,timer:null};
function fmtT(s){ return pad2(Math.floor(s/60))+':'+pad2(s%60); }
function focusPaint(){
  const ft=$('#focusTime'); if(!ft) return;
  ft.textContent=fmtT(focus.left);
  ft.classList.toggle('running',!!focus.timer);
  const fs=$('#focusStart'); if(fs) fs.textContent=focus.timer?t('focus.pause'):t('focus.start');
}
function focusTick(){
  focus.left--;
  if(focus.left<=0){
    clearInterval(focus.timer); focus.timer=null;
    const fl=$('#focusLen'); focus.left=parseInt((fl&&fl.value)||'1500',10); focusPaint();
    S.focusDone++; save();
    addPts(50,'completing a focus session');
    notify('<b>'+esc(t('focus.doneMsg'))+'</b>');
    grant('focused'); beep(660,0.15); setTimeout(()=>beep(990,0.2),180);
    toast('<b>'+esc(t('focus.done'))+'</b> — session logged. +50 pts');
    return;
  }
  focusPaint();
}

/* ---------- export / import / reset / print ---------- */
function doExport(){
  downloadFile('knowlegify-backup-'+todayStr()+'.json', JSON.stringify(S,null,2), 'application/json');
  toast(esc(t('toast.exported')));
}
function doImport(file){
  const rd=new FileReader();
  rd.onload=()=>{
    try{
      const s=JSON.parse(rd.result);
      if(!s||typeof s.points!=='number') throw 0;
      const oldV=s.v; S=Object.assign(defaults(),s); S.v=3; save();
      document.documentElement.dataset.theme=S.theme||'green';
      if(S.lang) document.documentElement.lang=S.lang;
      closeModal(); translateStatic(); render();
      toast(esc(t('toast.restored'))+' <b>'+esc(S.user.name)+'</b>.');
      syslog('imported backup (v'+(oldV||'?')+')');
    }catch(e){ toast(esc(t('toast.badbackup')),'warn'); }
  };
  rd.readAsText(file);
}
function doPrint(){
  if(readerId && !$('#modalWrap').hidden){
    const ta=$('#rdNote');
    if(ta){
      S.notes[readerId]={text:ta.value,ts:Date.now()}; save();
      const sec=ta.closest('.notes-sec');
      if(sec) sec.classList.toggle('priempty', !ta.value.trim());
    }
    document.documentElement.classList.add('print-reader');
    setTimeout(()=>{
      window.print();
      document.documentElement.classList.remove('print-reader');
      const sec=$('.notes-sec.priempty'); if(sec) sec.classList.remove('priempty');
    },60);
  } else {
    document.documentElement.classList.add('print-page');
    setTimeout(()=>{ window.print(); document.documentElement.classList.remove('print-page'); },60);
  }
}

/* ---------- PWA ---------- */
let deferredPrompt=null;
window.addEventListener('beforeinstallprompt',e=>{ e.preventDefault(); deferredPrompt=e; });
function doInstall(){
  if(deferredPrompt){ deferredPrompt.prompt(); deferredPrompt.userChoice.then(()=>{ deferredPrompt=null; }); return; }
  if(/iphone|ipad|ipod/i.test(navigator.userAgent)){ toast(esc(t('install.ios'))); return; }
  toast(esc(t('install.ios')));
}
if('serviceWorker' in navigator && (location.protocol==='https:'||location.hostname==='localhost'||location.hostname==='127.0.0.1')){
  window.addEventListener('load',()=>{ navigator.serviceWorker.register('sw.js').catch(()=>{}); });
}

/* ---------- global delegation ---------- */
document.addEventListener('click',e=>{
  const closer=e.target.closest('[data-close-modal]');
  if(closer){ closeModal(); return; }
  if(e.target.closest('[data-close-drawer]')){ closeDrawer(); return; }
  const tEl=e.target.closest('[data-act]');
  if(!tEl) return;
  const act=tEl.dataset.act, id=tEl.dataset.id;
  if(tEl.tagName==='A') e.preventDefault();
  switch(act){
    case 'goto': closeModal(); switchView(tEl.dataset.view); break;
    case 'setcat': setCat(tEl.dataset.cat); break;
    case 'read': openReader(id); break;
    case 'open': doOpen(id); break;
    case 'like': doLike(id); break;
    case 'save': doSave(id); break;
    case 'comments': openComments(id); break;
    case 'tag': closeModal(); state.tag=tEl.dataset.tag; state.q=''; state.view='explore'; $$('.tab').forEach(x=>x.classList.toggle('is-active',x.dataset.view==='explore')); render(); break;
    case 'cleartag': state.tag=''; state.q=''; setCat('all',true); break;
    case 'quiz': openQuiz(id); break;
    case 'quizquit': quiz=null; closeModal(); break;
    case 'review': closeModal(); startReview(); break;
    case 'gotoreview': closeModal(); state.view='my'; state.mytab='review'; $$('.tab').forEach(x=>x.classList.toggle('is-active',x.dataset.view==='my')); render(); break;
    case 'upload': openUpload(); break;
    case 'collections': openCollections(id); break;
    case 'newcoll': {
      const v=($('#collName')&&$('#collName').value||'').trim();
      if(!v){ toast(esc(t('collect.shareEmpty')),'warn'); break; }
      createCollection(v,null); render();
      break; }
    case 'newcoll2': {
      const v=($('#collName2')&&$('#collName2').value||'').trim();
      if(!v){ toast(esc(t('collect.shareEmpty')),'warn'); break; }
      const rid=tEl.dataset.id; createCollection(v,rid); openCollections(rid);
      break; }
    case 'collremove': {
      const c=collById(tEl.dataset.cid);
      if(c){ const i=c.items.indexOf(id); if(i>=0) c.items.splice(i,1); save(); render(); toast(esc(t('collect.removed'))); }
      break; }
    case 'collmd': collectionExport(tEl.dataset.cid,'md'); break;
    case 'collbib': collectionExport(tEl.dataset.cid,'bib'); break;
    case 'colljson': collectionExport(tEl.dataset.cid,'json'); break;
    case 'collshare': shareCollection(tEl.dataset.cid); break;
    case 'colldel': {
      const c=collById(tEl.dataset.cid);
      if(c) openConfirm('reset // collection','Delete collection <b>'+esc(c.name)+'</b>?','delete',()=>{ S.collections=S.collections.filter(x=>x.id!==c.id); save(); render(); toast(esc(t('collect.deleted'))); });
      break; }
    case 'savenote': {
      const ta=$('#rdNote');
      if(ta&&readerId){ S.notes[readerId]={text:ta.value,ts:Date.now()}; save(); toast(esc(t('note.saved'))); render(); syslog('note saved on '+readerId); }
      break; }
    case 'kgp': try{ window.open(KGP,'_blank','noopener'); }catch(err){} toast(t('toast.kgp')); addPts(5,'visiting IIT KGP library',true); break;
    case 'mytab': state.mytab=tEl.dataset.tab; render(); break;
    case 'ranktab': state.ranktab=tEl.dataset.tab; render(); break;
    case 'vgrid': state.listView=false; render(); break;
    case 'vlist': state.listView=true; render(); break;
    case 'copycite': {
      const txt=($('#citeTxt')||{}).textContent||'';
      const done=()=>toast(esc(t('reader.copied')));
      if(navigator.clipboard&&navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(done,()=>toast(esc(t('toast.copyfail')),'warn'));
      else toast(esc(t('toast.noclipboard')),'warn');
      break; }
    case 'readprint': doPrint(); break;
    case 'print': doPrint(); break;
    case 'install': doInstall(); break;
    case 'follow': {
      const a=tEl.dataset.author, i=S.follows.indexOf(a);
      if(i>=0){ S.follows.splice(i,1); toast(esc(t('toast.unfollowed'))+' '+esc(a)+'.'); }
      else { S.follows.push(a); toast(esc(t('toast.following'))+' <b>'+esc(a)+'</b> '+esc(t('toast.followPing'))); if(S.follows.length>=2) grant('networker'); }
      save();
      if(readerId) openReader(readerId,true);
      break; }
    case 'export': doExport(); break;
    case 'import': $('#importFile').click(); break;
    case 'reset': openConfirm('reset // confirm',(lang()==='hi'?'सभी अंक, स्ट्रीक, अपलोड और सेटिंग्स मिटाएँ? इसे वापस नहीं लाया जा सकता — <b>पहले निर्यात करें</b>।':'Wipe all points, streaks, uploads and settings on this machine? This cannot be undone — <b>export first</b> if you care.'),'wipe_everything',()=>{ localStorage.removeItem(KEY); localStorage.removeItem(OLD_KEY); location.reload(); }); break;
  }
});

/* highlight clicks are captured before generic delegation */
document.addEventListener('click',e=>{
  const mark=e.target.closest('mark[data-hl]');
  if(!mark||!readerId) return;
  const i=parseInt(mark.dataset.hl,10);
  const list=S.hl[readerId]||[];
  if(list[i]){ const removed=list.splice(i,1)[0]; save(); toast(esc(t('hl.removed'))); openReader(readerId,true); syslog('highlight removed: '+(removed.t||'').slice(0,30)); }
},true); /* capture phase so it wins over modal delegation */

document.addEventListener('keydown',e=>{
  const typing=/^(INPUT|TEXTAREA|SELECT)$/.test((document.activeElement&&document.activeElement.tagName)||'');
  if(e.key==='Escape'){
    if(!$('#modalWrap').hidden){ if(quiz){ quiz=null; } closeModal(); }
    else if(!$('#drawerWrap').hidden) closeDrawer();
    else if(!$('#avatarMenu').hidden) $('#avatarMenu').hidden=true;
    else if(!$('#consolePanel').hidden) $('#consolePanel').hidden=true;
    return;
  }
  if(typing) return;
  if(e.key==='/'){ e.preventDefault(); if(state.view!=='explore'){ state.view='explore'; $$('.tab').forEach(x=>x.classList.toggle('is-active',x.dataset.view==='explore')); render(); } const s=$('#searchInput'); if(s) s.focus(); }
  else if(e.key==='`'){ e.preventDefault(); consoleToggle(); }
  else if(e.key>='1'&&e.key<='5'&&!e.metaKey&&!e.ctrlKey){ switchView(['feed','explore','my','quizzes','ranks'][+e.key-1]); }
  else if((e.key==='b'||e.key==='B')&&readerId){ doSave(readerId); }
});

/* ---------- wiring: chrome ---------- */
function wireChrome(){
  $$('.tab').forEach(t=>t.addEventListener('click',()=>switchView(t.dataset.view)));
  const sb=$('#searchBtn'); if(sb) sb.addEventListener('click',()=>{ state.view='explore'; $$('.tab').forEach(x=>x.classList.toggle('is-active',x.dataset.view==='explore')); render(); const s=$('#searchInput'); if(s) s.focus(); });
  const kb=$('#kgpBtn'); if(kb) kb.addEventListener('click',()=>{ try{ window.open(KGP,'_blank','noopener'); }catch(e){} toast(t('toast.kgp')); });
  const ub=$('#uploadBtn'); if(ub) ub.addEventListener('click',openUpload);
  const bb=$('#bellBtn'); if(bb) bb.addEventListener('click',e=>{ e.stopPropagation(); const w=$('#drawerWrap'); w.hidden?openDrawer():closeDrawer(); });
  const mr=$('#markRead'); if(mr) mr.addEventListener('click',()=>{ S.notifs.forEach(n=>n.read=true); save(); renderBell(); renderNotifs(); });
  const ab=$('#avatarBtn'); if(ab) ab.addEventListener('click',e=>{ e.stopPropagation(); $('#avatarMenu').hidden=!$('#avatarMenu').hidden; });
  document.addEventListener('click',e=>{ if(!e.target.closest('.avatar-wrap')) $('#avatarMenu').hidden=true; });
  $$('#avatarMenu button').forEach(b=>b.addEventListener('click',()=>{
    $('#avatarMenu').hidden=true;
    const a=b.dataset.act;
    if(a==='profile') switchView('ranks');
    else if(a==='settings') openSettings();
    else if(a==='export') doExport();
    else if(a==='reset') openConfirm('reset // confirm',(lang()==='hi'?'सभी अंक, स्ट्रीक, अपलोड और सेटिंग्स मिटाएँ? <b>पहले निर्यात करें</b>।':'Wipe all points, streaks, uploads and settings on this machine? <b>Export first</b> if you care.'),'wipe_everything',()=>{ localStorage.removeItem(KEY); localStorage.removeItem(OLD_KEY); location.reload(); });
    else if(a==='print') doPrint();
    else if(a==='install') doInstall();
  }));
  const ct=$('#consoleToggle'); if(ct) ct.addEventListener('click',consoleToggle);
  const cc=$('#consoleClose'); if(cc) cc.addEventListener('click',()=>{ $('#consolePanel').hidden=true; });
  const ci=$('#cmdInput');
  if(ci){
    ci.addEventListener('keydown',e=>{
      if(e.key==='Enter'){ runCmd(e.target.value); e.target.value=''; }
      else if(e.key==='ArrowUp'){ e.preventDefault(); navHist(-1); }
      else if(e.key==='ArrowDown'){ e.preventDefault(); navHist(1); }
      else if(e.key==='Tab'){ e.preventDefault(); const comp=completeCmd(e.target.value); if(comp!=null){ e.target.value=comp; setTimeout(()=>{ try{ e.target.setSelectionRange(comp.length,comp.length); }catch(_){ } },0); } }
    });
  }
  const fl=$('#focusLen');
  if(fl) fl.addEventListener('change',e=>{ if(!focus.timer){ focus.left=parseInt(e.target.value,10); focusPaint(); } });
  const fs=$('#focusStart');
  if(fs) fs.addEventListener('click',()=>{
    if(focus.timer){ clearInterval(focus.timer); focus.timer=null; }
    else { focus.timer=setInterval(focusTick,1000); toast(esc(t('focus.started'))); }
    focusPaint();
  });
  const fr=$('#focusReset');
  if(fr) fr.addEventListener('click',()=>{ if(focus.timer){ clearInterval(focus.timer); focus.timer=null; } focus.left=parseInt($('#focusLen').value,10); focusPaint(); });
  const imp=$('#importFile'); if(imp) imp.addEventListener('change',e=>{ if(e.target.files[0]) doImport(e.target.files[0]); e.target.value=''; });
  const tree=$('#tree'); if(tree) tree.addEventListener('keydown',e=>{ if(e.key==='Enter'){ const li=e.target.closest('li[data-cat]'); if(li) setCat(li.dataset.cat); } });
  const langSel=$('#langSel');
  if(langSel){ langSel.value=lang(); langSel.addEventListener('change',()=>setLang(langSel.value)); }
}

/* ---------- header height → sticky offsets ---------- */
function syncHeaderH(){
  const h=document.querySelector('.site-header');
  if(h) document.documentElement.style.setProperty('--hh', h.getBoundingClientRect().height+'px');
}
window.addEventListener('resize',syncHeaderH);

/* ---------- boot ---------- */
function boot(){
  if(!S.lang) S.lang = (navigator.language||'en').toLowerCase().indexOf('hi')===0 ? 'hi' : 'en';
  document.documentElement.lang=S.lang;
  document.documentElement.dataset.theme=S.theme||'green';
  wireChrome();
  translateStatic();
  syncHeaderH();
  const fl=$('#focusLen'); focus.left=parseInt((fl&&fl.value)||'1500',10); focusPaint();
  checkin(); render(); cprint('knowlegify shell ready. type <b>help</b> to begin.','mut');
  syslog('session started · user='+(S.user.name||'guest'));
  importSharedCollection();
  const lines=[
    ['> mounting ~/library …','ok'],['> linking IIT_KGP.lib …','ok'],
    ['> verifying '+allRes().length+' research modules …','ok'],['> restoring session for '+(S.user.name||'guest')+' …','ok'],
    ['> points balance: '+S.points+' · streak: '+S.streak.count+'d','ok'],['> <b>ready.</b> welcome back to the lab.','ok']
  ];
  const log=$('#bootLog'), bootEl=$('#boot');
  let i=0, done=false;
  const finish=()=>{ if(done) return; done=true; bootEl.classList.add('done'); if(!S.onboarded) setTimeout(openOnboarding,350); };
  const skip=$('#bootSkip'); if(skip) skip.addEventListener('click',finish);
  const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(reduced){ if(log) log.innerHTML=lines.map(l=>'<div class="'+l[1]+'">'+l[0]+'</div>').join(''); setTimeout(finish,400); return; }
  const step=()=>{
    if(done) return;
    if(i<lines.length){ const d=document.createElement('div'); d.className=lines[i][1]; d.innerHTML=lines[i][0]; if(log) log.appendChild(d); i++; setTimeout(step,180); }
    else setTimeout(finish,350);
  };
  step();
  setInterval(()=>{ if(!document.hidden) addPts(2,'background sync',true); },10000);
}

if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',boot);
else boot();

})();
