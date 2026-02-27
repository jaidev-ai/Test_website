import mongoose from 'mongoose';

const offerSchema = new mongoose.Schema({
    seller: { type: String, required: true }, // e.g., Amazon, Flipkart
    price: { type: Number, required: true },
    url: { type: String, required: true },
    inStock: { type: Boolean, default: true }
});

const priceHistorySchema = new mongoose.Schema({
    date: { type: Date, required: true },
    lowestPrice: { type: Number, required: true }
});

const productSchema = new mongoose.Schema({
    name: { type: String, required: true },
    description: { type: String },
    imageUrl: { type: String },
    category: { type: String },
    offers: [offerSchema],
    priceHistory: [priceHistorySchema]
}, { timestamps: true });

export default mongoose.model('Product', productSchema);
