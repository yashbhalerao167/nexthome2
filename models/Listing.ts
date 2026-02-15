import mongoose, { Document, Model } from 'mongoose';

export interface IListing extends Document {
    name: string;
    description: string;
    address: string;
    regularPrice: number;
    discountedPrice: number;
    bedrooms: number;
    bathrooms: number;
    furnished: boolean;
    parking: boolean;
    type: string;
    offer: boolean;
    imageURL: string[];
    userRef: string;
    createdAt: Date;
    updatedAt: Date;
}

const listingSchema = new mongoose.Schema<IListing>(
    {
        name: {
            type: String,
            required: true,
        },
        description: {
            type: String,
            required: true,
        },
        address: {
            type: String,
            required: true,
        },
        regularPrice: {
            type: Number,
            required: true,
        },
        discountedPrice: {
            type: Number,
            required: true,
        },
        bedrooms: {
            type: Number,
            required: true,
        },
        bathrooms: {
            type: Number,
            required: true,
        },
        furnished: {
            type: Boolean,
            required: true,
        },
        parking: {
            type: Boolean,
            required: true,
        },
        type: {
            type: String,
            required: true,
        },
        offer: {
            type: Boolean,
            required: true,
        },
        imageURL: {
            type: [String],
            required: true,
        },
        userRef: {
            type: String,
            required: true,
        },
    },
    { timestamps: true }
);

const Listing: Model<IListing> = mongoose.models.Listing || mongoose.model<IListing>('Listing', listingSchema);

export default Listing;
