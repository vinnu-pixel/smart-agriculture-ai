function Tips({t}){
const [c,sc]=useState('Seasonal');
return H('div',{className:'space-y-3'},H(Card,{cls:'bg-[#eef3e3]'},H('b',{},'Tip of the day: '),'Check soil moisture 10 cm deep with your finger before watering.'),
H('div',{className:'flex gap-2'},...Object.keys(TIPS).map(k=>H('button',{key:k,onClick:()=>sc(k),className:'px-4 py-2 rounded-full text-sm '+(c==k?'bg-[#2f6b3a] text-white':'bg-white border border-[#d6cfb5]')},k))),
...TIPS[c].map(x=>H(Card,{key:x},'🌿 '+x)))}
