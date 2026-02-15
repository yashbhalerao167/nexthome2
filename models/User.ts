import mongoose, { Document, Model } from 'mongoose';

export interface IUser extends Document {
    username: string;
    password: string;
    email: string;
    avatar: string;
    isGoogleUser: boolean;
    createdAt: Date;
    updatedAt: Date;
    _doc: any; // Mongoose internal doc for spread operations
}

const userSchema = new mongoose.Schema<IUser>(
    {
        username: {
            type: String,
            required: true,
            unique: true,
        },
        password: {
            type: String,
            required: true,
        },
        email: {
            type: String,
            required: true,
            unique: true,
        },
        avatar: {
            type: String,
            default:
                'https://static.vecteezy.com/system/resources/thumbnails/002/318/271/small_2x/user-profile-icon-free-vector.jpg',
        },
        isGoogleUser: {
            type: Boolean,
            default: false,
        },
    },
    { timestamps: true }
);

const User: Model<IUser> = mongoose.models.User || mongoose.model<IUser>('User', userSchema);

export default User;
