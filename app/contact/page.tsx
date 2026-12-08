import InfoView from '@/components/views/info';
import { pageHead } from '@/lib/seo';

export const metadata = pageHead(
    'Aloqa',
    'iCan Detail bilan bog‘lanish.'
);

export default function Page() {
    return <InfoView kind="contact" />;
}