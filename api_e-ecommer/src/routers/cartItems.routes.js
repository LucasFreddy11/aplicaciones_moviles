import express from 'express';
import { CartItemCtrl } from '../controllers/cartItem.ctrl.js';

const cartItemRoutes = express.Router();

// Cart Items
cartItemRoutes.get('/', CartItemCtrl.get);
cartItemRoutes.get('/:id', CartItemCtrl.getById);
cartItemRoutes.post('/', CartItemCtrl.create);
cartItemRoutes.put('/:id', CartItemCtrl.update);
cartItemRoutes.delete('/:id', CartItemCtrl.delete);

export default cartItemRoutes;
