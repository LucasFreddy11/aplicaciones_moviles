import express from 'express';
import { CategoryCtrl } from '../controllers/category.controller.js';

const categoriesRouter = express.Router();

// Categories
categoriesRouter.get('/', CategoryCtrl.get);
categoriesRouter.get('/:id', CategoryCtrl.getById);
categoriesRouter.post('/', CategoryCtrl.create);
categoriesRouter.put('/:id', CategoryCtrl.update);
categoriesRouter.delete('/:id', CategoryCtrl.delete);

export default categoriesRouter;
