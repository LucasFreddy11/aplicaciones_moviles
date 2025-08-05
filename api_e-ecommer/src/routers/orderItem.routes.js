import express from 'express';
import { OrderItemCtrl } from '../controllers/orderItem.ctrl.js';

const orderItem = express.Router();

// Routes for order item operations
orderItem.get('/', OrderItemCtrl.get);               // Get all order items
orderItem.get('/:id', OrderItemCtrl.getById);       // Get order item by ID
orderItem.post('/', OrderItemCtrl.create);           // Create a new order item
orderItem.put('/:id', OrderItemCtrl.update);        // Update an order item
orderItem.delete('/:id', OrderItemCtrl.delete);     // Delete an order item

export default orderItem;
