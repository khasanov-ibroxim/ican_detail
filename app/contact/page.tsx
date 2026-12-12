import {Suspense} from 'react';
import {ContactPage} from '@/components/store/contact-page';
import {pageHead} from '@/lib/store/data';

export const metadata = pageHead('Aloqa', 'iCan Detail bilan bog‘lanish: telefon, email, manzil va ish vaqti.');

export default function Page() {
    return <Suspense fallback={<main className="page-main"><div className="shell">Yuklanmoqda...</div></main>}>
        <ContactPage />
    </Suspense>;
}
