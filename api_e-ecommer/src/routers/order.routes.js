import express from 'express';
import { OrderCtrl } from '../controllers/order.ctrl.js';

const orderRoutes = express.Router();

// Orders
orderRoutes .get('/', OrderCtrl.get);
orderRoutes.get('/:id', OrderCtrl.getById);
orderRoutes.post('/', OrderCtrl.create);
orderRoutes.put('/:id', OrderCtrl.update);
orderRoutes.delete('/:id', OrderCtrl.delete);

export default orderRoutes;
