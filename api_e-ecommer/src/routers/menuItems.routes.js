import express from 'express';
import { MenuItemCtrl } from '../controllers/menuItem.ctrl.js';

const menuItem = express.Router();

// Menu Items
menuItem.get('/', MenuItemCtrl.get);
menuItem.get('/:id', MenuItemCtrl.getById);
menuItem.post('/', MenuItemCtrl.create);
menuItem.put('/:id', MenuItemCtrl.update);
menuItem.delete('/:id', MenuItemCtrl.delete);

export default menuItem;
