function Dash({t,go,moist,notifs}){
const wk=[62,58,55,60,52,48,moist];
return H('div',{className:'space-y-4'},
H('div',{className:'rounded-2xl p-5 text-white',style:{background:'linear-gradient(120deg,#1f5130,#4c8c3a)'}},H('p',{className:'text-sm opacity-90'},t('hi')+','),H('h2',{className:'text-2xl font-bold'},S('profile',{}).name||t('farmer')),H('p',{className:'mt-1 text-sm opacity-90'},'32°C · Humidity 64% · Partly cloudy · Guntur, Andhra Pradesh')),
H('div',{className:'grid grid-cols-3 gap-3'},[[t('crops'),'6','🌱'],[t('moist'),moist+'%','💧'],[t('health'),t('good'),'💚']].map(s=>H(Card,{key:s[0],c:1,cls:'text-center'},H('div',{className:'text-2xl'},s[2]),H('div',{className:'text-lg font-bold'},s[1]),H('div',{className:'text-xs text-[#5c6b50]'},s[0])))),
H('div',{className:'grid md:grid-cols-2 gap-4'},
H(Card,{},H('h3',{className:'font-semibold mb-2'},t('moist')+' (7 d)'),H(Line,{data:wk}),H('p',{className:'text-xs text-[#6b7a5e] mt-1'},t('demo'))),
H(Card,{},H('h3',{className:'font-semibold mb-2'},t('alerts')),H('ul',{className:'space-y-2 text-sm'},...ALERTS.map(a=>H('li',{key:a[1],className:'flex gap-2'},a[0],a[1]))))),
H(Card,{},H('h3',{className:'font-semibold mb-2'},t('quick')),H('div',{className:'grid grid-cols-2 sm:grid-cols-4 gap-2'},...NAV.slice(1,8).map(k=>H('button',{key:k,onClick:()=>go(k),className:'rounded-xl bg-[#eef3e3] hover:bg-[#dfead0] p-3 text-sm text-left'},ICON[k]+' '+t(k))))),
H(Card,{},H('h3',{className:'font-semibold mb-2'},t('recent')),H('ul',{className:'text-sm divide-y divide-[#eee8d4]'},...[['Irrigated chilli plot (40 min)','Today'],['Applied neem spray on cotton','Yesterday'],['Sowed maize in plot C','3 days ago'],['Soil sample sent for testing','5 days ago']].map(r=>H('li',{key:r[0],className:'py-2 flex justify-between gap-2'},r[0],H('span',{className:'text-[#6b7a5e] shrink-0'},r[1]))))))}
