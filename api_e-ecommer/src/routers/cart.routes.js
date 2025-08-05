import express from 'express';
import { CartCtrl } from '../controllers/cart.ctrl.js';

const cartRoutes = express.Router();

// Carts
cartRoutes.get('/', CartCtrl.get);
cartRoutes.get('/:id', CartCtrl.getById);
cartRoutes.post('/', CartCtrl.create);
cartRoutes.put('/:id', CartCtrl.update);
cartRoutes.delete('/:id', CartCtrl.delete);

export default cartRoutes;
