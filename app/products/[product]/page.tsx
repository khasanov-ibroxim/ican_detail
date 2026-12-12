import {notFound} from 'next/navigation';
import Product from '@/components/views/product';
import {products,pageHead} from '@/lib/store/data';
type Props={params:Promise<{product:string}>};
export function generateStaticParams(){return products.map(p=>({product:p.id}));}
export async function generateMetadata({params}:Props){const {product}=await params;const p=products.find(x=>x.id===product);return pageHead(p?.name.uz??'Mahsulot',p?.description.uz??'iCan Detail mahsulot haqida ma’lumot.');}
export default async function Page({params}:Props){const {product}=await params;const p=products.find(x=>x.id===product);if(!p)notFound();
 const schema={"@context":"https://schema.org","@type":"Product",name:p.name,brand:{"@type":"Brand",name:p.brand},description:p.description.uz,image:p.images?.length ? p.images : p.image,category:p.category};
 return <><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema).replace(/</g,'\\u003c')}}/><Product p={p}/></>;
}
