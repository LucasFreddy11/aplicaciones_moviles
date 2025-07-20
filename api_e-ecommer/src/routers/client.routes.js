import { Router } from "express";
import { ClientCtrl } from "../controllers/client.ctrl.js";

const  clientRoutes = Router();

// Rutas para Clientes
clientRoutes.get('/', ClientCtrl.get);
clientRoutes.get('/:id', ClientCtrl.getById);
clientRoutes.post('/', ClientCtrl.create);
clientRoutes.put('/:id', ClientCtrl.update);
clientRoutes.delete('/:id', ClientCtrl.delete);
clientRoutes.post('/auth', ClientCtrl.auth);  //Authenticate a client

export default clientRoutes;