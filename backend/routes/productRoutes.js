import express from 'express';
import { searchProducts, getProductById, getPriceHistory } from '../controllers/productController.js';

const router = express.Router();

router.get('/search', searchProducts);
router.get('/:id', getProductById);
router.get('/:id/history', getPriceHistory);

export default router;
