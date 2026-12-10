function Help(){
const [o,so]=useState(0);
return H('div',{className:'space-y-3'},...FAQ.map((f,i)=>H(Card,{key:i},H('button',{onClick:()=>so(o==i?-1:i),className:'w-full text-left font-semibold flex justify-between','aria-expanded':o==i},f[0],H('span',{},o==i?'−':'+')),o==i&&H('p',{className:'text-sm mt-2 pop'},f[1]))),H(Card,{cls:'bg-[#eef3e3]'},'📞 Kisan helpline: 1551 (toll-free) · Ask your local Rythu Bharosa Kendra for field advice.'))}
