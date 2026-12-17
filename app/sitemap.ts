import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/site';

/** Only the pages anyone can open; the rest need an account. */
export default function sitemap(): MetadataRoute.Sitemap {
    return ['/sign-in', '/sign-up'].map((path) => ({
        url: `${SITE_URL}${path}`,
        changeFrequency: 'monthly',
        priority: path === '/sign-in' ? 1 : 0.8,
    }));
}
