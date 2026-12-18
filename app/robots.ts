import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/site';

export default function robots(): MetadataRoute.Robots {
    return {
        rules: {
            userAgent: '*',
            allow: ['/sign-in', '/sign-up', '/privacy'],
            // Everything else is behind the login wall or is the API.
            disallow: ['/api/', '/jobs', '/analytics', '/role-selection'],
        },
        sitemap: `${SITE_URL}/sitemap.xml`,
        host: SITE_URL,
    };
}
