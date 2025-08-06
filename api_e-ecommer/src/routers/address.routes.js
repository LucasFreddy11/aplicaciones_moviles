import express from 'express';
import { AddressCtrl } from '../controllers/address.ctrl.js';
const addressRoutes = express.Router();

// Obtener todas las direcciones
addressRoutes.get('/', AddressCtrl.get);

// Obtener una dirección por ID
addressRoutes.get('/:id', AddressCtrl.getById);

// Crear una nueva dirección
addressRoutes.post('/', AddressCtrl.create);

// Actualizar una dirección
addressRoutes.put('/:id', AddressCtrl.update);

// Eliminar una dirección
addressRoutes.delete('/:id', AddressCtrl.delete);

export default addressRoutes;
