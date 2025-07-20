import express from 'express';
import { ProductCtrl } from '../controllers/product.ctrl.js';

const router = express.Router();

// Products
router.get('/products', ProductCtrl.get);
router.get('/products/:id', ProductCtrl.getById);
router.post('/products', ProductCtrl.create);
router.put('/products/:id', ProductCtrl.update);
router.delete('/products/:id', ProductCtrl.delete);

export default router;
