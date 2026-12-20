'use client';
import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import type { LocalText, Product } from '@/lib/store/data';
type Language = 'uz' | 'ru';
type CartItem = { product: Product; quantity: number };
const STORAGE_KEY='ican-detail-language';
const Context=createContext<{
 lang:Language;setLang:(lang:Language)=>void;t:(uz:string,ru:string)=>string;local:(text:LocalText)=>string;
 cart:CartItem[];cartCount:number;cartTotal:number;addToCart:(product:Product)=>void;setCartQuantity:(id:string,quantity:number)=>void;removeFromCart:(id:string)=>void;clearCart:()=>void;
}|undefined>(undefined);
export function StoreProvider({children}:{children:ReactNode}) {
 const [lang,setLangState]=useState<Language>('uz');
 const [cart,setCart]=useState<CartItem[]>([]);
 useEffect(()=>{try{const saved=window.localStorage.getItem(STORAGE_KEY);if(saved==='uz'||saved==='ru')setLangState(saved);}catch{}},[]);
 const setLang=(next:Language)=>{setLangState(next);try{window.localStorage.setItem(STORAGE_KEY,next);}catch{}};
 const addToCart=(product:Product)=>setCart(items=>{const found=items.find(item=>item.product.id===product.id);return found?items.map(item=>item.product.id===product.id?{...item,quantity:item.quantity+1}:item):[...items,{product,quantity:1}];});
 const setCartQuantity=(id:string,quantity:number)=>setCart(items=>quantity<1?items.filter(item=>item.product.id!==id):items.map(item=>item.product.id===id?{...item,quantity}:item));
 const removeFromCart=(id:string)=>setCart(items=>items.filter(item=>item.product.id!==id));
 const clearCart=()=>setCart([]);
 const value=useMemo(()=>({lang,setLang,t:(uz:string,ru:string)=>lang==='uz'?uz:ru,local:(text:LocalText)=>text[lang],cart,cartCount:cart.reduce((sum,item)=>sum+item.quantity,0),cartTotal:cart.reduce((sum,item)=>sum+(Number(String(item.product.price).replace(/[^0-9.]/g,''))||0)*item.quantity,0),addToCart,setCartQuantity,removeFromCart,clearCart}),[lang,cart]);
 return <Context.Provider value={value}>{children}</Context.Provider>;
}
export function useStore(){const context=useContext(Context);if(!context)throw new Error('StoreProvider required');return context;}
