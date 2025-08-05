import express from 'express';
import { DiscountCtrl } from '../controllers/discoun.ctrl.js';

const discountRoutes = express.Router();

// Discounts
discountRoutes.get('/', DiscountCtrl.get);
discountRoutes.get('/:id', DiscountCtrl.getById);
discountRoutes.post('/', DiscountCtrl.create);
discountRoutes.put('/:id', DiscountCtrl.update);
discountRoutes.delete('/:id', DiscountCtrl.delete);

export default discountRoutes;
