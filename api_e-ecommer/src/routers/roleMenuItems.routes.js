import express from 'express';
import { RoleMenuItemCtrl } from '../controllers/roleMenuItem.ctrl.js';

const router = express.Router();

// Role - Menu Items (no update needed)
router.get('/role-menu-items', RoleMenuItemCtrl.get);
router.get('/role-menu-items/:id', RoleMenuItemCtrl.getById);
router.post('/role-menu-items', RoleMenuItemCtrl.create);
router.delete('/role-menu-items/:id', RoleMenuItemCtrl.delete);

export default router;
