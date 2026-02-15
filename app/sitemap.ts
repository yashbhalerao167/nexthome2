import { MetadataRoute } from 'next';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    const baseUrl = 'https://nexthomeyash.vercel.app';

    // Static routes
    const routes = ['', '/search', '/about', '/sign-in', '/sign-up'].map((route) => ({
        url: `${baseUrl}${route}`,
        lastModified: new Date(),
        changeFrequency: 'daily' as const,
        priority: route === '' ? 1 : 0.8,
    }));

    // In a real scenario, you would fetch all listing IDs here and add them:
    // const listings = await fetchListings();
    // const listingRoutes = listings.map(l => ({ url: `${baseUrl}/listing/${l._id}`, ... }))

    return [...routes];
}
