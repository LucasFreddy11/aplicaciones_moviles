import express from 'express';
import { OrderItemCtrl } from '../controllers/orderItem.ctrl.js';

const router = express.Router();

// Routes for order item operations
router.get('/order-items', OrderItemCtrl.get);               // Get all order items
router.get('/order-items/:id', OrderItemCtrl.getById);       // Get order item by ID
router.post('/order-items', OrderItemCtrl.create);           // Create a new order item
router.put('/order-items/:id', OrderItemCtrl.update);        // Update an order item
router.delete('/order-items/:id', OrderItemCtrl.delete);     // Delete an order item

export default router;
