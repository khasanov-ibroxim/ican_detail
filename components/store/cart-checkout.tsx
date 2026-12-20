'use client';
import { useState, type FormEvent } from 'react';
import { ShoppingBag, X, Plus, Minus, Trash2, ArrowRight, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useStore } from './store-context';

const money=(value:number)=>new Intl.NumberFormat('uz-UZ').format(value)+' so‘m';

export function CartCheckout(){
 const {t,local,cart,cartCount,cartTotal,addToCart,setCartQuantity,removeFromCart,clearCart}=useStore();
 const [open,setOpen]=useState(false);
 const [submitting,setSubmitting]=useState(false);
 const [status,setStatus]=useState<'success'|'error'|null>(null);
 const [name,setName]=useState('');
 const [phone,setPhone]=useState('');
 const submit=async(event:FormEvent<HTMLFormElement>)=>{
  event.preventDefault();if(!cart.length||submitting)return;
  setSubmitting(true);setStatus(null);
  const orderLines=cart.map((item,index)=>`${index+1}. ${local(item.product.name)} — ${item.quantity} × ${money(Number(String(item.product.price).replace(/[^0-9.]/g,''))||0)} = ${money((Number(String(item.product.price).replace(/[^0-9.]/g,''))||0)*item.quantity)}`);
  const message=[t('YANGI BUYURTMA','НОВЫЙ ЗАКАЗ'),...orderLines,'',t('Jami: ','Итого: ')+money(cartTotal)].join('\n');
  try{
   const endpoint=process.env.NEXT_PUBLIC_CONTACT_API_URL;
   if(!endpoint)throw new Error('Order API is not configured');
   const response=await fetch(endpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({name:name.trim(),phone:phone.trim(),message,product:t('Sayt orqali buyurtma','Заказ с сайта')})});
   if(!response.ok)throw new Error('Order delivery failed');
   clearCart();setName('');setPhone('');setStatus('success');
  }catch{setStatus('error');}
  finally{setSubmitting(false);}
 };
 return <>
  <Button variant="ghost" size="icon" className="relative" onClick={()=>{setOpen(true);setStatus(null);}} aria-label={t('Savatcha','Корзина')} title={t('Savatcha','Корзина')}>
   <ShoppingBag size={20}/>{cartCount>0&&<span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#0177FF] px-1 text-[10px] font-bold text-white">{cartCount}</span>}
  </Button>
  {open&&<div className="fixed inset-0 z-[100] flex justify-end bg-black/55" onMouseDown={e=>{if(e.target===e.currentTarget)setOpen(false);}}>
   <section role="dialog" aria-modal="true" aria-labelledby="cart-title" className="flex h-full w-full max-w-xl flex-col overflow-y-auto bg-white text-slate-900 shadow-2xl">
    <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4 sm:px-7">
     <div><p className="text-xs font-semibold uppercase tracking-[.18em] text-[#0177FF]">{t('ICAN DETAIL','ICAN DETAIL')}</p><h2 id="cart-title" className="mt-1 text-2xl font-extrabold">{t('Savatcha','Корзина')} ({cartCount})</h2></div>
     <button type="button" onClick={()=>setOpen(false)} className="rounded-full p-2 hover:bg-slate-100" aria-label={t('Yopish','Закрыть')}><X/></button>
    </div>
    {status==='success'?<div className="flex flex-1 flex-col items-center justify-center px-7 text-center"><CheckCircle2 className="mb-4 text-emerald-500" size={54}/><h3 className="text-2xl font-bold">{t('Buyurtmangiz yuborildi!','Ваш заказ отправлен!')}</h3><p className="mt-2 max-w-sm text-sm text-slate-600">{t('Tez orada siz bilan telefon orqali bog‘lanamiz.','В ближайшее время мы свяжемся с вами по телефону.')}</p><Button className="mt-6 bg-[#0177FF] text-white hover:bg-[#0069E6]" onClick={()=>setOpen(false)}>{t('Davom etish','Продолжить')}</Button></div>
    :cart.length===0?<div className="flex flex-1 flex-col items-center justify-center px-7 text-center"><ShoppingBag size={48} className="mb-4 text-slate-300"/><h3 className="text-xl font-bold">{t('Savatcha hozircha bo‘sh','Корзина пока пуста')}</h3><p className="mt-2 text-sm text-slate-500">{t('Katalogdan mahsulot tanlab savatchaga qo‘shing.','Выберите товары в каталоге и добавьте их в корзину.')}</p><Button className="mt-6 bg-[#0177FF] text-white hover:bg-[#0069E6]" onClick={()=>setOpen(false)}>{t('Katalogga qaytish','Вернуться в каталог')}</Button></div>
    :<div className="flex-1 px-5 py-5 sm:px-7">
     <h3 className="mb-4 text-sm font-bold uppercase tracking-wide text-slate-500">{t('Buyurtma ro‘yxati','Список заказа')}</h3>
     <div className="space-y-3">{cart.map(item=><article key={item.product.id} className="flex gap-3 rounded-xl border border-slate-200 p-3">
      <img src={item.product.image} alt={local(item.product.name)} className="h-20 w-20 rounded-lg bg-slate-50 object-contain"/>
      <div className="min-w-0 flex-1"><p className="text-xs font-semibold uppercase text-[#0177FF]">{item.product.brand}</p><h4 className="mt-1 line-clamp-2 text-sm font-bold">{local(item.product.name)}</h4><p className="mt-1 text-sm font-semibold">{money(Number(String(item.product.price).replace(/[^0-9.]/g,''))||0)}</p>
       <div className="mt-2 flex items-center gap-2"><button type="button" className="rounded-md border p-1" onClick={()=>setCartQuantity(item.product.id,item.quantity-1)} aria-label={t('Kamaytirish','Уменьшить')}><Minus size={14}/></button><span className="min-w-6 text-center text-sm font-bold">{item.quantity}</span><button type="button" className="rounded-md border p-1" onClick={()=>setCartQuantity(item.product.id,item.quantity+1)} aria-label={t('Ko‘paytirish','Увеличить')}><Plus size={14}/></button><button type="button" className="ml-auto p-1 text-rose-500 hover:bg-rose-50" onClick={()=>removeFromCart(item.product.id)} aria-label={t('O‘chirish','Удалить')}><Trash2 size={16}/></button></div>
      </div>
      <strong className="self-start whitespace-nowrap text-sm">{money((Number(String(item.product.price).replace(/[^0-9.]/g,''))||0)*item.quantity)}</strong>
     </article>)}</div>
     <div className="mt-5 flex items-center justify-between border-t border-slate-200 pt-4 text-lg font-extrabold"><span>{t('Jami','Итого')}</span><span>{money(cartTotal)}</span></div>
     <form className="mt-7 space-y-4" onSubmit={submit}>
      <div><h3 className="text-sm font-bold uppercase tracking-wide text-slate-500">{t('Buyurtma uchun ma’lumotlar','Данные для заказа')}</h3><p className="mt-1 text-sm text-slate-500">{t('Ismingiz va telefon raqamingizni qoldiring.','Оставьте своё имя и номер телефона.')}</p></div>
      <label className="block text-sm font-semibold">{t('Ismingiz','Ваше имя')}<input required maxLength={120} autoComplete="name" value={name} onChange={e=>setName(e.target.value)} placeholder={t('Ismingizni kiriting','Введите ваше имя')} className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-3 font-normal outline-none focus:border-[#0177FF] focus:ring-2 focus:ring-blue-100"/></label>
      <label className="block text-sm font-semibold">{t('Telefon raqamingiz','Номер телефона')}<input required type="tel" inputMode="tel" autoComplete="tel" maxLength={30} value={phone} onChange={e=>setPhone(e.target.value)} placeholder="+998 __ ___ __ __" className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-3 font-normal outline-none focus:border-[#0177FF] focus:ring-2 focus:ring-blue-100"/></label>
      {status==='error'&&<p role="alert" className="text-sm text-rose-600">{t('Buyurtmani yuborib bo‘lmadi. Ma’lumotlarni tekshirib, qayta urinib ko‘ring.','Не удалось отправить заказ. Проверьте данные и попробуйте ещё раз.')}</p>}
      <Button type="submit" disabled={submitting||!cart.length} className="h-12 w-full bg-[#0177FF] text-base font-bold text-white hover:bg-[#0069E6]">{submitting?t('Yuborilmoqda...','Отправка...'):t('Buyurtmani yuborish','Отправить заказ')}<ArrowRight size={18}/></Button>
      <p className="text-center text-xs text-slate-500">{t('Buyurtma yuborilgach, operatorimiz tafsilotlarni telefon orqali tasdiqlaydi.','После отправки заказа наш оператор подтвердит детали по телефону.')}</p>
     </form>
    </div>}
   </section>
  </div>}
 </>;
}
