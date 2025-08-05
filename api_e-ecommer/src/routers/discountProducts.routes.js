import express from 'express';
import { DiscountProductCtrl } from '../controllers/discountProduct.ctrl.js';

const  discountProductRoutes = express.Router();

// Discount - Product relations
 discountProductRoutes.get('/', DiscountProductCtrl.get);
 discountProductRoutes.get('/:id', DiscountProductCtrl.getById);
 discountProductRoutes.post('/', DiscountProductCtrl.create);
 discountProductRoutes.delete('/:id', DiscountProductCtrl.delete);

export default  discountProductRoutes;
