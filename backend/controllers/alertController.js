import User from '../models/User.js';
import Product from '../models/Product.js';

export const addBookmark = async (req, res) => {
    try {
        const { productId, targetPrice } = req.body;
        const userId = req.user.id; // Assume middleware sets this

        const user = await User.findById(userId);
        if (!user) return res.status(404).json({ message: 'User not found' });

        // Check if already bookmarked
        const exists = user.bookmarks.find(b => b.product.toString() === productId);
        if (exists) return res.status(400).json({ message: 'Already bookmarked' });

        user.bookmarks.push({ product: productId, targetPrice });
        await user.save();

        res.status(201).json(user.bookmarks);
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
};

export const getBookmarks = async (req, res) => {
    try {
        const user = await User.findById(req.user.id).populate('bookmarks.product');
        if (!user) return res.status(404).json({ message: 'User not found' });

        res.json(user.bookmarks);
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
};

export const removeBookmark = async (req, res) => {
    try {
        const { productId } = req.params;
        const userId = req.user.id;

        const user = await User.findById(userId);
        user.bookmarks = user.bookmarks.filter(b => b.product.toString() !== productId);
        await user.save();

        res.json(user.bookmarks);
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
};
