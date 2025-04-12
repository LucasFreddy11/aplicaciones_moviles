import { Router } from "express";
import { RolController } from "../controllers/rol.controller";

const rolRoutes =  Router();

// Rutas para Clientes
rolRoutes.get('/', RolController.get);
rolRoutes.get('/:id', RolController.getById);
rolRoutes.post('/', RolController.create);
rolRoutes.put('/', RolController.update);
rolRoutes.delete('/', RolController.delete);

export default rolRoutes;