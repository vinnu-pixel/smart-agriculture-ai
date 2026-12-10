function Disease({t}){
const [img,setImg]=useState(null),[res,setRes]=useState(null);
const pick=f=>{if(!f)return;setImg({u:URL.createObjectURL(f),s:f.size});setRes(null)};
return H('div',{className:'space-y-4'},H(Card,{},H('label',{className:'block border-2 border-dashed border-[#b9c9a2] rounded-xl p-6 text-center cursor-pointer hover:bg-[#f4f8ec]'},H('div',{className:'text-3xl'},'📷'),H('div',{className:'font-medium mt-1'},t('upload')),H('input',{type:'file',accept:'image/*',className:'hidden',onChange:x=>pick(x.target.files[0])})),
img&&H('div',{className:'mt-4 grid sm:grid-cols-2 gap-4 items-start'},H('img',{src:img.u,alt:'Uploaded leaf',className:'rounded-xl max-h-64 w-full object-cover'}),H('button',{onClick:()=>setRes(DIS[img.s%3]),className:'bg-[#2f6b3a] text-white rounded-xl py-3 font-semibold'},t('analyze')))),
res&&H(Card,{cls:'pop'},H('div',{className:'text-xs bg-amber-100 text-amber-900 rounded-lg px-2 py-1 inline-block mb-2'},'⚠ '+t('sim')),H('h3',{className:'text-xl font-bold'},res.n),H('p',{className:'mt-2 text-sm'},H('b',{},'Symptoms: '),res.sym),H('p',{className:'mt-2 text-sm'},H('b',{},'Prevention: '),res.pre),H('p',{className:'mt-2 text-sm'},H('b',{},'Treatment guidance: '),res.tr)),
!img&&H('p',{className:'text-sm text-[#6b7a5e]'},'Upload a clear photo of one leaf in daylight for best results.'))}
