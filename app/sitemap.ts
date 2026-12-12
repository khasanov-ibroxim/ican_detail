import type {MetadataRoute} from 'next';
import {products,categories,brands,brandSlug} from '@/lib/store/data';

export const dynamic = 'force-static';

const baseUrl=process.env.NEXT_PUBLIC_SITE_URL||(process.env.VERCEL_URL?`https://${process.env.VERCEL_URL}`:'http://localhost:3000');
export default function sitemap():MetadataRoute.Sitemap {
 const routes=['','/catalog','/brands','/about','/delivery','/contact','/faq','/privacy','/search'];
 const now=new Date();
 return [...routes.map(path=>({url:`${baseUrl}${path}`,lastModified:now,changeFrequency:'weekly' as const,priority:path===''?1:0.7})),
 ...products.map(p=>({url:`${baseUrl}/products/${p.id}`,lastModified:now,changeFrequency:'monthly' as const,priority:0.8})),
 ...categories.map(c=>({url:`${baseUrl}/categories/${c.slug}`,lastModified:now,changeFrequency:'weekly' as const,priority:0.6})),
 ...brands.map(b=>({url:`${baseUrl}/brands/${brandSlug(b)}`,lastModified:now,changeFrequency:'monthly' as const,priority:0.5}))];
}
