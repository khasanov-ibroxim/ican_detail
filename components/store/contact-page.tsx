'use client';

import {useSearchParams} from 'next/navigation';
import {InfoView} from '@/components/store/info-view';

export function ContactPage() {
    const searchParams = useSearchParams();
    return <InfoView kind="contact" inquiry={searchParams.get('product') ?? undefined} />;
}
