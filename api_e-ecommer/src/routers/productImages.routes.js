import express from 'express';
import {ProductImageCtrl } from '../controllers/productImage.ctrl.js';

const productImageRouter = express.Router();

// Role - Menu Items (no update needed)
productImageRouter.get('/', ProductImageCtrl.get);
productImageRouter.get('/:id', ProductImageCtrl.getById);
productImageRouter.post('/', ProductImageCtrl.create);
productImageRouter.delete('/:id', ProductImageCtrl.delete);

export default productImageRouter;
