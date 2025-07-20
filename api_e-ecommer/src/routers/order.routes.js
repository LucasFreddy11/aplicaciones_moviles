import express from 'express';
import { OrderCtrl } from '../controllers/order.ctrl.js';

const router = express.Router();

// Orders
router.get('/orders', OrderCtrl.get);
router.get('/orders/:id', OrderCtrl.getById);
router.post('/orders', OrderCtrl.create);
router.put('/orders/:id', OrderCtrl.update);
router.delete('/orders/:id', OrderCtrl.delete);

export default router;
