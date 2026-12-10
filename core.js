const {createElement:e,useState,useEffect,Fragment}=React;
const H=(t,p,...c)=>e(t,p,...c);
const S=(k,d)=>{try{const v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(x){return d}};
const W=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(x){}};
