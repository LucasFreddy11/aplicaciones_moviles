import express from 'express';
import { DiscountProductCtrl } from '../controllers/discountProduct.ctrl.js';

const router = express.Router();

// Discount - Product relations
router.get('/discount-products', DiscountProductCtrl.get);
router.get('/discount-products/:id', DiscountProductCtrl.getById);
router.post('/discount-products', DiscountProductCtrl.create);
router.delete('/discount-products/:id', DiscountProductCtrl.delete);

export default router;
