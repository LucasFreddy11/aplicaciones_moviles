import CartItem from "../models/cart_items.model.js";
import Cart from "../models/cart.model.js";
import Product from "../models/product.model.js";

export class CartItemCtrl {
    static get = async (req, res) => {
        try {
            const cartItems = await CartItem.findAll({
                include: [
                    { model: Cart, as: 'cart', attributes: ['id', 'client_id'] },
                    { model: Product, as: 'product', attributes: ['id', 'name', 'price'] }
                ]
            });
            res.json(cartItems);
        } catch (error) {
            res.status(500).json({ message: 'Error retrieving cart items', error });
        }
    };

    static getById = async (req, res) => {
        try {
            const { id } = req.params;
            const cartItem = await CartItem.findByPk(id, {
                include: [
                    { model: Cart, as: 'cart', attributes: ['id', 'client_id'] },
                    { model: Product, as: 'product', attributes: ['id', 'name', 'price'] }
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

    static create = async (req, res) => {
        try {
            const { cart_id, product_id, quantity } = req.body;
            const newCartItem = await CartItem.create({
                cart_id,
                product_id,
                quantity
            });
            res.status(202).json(newCartItem);
        } catch (error) {
            res.status(500).json({ message: 'Error creating cart item', error });
        }
    };

    static update = async (req, res) => {
        try {
            const { id } = req.params;
            const { cart_id, product_id, quantity } = req.body;

            const cartItem = await CartItem.findByPk(id);
            if (!cartItem) {
                return res.status(404).json({ message: 'Cart item not found' });
            }

            Object.assign(cartItem, { cart_id, product_id, quantity });

            await cartItem.save();

            res.status(202).json(cartItem);
        } catch (error) {
            res.status(500).json({ message: 'Error updating the cart item', error });
        }
    };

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