import express from 'express';
import { CategoryCtrl } from '../controllers/category.controller.js';

const router = express.Router();

// Categories
router.get('/categories', CategoryCtrl.get);
router.get('/categories/:id', CategoryCtrl.getById);
router.post('/categories', CategoryCtrl.create);
router.put('/categories/:id', CategoryCtrl.update);
router.delete('/categories/:id', CategoryCtrl.delete);

export default router;
