import express from 'express';
import { DiscountCtrl } from '../controllers/discoun.ctrl.js';

const router = express.Router();

// Discounts
router.get('/discounts', DiscountCtrl.get);
router.get('/discounts/:id', DiscountCtrl.getById);
router.post('/discounts', DiscountCtrl.create);
router.put('/discounts/:id', DiscountCtrl.update);
router.delete('/discounts/:id', DiscountCtrl.delete);

export default router;
