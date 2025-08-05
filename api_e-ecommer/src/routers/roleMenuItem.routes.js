import express from 'express';
import { RoleMenuItemCtrl } from '../controllers/roleMenuItem.ctrl.js';

const roleMenuItem = express.Router();

// Routes for role-menu item operations
roleMenuItem .get('/', RoleMenuItemCtrl.get);             // Get all role-menu items
roleMenuItem .get('/:id', RoleMenuItemCtrl.getById);     // Get role-menu item by ID
roleMenuItem .post('/', RoleMenuItemCtrl.create);         // Create a new role-menu item
roleMenuItem .delete('/:id', RoleMenuItemCtrl.delete);   // Delete a role-menu item

export default roleMenuItem ;
