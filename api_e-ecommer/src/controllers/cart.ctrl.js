import Cart from "../models/cart.model.js";
import Client from "../models/client.model.js";

export class CartCtrl {
    // Get all carts
    static get = async (req, res) => {
        try {
            const carts = await Cart.findAll({
                include: [{ model: Client, attributes: ['id', 'first_name', 'last_name'] }]
            });
            res.json(carts);
        } catch (error) {
            res.status(500).json({ message: 'Error retrieving carts', error });
        }
    };

    // Get cart by ID
    static getById = async (req, res) => {
        try {
            const { id } = req.params;
            const cart = await Cart.findByPk(id, {
                include: [{ model: Client, attributes: ['id', 'first_name', 'last_name'] }]
            });
            if (!cart) {
                return res.status(404).json({ message: 'Cart not found' });
            }
            res.json(cart);
        } catch (error) {
            res.status(500).json({ message: 'Error searching for cart', error });
        }
    };

    // Create a new cart
    static create = async (req, res) => {
        try {
            const { client_id } = req.body;
            const newCart = await Cart.create({ client_id });
            res.status(202).json(newCart); // Status 202 for accepted
        } catch (error) {
            res.status(500).json({ message: 'Error creating the cart', error });
        }
    };

    // Update a cart
    static update = async (req, res) => {
        try {
            const { id } = req.params;
            const { client_id } = req.body;

            // Find the cart by ID
            const cart = await Cart.findByPk(id);
            if (!cart) {
                return res.status(404).json({ message: 'Cart not found' });
            }

            // Use Object.assign() to update the cart fields
            Object.assign(cart, { client_id });

            // Save the updated cart
            await cart.save();

            res.status(202).json(cart); // Status 202 for accepted
        } catch (error) {
            res.status(500).json({ message: 'Error updating the cart', error });
        }
    };

    // Delete a cart
    static delete = async (req, res) => {
        try {
            const { id } = req.params;
            const cart = await Cart.findByPk(id);
            if (!cart) {
                return res.status(404).json({ message: 'Cart not found' });
            }
            await cart.destroy();
            res.json({ message: 'Cart deleted successfully' });
        } catch (error) {
            res.status(500).json({ message: 'Error deleting the cart', error });
        }
    };
}
