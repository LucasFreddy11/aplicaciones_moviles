import express from 'express';
import { MenuItemCtrl } from '../controllers/menuItem.ctrl.js';

const router = express.Router();

// Menu Items
router.get('/menu-items', MenuItemCtrl.get);
router.get('/menu-items/:id', MenuItemCtrl.getById);
router.post('/menu-items', MenuItemCtrl.create);
router.put('/menu-items/:id', MenuItemCtrl.update);
router.delete('/menu-items/:id', MenuItemCtrl.delete);

export default router;
