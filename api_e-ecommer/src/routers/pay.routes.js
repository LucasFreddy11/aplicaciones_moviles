import express from 'express';
import { PaymentMethodCtrl } from '../controllers/pay.ctrl.js';

const router = express.Router();

// Routes for payment method operations
router.get('/payment-methods', PaymentMethodCtrl.get);               // Get all payment methods
router.get('/payment-methods/:id', PaymentMethodCtrl.getById);       // Get payment method by ID
router.post('/payment-methods', PaymentMethodCtrl.create);           // Create a new payment method
router.put('/payment-methods/:id', PaymentMethodCtrl.update);        // Update a payment method
router.delete('/payment-methods/:id', PaymentMethodCtrl.delete);     // Delete a payment method

export default router;
