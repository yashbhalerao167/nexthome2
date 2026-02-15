import { MetadataRoute } from 'next';
import dbConnect from '@/lib/mongodb';
import Listing from '@/models/Listing';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'https://nexthomeyash.vercel.app';

    try {
        await dbConnect();
        const listings = await Listing.find({}, '_id updatedAt');

        // Static routes
        const routes = ['', '/search', '/about', '/sign-in', '/sign-up'].map((route) => ({
            url: `${baseUrl}${route}`,
            lastModified: new Date(),
            changeFrequency: 'daily' as const,
            priority: route === '' ? 1 : 0.8,
        }));

        // Dynamic listing routes
        const listingRoutes = listings.map((listing) => ({
            url: `${baseUrl}/listing/${listing._id}`,
            lastModified: listing.updatedAt || new Date(),
            changeFrequency: 'weekly' as const,
            priority: 0.6,
        }));

        return [...routes, ...listingRoutes];
    } catch (error) {
        console.error('Error generating sitemap:', error);
        return [
            {
                url: baseUrl,
                lastModified: new Date(),
                changeFrequency: 'daily',
                priority: 1,
            },
        ];
    }
}
