import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
    return {
        rules: {
            userAgent: '*',
            allow: '/',
            disallow: ['/api/', '/profile/', '/create-listing/', '/update-listing/'],
        },
        sitemap: 'https://nexthomeyash.vercel.app/sitemap.xml',
    };
}
