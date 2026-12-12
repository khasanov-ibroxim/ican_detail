import {InfoView} from '@/components/store/info-view';
import {pageHead} from '@/lib/store/data';

export const metadata = pageHead('Aloqa', 'iCan Detail bilan bog‘lanish: telefon, email, manzil va ish vaqti.');

export default async function Page({searchParams}: {searchParams: Promise<{product?: string}>}) {
    const params = await searchParams;
    return <InfoView kind="contact" inquiry={params.product} />;
}
