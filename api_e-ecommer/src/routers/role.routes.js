import express from 'express';
import { RoleCtrl } from '../controllers/role.ctrl.js';

const roleRoutes = express.Router();

// Roles
roleRoutes.get('/', RoleCtrl.get);
roleRoutes.get('/:id', RoleCtrl.getById);
roleRoutes.post('/', RoleCtrl.create);
roleRoutes.put('/:id', RoleCtrl.update);
roleRoutes.delete('/id', RoleCtrl.delete);

export default roleRoutes;
