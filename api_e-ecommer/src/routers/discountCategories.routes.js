import express from 'express';
import { DiscountCategoryCtrl } from '../controllers/discountCategory.ctrl.js';

const router = express.Router();

// Discount - Category relations
router.get('/discount-categories', DiscountCategoryCtrl.get);
router.get('/discount-categories/:id', DiscountCategoryCtrl.getById);
router.post('/discount-categories', DiscountCategoryCtrl.create);
router.delete('/discount-categories/:id', DiscountCategoryCtrl.delete);

export default router;
