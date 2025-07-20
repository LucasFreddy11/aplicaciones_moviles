import express from 'express';
import { RoleCtrl } from '../controllers/role.ctrl.js';

const router = express.Router();

// Roles
router.get('/roles', RoleCtrl.get);
router.get('/roles/:id', RoleCtrl.getById);
router.post('/roles', RoleCtrl.create);
router.put('/roles/:id', RoleCtrl.update);
router.delete('/roles/:id', RoleCtrl.delete);

export default router;
