import mongoose, { Document, Schema } from 'mongoose';

export interface IShoppingItem extends Document {
    name: string;
    bought: boolean;
    createdAt: Date;
}

const ShoppingItemSchema: Schema = new Schema<IShoppingItem>(
    {
        name: {
            type: String,
            required: [true, 'Produktname ist erforderlich'],
            trim: true,
            maxlength: [100, 'Produktname darf maximal 100 Zeichen haben']
        },
        bought: {
            type: Boolean,
            default: false
        }
    },
    {
        timestamps: true
    }
);

export const ShoppingItem = mongoose.model<IShoppingItem>('ShoppingItem', ShoppingItemSchema);
