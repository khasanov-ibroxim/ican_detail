'use client';
import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import type { LocalText } from '@/lib/store/data';
type Language = 'uz' | 'ru';
const STORAGE_KEY='ican-detail-language';
const Context=createContext<{lang:Language;setLang:(lang:Language)=>void;t:(uz:string,ru:string)=>string;local:(text:LocalText)=>string}|undefined>(undefined);
export function StoreProvider({children}:{children:ReactNode}) {
 const [lang,setLangState]=useState<Language>('uz');
 useEffect(()=>{try{const saved=window.localStorage.getItem(STORAGE_KEY);if(saved==='uz'||saved==='ru')setLangState(saved);}catch{}},[]);
 const setLang=(next:Language)=>{setLangState(next);try{window.localStorage.setItem(STORAGE_KEY,next);}catch{}};
 return <Context.Provider value={{lang,setLang,t:(uz,ru)=>lang==='uz'?uz:ru,local:text=>text[lang]}}>{children}</Context.Provider>;
}
export function useStore(){const context=useContext(Context);if(!context)throw new Error('StoreProvider required');return context;}
