import Product from '../models/Product.js';

export const searchProducts = async (req, res) => {
    try {
        const { q } = req.query;
        if (!q) return res.json([]);

        // Simple regex search, case-insensitive
        const products = await Product.find({ name: { $regex: q, $options: 'i' } });
        res.json(products);
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
};

export const getProductById = async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);
        if (!product) return res.status(404).json({ message: 'Product not found' });

        // Sort offers by price ascending
        product.offers.sort((a, b) => a.price - b.price);

        res.json(product);
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
};

export const getPriceHistory = async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);
        if (!product) return res.status(404).json({ message: 'Product not found' });

        res.json(product.priceHistory);
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
};
