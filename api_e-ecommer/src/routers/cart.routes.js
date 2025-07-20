import express from 'express';
import { CartCtrl } from '../controllers/cart.ctrl.js';

const router = express.Router();

// Carts
router.get('/carts', CartCtrl.get);
router.get('/carts/:id', CartCtrl.getById);
router.post('/carts', CartCtrl.create);
router.put('/carts/:id', CartCtrl.update);
router.delete('/carts/:id', CartCtrl.delete);

export default router;
