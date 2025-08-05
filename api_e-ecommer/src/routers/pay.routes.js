import express from 'express';
import { PaymentMethodCtrl } from '../controllers/pay.ctrl.js';

const paymentMethod = express.Router();

// Routes for payment method operations
paymentMethod.get('/', PaymentMethodCtrl.get);               // Get all payment methods
paymentMethod.get('/:id', PaymentMethodCtrl.getById);       // Get payment method by ID
paymentMethod.post('/', PaymentMethodCtrl.create);           // Create a new payment method
paymentMethod.put('/:id', PaymentMethodCtrl.update);        // Update a payment method
paymentMethod.delete('/:id', PaymentMethodCtrl.delete);     // Delete a payment method

export default paymentMethod;
