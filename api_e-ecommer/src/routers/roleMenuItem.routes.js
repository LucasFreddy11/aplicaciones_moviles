import express from 'express';
import { RoleMenuItemCtrl } from '../controllers/roleMenuItem.ctrl.js';

const router = express.Router();

// Routes for role-menu item operations
router.get('/role-menu-items', RoleMenuItemCtrl.get);             // Get all role-menu items
router.get('/role-menu-items/:id', RoleMenuItemCtrl.getById);     // Get role-menu item by ID
router.post('/role-menu-items', RoleMenuItemCtrl.create);         // Create a new role-menu item
router.delete('/role-menu-items/:id', RoleMenuItemCtrl.delete);   // Delete a role-menu item

export default router;
