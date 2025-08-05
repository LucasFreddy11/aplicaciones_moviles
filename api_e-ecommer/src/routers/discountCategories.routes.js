import express from 'express';
import { DiscountCategoryCtrl } from '../controllers/discountCategory.ctrl.js';

const router = express.Router();

// Discount - Category relations
router.get('/', DiscountCategoryCtrl.get);
router.get('/:id', DiscountCategoryCtrl.getById);
router.post('/', DiscountCategoryCtrl.create);
router.delete('/:id', DiscountCategoryCtrl.delete);

export default router;
