async function hashPw(p){try{const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(p));return Array.from(new Uint8Array(b)).map(x=>x.toString(16).padStart(2,'0')).join('')}catch(x){return btoa(unescape(encodeURIComponent(p)))}}
function AuthGate(){
const [user,su]=useState(S('session',null)),[mode,sm]=useState('login'),[f,sf]=useState({name:'',phone:'',pw:''}),[err,se]=useState(''),[busy,sb]=useState(false);
const te=S('lang',0)==1,reg=mode==='register';
const submit=async()=>{
se('');const phone=f.phone.trim();
if(reg&&!f.name.trim())return se(te?'మీ పేరు నమోదు చేయండి.':'Enter your name.');
if(!/^\d{10}$/.test(phone))return se(te?'10 అంకెల మొబైల్ నంబర్ ఇవ్వండి.':'Enter a 10-digit mobile number.');
if(f.pw.length<6)return se(te?'పాస్‌వర్డ్ కనీసం 6 అక్షరాలు ఉండాలి.':'Password must be at least 6 characters.');
sb(true);const users=S('users',{}),h=await hashPw(f.pw);
if(reg){if(users[phone]){sb(false);return se(te?'ఈ నంబర్ ఇప్పటికే నమోదైంది. లాగిన్ చేయండి.':'This number is already registered. Please log in.')}users[phone]={name:f.name.trim(),h};W('users',users)}
else if(!users[phone]||users[phone].h!==h){sb(false);return se(te?'మొబైల్ నంబర్ లేదా పాస్‌వర్డ్ తప్పు.':'Wrong mobile number or password.')}
const u=users[phone],p=S('profile',{name:'',village:'',acres:'',crops:''});
W('session',{phone,name:u.name});W('profile',{...p,name:u.name});sb(false);su({phone,name:u.name})};
const logout=()=>{W('session',null);su(null);sf({name:'',phone:'',pw:''})};
const inp=(k,l,type,ph)=>H('label',{key:k,className:'block text-sm mb-3'},l,H('input',{type,value:f[k],placeholder:ph,inputMode:k==='phone'?'numeric':undefined,maxLength:k==='phone'?10:undefined,autoComplete:k==='pw'?(reg?'new-password':'current-password'):undefined,onChange:x=>sf({...f,[k]:x.target.value}),onKeyDown:x=>{if(x.key==='Enter')submit()},className:'mt-1 w-full rounded-lg border border-[#d6cfb5] px-3 py-2.5'}));
if(user)return H(Fragment,{},H(App),H('button',{onClick:logout,className:'fixed bottom-4 left-4 z-40 rounded-full bg-white border border-[#d6cfb5] shadow px-3 py-1.5 text-xs'},(te?'లాగౌట్':'Logout')+' · '+user.name));
return H('div',{className:'min-h-screen flex items-center justify-center p-4',style:{background:'linear-gradient(140deg,#1f5130,#4c8c3a)'}},
H('div',{className:'w-full max-w-sm bg-white rounded-2xl p-6 pop'},
H('div',{className:'text-center mb-4'},H('div',{className:'text-4xl'},'🌾'),H('h1',{className:'text-2xl font-bold text-[#1f5130]'},'AgriSmart'),H('p',{className:'text-sm text-[#5c6b50]'},reg?(te?'కొత్త ఖాతా సృష్టించండి':'Create your account'):(te?'మీ ఖాతాలో లాగిన్ అవ్వండి':'Log in to your account'))),
reg&&inp('name',te?'పేరు':'Name','text',''),
inp('phone',te?'మొబైల్ నంబర్':'Mobile number','tel','10-digit number'),
inp('pw',te?'పాస్‌వర్డ్':'Password','password','At least 6 characters'),
err&&H('p',{role:'alert',className:'text-sm text-red-700 mb-3'},err),
H('button',{onClick:submit,disabled:busy,className:'w-full bg-[#2f6b3a] text-white rounded-xl py-3 font-semibold disabled:opacity-60'},reg?(te?'ఖాతా సృష్టించు':'Register'):(te?'లాగిన్':'Log in')),
H('button',{onClick:()=>{sm(reg?'login':'register');se('')},className:'w-full text-sm text-[#2f6b3a] mt-3 underline'},reg?(te?'ఖాతా ఉందా? లాగిన్':'Already have an account? Log in'):(te?'కొత్త వారా? రిజిస్టర్ అవ్వండి':'New here? Register')),
H('p',{className:'text-xs text-[#6b7a5e] mt-4'},'Demo login: accounts are stored only in this browser, not on a server. Do not use a real password.')))}
