import {InfoView} from '@/components/store/info-view';
import {pageHead} from '@/lib/store/data';
export const metadata=pageHead('Aloqa','iCan Detail bilan bog‘lanish.');
type Props={searchParams:Promise<{product?:string}>};
export default async function Page({searchParams}:Props){const {product}=await searchParams;return <InfoView kind="contact" inquiry={product?.slice(0,200)} />;}
