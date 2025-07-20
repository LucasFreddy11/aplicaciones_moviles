import CartItem from "../models/cart_items.model.js";
import Cart from "../models/cart.model.js";
import Product from "../models/product.model.js";

export class CartItemCtrl {
    // Get all cart items
    static get = async (req, res) => {
        try {
            const cartItems = await CartItem.findAll({
                include: [
                    { model: Cart, attributes: ['id', 'client_id'] },
                    { model: Product, attributes: ['id', 'name', 'price'] }
                ]
            });
            res.json(cartItems);
        } catch (error) {
            res.status(500).json({ message: 'Error retrieving cart items', error });
        }
    };

    // Get cart item by ID
    static getById = async (req, res) => {
        try {
            const { id } = req.params;
            const cartItem = await CartItem.findByPk(id, {
                include: [
                    { model: Cart, attributes: ['id', 'client_id'] },
                    { model: Product, attributes: ['id', 'name', 'price'] }
                ]
            });
            if (!cartItem) {
                return res.status(404).json({ message: 'Cart item not found' });
            }
            res.json(cartItem);
        } catch (error) {
            res.status(500).json({ message: 'Error searching for cart item', error });
        }
    };

    // Create a new cart item
    static create = async (req, res) => {
        try {
            const { cart_id, product_id, quantity } = req.body;
            const newCartItem = await CartItem.create({
                cart_id,
                product_id,
                quantity
            });
            res.status(202).json(newCartItem); // Status 202 for accepted
        } catch (error) {
            res.status(500).json({ message: 'Error creating cart item', error });
        }
    };

    // Update a cart item
    static update = async (req, res) => {
        try {
            const { id } = req.params;
            const { cart_id, product_id, quantity } = req.body;

            // Find the cart item by ID
            const cartItem = await CartItem.findByPk(id);
            if (!cartItem) {
                return res.status(404).json({ message: 'Cart item not found' });
            }

            // Use Object.assign() to update the cart item fields
            Object.assign(cartItem, { cart_id, product_id, quantity });

            // Save the updated cart item
            await cartItem.save();

            res.status(202).json(cartItem); // Status 202 for accepted
        } catch (error) {
            res.status(500).json({ message: 'Error updating the cart item', error });
        }
    };

    // Delete a cart item
    static delete = async (req, res) => {
        try {
            const { id } = req.params;
            const cartItem = await CartItem.findByPk(id);
            if (!cartItem) {
                return res.status(404).json({ message: 'Cart item not found' });
            }
            await cartItem.destroy();
            res.json({ message: 'Cart item deleted successfully' });
        } catch (error) {
            res.status(500).json({ message: 'Error deleting the cart item', error });
        }
    };
}
