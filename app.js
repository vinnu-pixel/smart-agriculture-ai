function App(){
const [lang,sl]=useState(S('lang',0)),[page,setPage]=useState('home'),[menu,sm]=useState(false),[nb,snb]=useState(false),[q,sq]=useState(''),[on,setOn]=useState(false),[msg,sm2]=useState('');
const t=k=>TR[k][lang];
const moist=on?58:41;
const toast=m=>{sm2(m);setTimeout(()=>sm2(''),2400)};
const go=k=>{setPage(k);sm(false);snb(false);sq('');window.scrollTo(0,0)};
const toggle=()=>{const n=lang?0:1;sl(n);W('lang',n)};
const hits=q?NAV.filter(k=>TR[k].join(' ').toLowerCase().includes(q.toLowerCase())):[];
const cropHit=q&&CROPS.some(c=>(c.n+c.te).toLowerCase().includes(q.toLowerCase()));
const body={dash:H(Dash,{t,go,moist}),disease:H(Disease,{t}),rec:H(Rec,{t}),weather:H(Weather,{t}),soil:H(Soil,{t,moist}),irr:H(Irr,{t,moist,on,setOn,toast}),tips:H(Tips,{t}),market:H(Market,{t,q:''}),profile:H(Profile,{t,toast}),help:H(Help,{})}[page];
const nav=H('nav',{className:'p-3 space-y-1'},H('button',{onClick:()=>setPage('home'),className:'w-full text-left rounded-xl px-3 py-2.5 hover:bg-[#e6ecd6]'},'🌐 Home'),...NAV.map(k=>H('button',{key:k,onClick:()=>go(k),className:'w-full text-left rounded-xl px-3 py-2.5 flex gap-3 '+(page==k?'bg-[#2f6b3a] text-white':'hover:bg-[#e6ecd6]')},H('span',{},ICON[k]),t(k))));
if(page==='home')return H(Landing,{lang,toggle,go});
return H('div',{className:'min-h-screen md:flex'},
H('aside',{className:'hidden md:block w-60 shrink-0 bg-white border-r border-[#e2dcc6] sticky top-0 h-screen overflow-y-auto'},H('div',{className:'p-4 text-xl font-bold text-[#1f5130]'},'🌾 AgriSmart'),nav),
menu&&H('div',{className:'md:hidden fixed inset-0 z-40 bg-black/40',onClick:()=>sm(false)},H('div',{className:'w-64 h-full bg-white pop',onClick:x=>x.stopPropagation(),style:{paddingTop:'env(safe-area-inset-top,0px)'}},H('div',{className:'p-4 text-xl font-bold text-[#1f5130]'},'🌾 AgriSmart'),nav)),
H('div',{className:'flex-1 min-w-0'},
H('header',{className:'sticky top-0 z-30 bg-[#f3f1e6]/95 backdrop-blur px-4 py-3 flex items-center gap-2 border-b border-[#e2dcc6]'},H('button',{className:'md:hidden text-2xl','aria-label':'Menu',onClick:()=>sm(true)},'☰'),
H('div',{className:'relative flex-1 min-w-0'},H('input',{value:q,onChange:x=>sq(x.target.value),placeholder:t('search'),className:'w-full rounded-full border border-[#d6cfb5] bg-white px-4 py-2 text-sm'}),q&&H('div',{className:'absolute left-0 right-0 mt-1 bg-white rounded-xl border border-[#e2dcc6] shadow-lg p-2 pop text-sm'},...hits.map(k=>H('button',{key:k,onClick:()=>go(k),className:'block w-full text-left px-2 py-2 rounded hover:bg-[#eef3e3]'},ICON[k]+' '+t(k))),cropHit&&H('button',{onClick:()=>{const v=q;setPage('market');sq('');sm(false)},className:'block w-full text-left px-2 py-2 rounded hover:bg-[#eef3e3]'},'₹ '+t('market')),!hits.length&&!cropHit&&H('p',{className:'px-2 py-2'},'Nothing found. Try "soil", "rice" or "weather".'))),
H('button',{onClick:toggle,className:'rounded-full border border-[#2f6b3a] text-[#2f6b3a] px-3 py-1.5 text-sm font-medium shrink-0'},lang?'EN':'తెలుగు'),
H('div',{className:'relative'},H('button',{onClick:()=>snb(!nb),className:'text-xl relative','aria-label':t('notif')},'🔔',H('span',{className:'absolute -top-1 -right-1 bg-red-600 text-white text-[10px] rounded-full w-4 h-4 flex items-center justify-center'},'3')),
nb&&H('div',{className:'absolute right-0 mt-2 w-72 bg-white rounded-xl border border-[#e2dcc6] shadow-lg p-3 pop text-sm space-y-2'},H('b',{},t('notif')),...ALERTS.map(a=>H('p',{key:a[1]},a[0]+' '+a[1]))))),
H('main',{className:'p-4 max-w-4xl mx-auto'},H('h1',{className:'text-2xl font-bold mb-4 text-[#1f5130]'},ICON[page]+' '+t(page)),body)),
msg&&H('div',{role:'status',className:'fixed left-1/2 -translate-x-1/2 bottom-6 z-50 bg-[#1f5130] text-white rounded-full px-5 py-3 text-sm pop shadow-lg'},msg))}
ReactDOM.createRoot(document.getElementById('root')).render(H(App));
