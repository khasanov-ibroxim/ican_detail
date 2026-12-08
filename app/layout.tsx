import type {Metadata} from 'next';
import type {ReactNode} from 'react';
import './globals.css';
import {StoreProvider} from '@/components/store/store-context';
import {StoreHeader,StoreFooter} from '@/components/store/store-shell';
const siteUrl=process.env.NEXT_PUBLIC_SITE_URL||(process.env.VERCEL_URL?`https://${process.env.VERCEL_URL}`:'http://localhost:3000');
export const metadata:Metadata={
 title:{default:'iCan Detail — Avtomobil parvarishi',template:'%s | iCan Detail'},
 description:'iCan Detail — professional avtomobil parvarishi va detailing mahsulotlari katalogi.',
 metadataBase:new URL(siteUrl),
 icons:{icon:'/favicon.svg'},
};
export default function RootLayout({children}:{children:ReactNode}){return <html suppressHydrationWarning lang="uz"><head><link rel="preconnect" href="https://fonts.googleapis.com"/><link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous"/><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&display=swap"/></head><body><StoreProvider><StoreHeader/>{children}<StoreFooter/></StoreProvider></body></html>}
