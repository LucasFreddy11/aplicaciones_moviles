import { Router } from "express";
import { ClientController } from "../controllers/client.controller";

const  clientRoutes = Router();

// Rutas para Clientes
clientRoutes.get('/', ClientController.get);
clientRoutes.get('/:id', ClientController.getById);
clientRoutes.post('/', ClientController.create);
clientRoutes.put('/:id', ClientController.update);
clientRoutes.delete('/:id', ClientController.delete);
clientRoutes.post('/auth', ClientController.auth);  //Authenticate a client

export default clientRoutes;