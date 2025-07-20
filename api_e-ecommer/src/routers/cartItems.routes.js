import express from 'express';
import { CartItemCtrl } from '../controllers/cartItem.ctrl.js';

const router = express.Router();

// Cart Items
router.get('/cart-items', CartItemCtrl.get);
router.get('/cart-items/:id', CartItemCtrl.getById);
router.post('/cart-items', CartItemCtrl.create);
router.put('/cart-items/:id', CartItemCtrl.update);
router.delete('/cart-items/:id', CartItemCtrl.delete);

export default router;
