import express from 'express';
import { ProductCtrl } from '../controllers/product.ctrl.js';

const productsRoutes = express.Router();

// Products
productsRoutes.get('/', ProductCtrl.get);
productsRoutes.get('/:id', ProductCtrl.getById);
//productsRoutes.get('/categoria/:id', ProductCtrl.getById); // Obtener un producto por ID
productsRoutes.post('/', ProductCtrl.create);
productsRoutes.put('/:id', ProductCtrl.update);
productsRoutes.delete('/:id', ProductCtrl.delete);

export default productsRoutes;
