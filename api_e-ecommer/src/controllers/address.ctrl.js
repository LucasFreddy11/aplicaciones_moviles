import Address from "../models/address.model.js";
import Client from "../models/client.model.js";

export class AddressCtrl {
    // Get all addresses
    static get = async (req, res) => {
        try {
            const addresses = await Address.findAll({
                include: [{ model: Client, attributes: ['id', 'first_name', 'last_name'] }]
            });
            res.json(addresses);
        } catch (error) {
            res.status(500).json({ message: 'Error retrieving addresses', error });
        }
    };

    // Get address by ID
    static getById = async (req, res) => {
        try {
            const { id } = req.params;
            const address = await Address.findByPk(id, {
                include: [{ model: Client, attributes: ['id', 'first_name', 'last_name'] }]
            });
            if (!address) {
                return res.status(404).json({ message: 'Address not found' });
            }
            res.json(address);
        } catch (error) {
            res.status(500).json({ message: 'Error searching for address', error });
        }
    };

    // Create a new address
    static create = async (req, res) => {
        try {
            const { client_id, type, city, state, country, postal_code } = req.body;
            const newAddress = await Address.create({
                client_id,
                type,
                city,
                state,
                country,
                postal_code
            });
            res.status(202).json(newAddress); // Status 202 for accepted
        } catch (error) {
            res.status(500).json({ message: 'Error creating the address', error });
        }
    };

    // Update an address
    static update = async (req, res) => {
        try {
            const { id } = req.params;
            const { client_id, type, city, state, country, postal_code } = req.body;

            // Find the address by ID
            const address = await Address.findByPk(id);
            if (!address) {
                return res.status(404).json({ message: 'Address not found' });
            }

            // Use Object.assign() to update the address fields
            Object.assign(address, {
                client_id,
                type,
                city,
                state,
                country,
                postal_code
            });

            // Save the updated address
            await address.save();

            res.status(202).json(address); // Status 202 for accepted
        } catch (error) {
            res.status(500).json({ message: 'Error updating the address', error });
        }
    };

    // Delete an address
    static delete = async (req, res) => {
        try {
            const { id } = req.params;
            const address = await Address.findByPk(id);
            if (!address) {
                return res.status(404).json({ message: 'Address not found' });
            }
            await address.destroy();
            res.json({ message: 'Address deleted successfully' });
        } catch (error) {
            res.status(500).json({ message: 'Error deleting the address', error });
        }
    };
}
