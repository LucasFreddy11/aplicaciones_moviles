import Client from "../models/client.model.js";
import Role from "../models/role.model.js";

export class ClientCtrl {
    // Get all clients
    static get = async (req, res) => {
        try {
            const clients = await Client.findAll({
                include: [{ model: Role, attributes: ['id', 'name'] }]
            });
            res.json(clients);
        } catch (error) {
            res.status(500).json({ message: 'Error retrieving clients', error });
        }
    };

    // Get client by ID
    static getById = async (req, res) => {
        try {
            const { id } = req.params;
            const client = await Client.findByPk(id, {
                include: [{ model: Role, attributes: ['id', 'name'] }]
            });
            if (!client) {
                return res.status(404).json({ message: 'Client not found' });
            }
            res.json(client);
        } catch (error) {
            res.status(500).json({ message: 'Error searching for client', error });
        }
    };

    // Create a new client
    static create = async (req, res) => {
        try {
            const { first_name, last_name, email, password, role_id } = req.body;
            const newClient = await Client.create({
                first_name,
                last_name,
                email,
                password,
                role_id
            });
            res.status(202).json(newClient); // Status 202 for accepted
        } catch (error) {
            res.status(500).json({ message: 'Error creating the client', error });
        }
    };

    // Update a client
    static update = async (req, res) => {
        try {
            const { id } = req.params;
            const { first_name, last_name, email, password, role_id } = req.body;

            // Find the client by ID
            const client = await Client.findByPk(id);
            if (!client) {
                return res.status(404).json({ message: 'Client not found' });
            }

            // Use Object.assign() to update the client fields
            Object.assign(client, {
                first_name,
                last_name,
                email,
                password,
                role_id,
            });

            // Save the updated client
            await client.save();

            res.status(202).json(client); // Status 202 for accepted
        } catch (error) {
            res.status(500).json({ message: 'Error updating the client', error });
        }
    };

    // Delete a client
    static delete = async (req, res) => {
        try {
            const { id } = req.params;
            const client = await Client.findByPk(id);
            if (!client) {
                return res.status(404).json({ message: 'Client not found' });
            }
            await client.destroy();
            res.json({ message: 'Client deleted successfully' });
        } catch (error) {
            res.status(500).json({ message: 'Error deleting the client', error });
        }
    };

    // Authenticate client
    static auth = async (req, res) => {
        try {
            const { email, password } = req.body;
            const client = await Client.findOne({ where: { email, password } });

            if (!client) {
                return res.status(404).json({ message: 'Invalid credentials' });
            }
            res.json(client);
        } catch (error) {
            res.status(500).json({ message: 'Error authenticating client', error });
        }
    };
}
