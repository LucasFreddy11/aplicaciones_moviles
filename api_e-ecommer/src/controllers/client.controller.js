import Client from "../models/client.model.js";

export class ClientController {
    //get all client
    static get = async (req, res) => {
        try {
            const clients = await Client.findAll()
            res.json(clients);
        } catch (error) {
            res.status(500).json({ message: 'Errro al obtener los clientes ', error });
        }
    }

    //get all for id
    static getById = async (req, res) => {
        try {
            const { id } = req.params;
            const client = await Client.findByPk(id);
            if (!client) {
                return res.status(404).json({ message: 'Cliente no encontrado' });
            }
            res.json(client);
        } catch (error) {
            res.status(500).json({ message: 'Error al buscar al cliente', error });
        }
    }
    //Crete a new client

    static create = async (req, res ) => {
        try {
            const { name, last_name, email, password, id_rol } = req.body;
            const newClient = await Client.create({name, last_name, email, password, id_rol});
            res.status(201).json(newClient);
        } catch (error) {
            res.status(500).json({ message: 'Error al crear el cliente', error });
        }
    }

    //update client 
    static update = async(req, res)=>{
        try {
            const {id} = req.params;
            const { name, last_name, email, password, id_rol } = req.body;
            const client = await Client.findByPk(id);
            if(!client){
              return res.status(404).json({message:'Cliente no encontrado'})
            }
            Object.assign(client,{name, last_name, email, password, id_rol});
            await client.save();
            res.json(client);
        } catch (error) {
            res.status(500).json({message: 'Error al actualizar el cliente.', error});
        }
    }
    
    //delete client
    static delete = async(req,res)=>{
        try {
            const {id} = req.params;
            const client = await Client.findByPk(id);
            if (!client) {
                return res.status(404).json({message: 'Cliente no encontrado '});
            }
            await client.destroy();
            res.json({message:'Cliente eliminado correctamente'});
        } catch (error) {
            res.status(500).json({message:'Error al eliminar al cliente',error});
        }
    }

    static auth = async(req,res)=>{
        try {
            const {email, password} = req.body;
            const client = await Client.findOne({where:{email,password}});
            console.log("🚀 ~ auth= ~ cliente:", cliente);
            if(!client){
                return res.status(404).json({message:'Credenciales incorrectas.'});
            }
            res.json(client);
        } catch (error) {
            res.json({ message: 'Error al autenticar el cliente.', error });
        }
    }
}