import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Product from './models/Product.js';

dotenv.config();

const dummyProducts = [
    {
        name: "Apple iPhone 15 Pro (128GB)",
        description: "The latest iPhone with A17 Pro chip and titanium design.",
        imageUrl: "https://via.placeholder.com/300x400.png?text=iPhone+15+Pro",
        category: "Electronics",
        offers: [
            { seller: "Amazon", price: 125000, url: "https://amazon.in", inStock: true },
            { seller: "Flipkart", price: 124500, url: "https://flipkart.com", inStock: true },
            { seller: "Croma", price: 126900, url: "https://croma.com", inStock: false },
            { seller: "Reliance Digital", price: 125500, url: "https://reliancedigital.in", inStock: true }
        ],
        priceHistory: [
            { date: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000), lowestPrice: 134900 },
            { date: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000), lowestPrice: 129000 },
            { date: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000), lowestPrice: 126000 },
            { date: new Date(), lowestPrice: 124500 }
        ]
    },
    {
        name: "Sony WH-1000XM5 Noise Cancelling Headphones",
        description: "Industry-leading noise cancellation, 30-hour battery life.",
        imageUrl: "https://via.placeholder.com/300x300.png?text=Sony+WH-1000XM5",
        category: "Electronics",
        offers: [
            { seller: "Amazon", price: 29990, url: "https://amazon.in", inStock: true },
            { seller: "Flipkart", price: 28990, url: "https://flipkart.com", inStock: true },
            { seller: "Sony Store", price: 34990, url: "https://sony.co.in", inStock: true }
        ],
        priceHistory: [
            { date: new Date(Date.now() - 60 * 24 * 60 * 60 * 1000), lowestPrice: 34990 },
            { date: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000), lowestPrice: 31990 },
            { date: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000), lowestPrice: 29990 },
            { date: new Date(), lowestPrice: 28990 }
        ]
    },
    {
        name: "Samsung Galaxy S24 Ultra",
        description: "AI-powered flagship smartphone with S-Pen.",
        imageUrl: "https://via.placeholder.com/300x400.png?text=Galaxy+S24+Ultra",
        category: "Electronics",
        offers: [
            { seller: "Amazon", price: 129999, url: "https://amazon.in", inStock: true },
            { seller: "Samsung Store", price: 129999, url: "https://samsung.com/in", inStock: true },
            { seller: "Flipkart", price: 127999, url: "https://flipkart.com", inStock: false }
        ],
        priceHistory: [
            { date: new Date(Date.now() - 40 * 24 * 60 * 60 * 1000), lowestPrice: 139999 },
            { date: new Date(Date.now() - 20 * 24 * 60 * 60 * 1000), lowestPrice: 134999 },
            { date: new Date(), lowestPrice: 127999 }
        ]
    }
];

const seedDatabase = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI, {
            useNewUrlParser: true,
            useUnifiedTopology: true
        });
        console.log('Connected to MongoDB.');

        await Product.deleteMany();
        console.log('Cleared existing products.');

        await Product.insertMany(dummyProducts);
        console.log('Dummy products seeded successfully.');

        mongoose.disconnect();
        process.exit(0);
    } catch (err) {
        console.error('Error seeding database:', err);
        process.exit(1);
    }
};

seedDatabase();
