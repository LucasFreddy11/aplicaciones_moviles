import OrderItem from "../models/order_items.model.js";
import Order from "../models/order.model.js";
import Product from "../models/product.model.js";
import Discount from "../models/discount.model.js";

export class OrderItemCtrl {
    // Get all order items
    static get = async (req, res) => {
        try {
            const orderItems = await OrderItem.findAll({
                include: [
                    { model: Order, attributes: ['id', 'client_id'] },
                    { model: Product, attributes: ['id', 'name', 'price'] },
                    { model: Discount, attributes: ['id', 'code', 'pct_off'] }
                ]
            });
            res.json(orderItems);
        } catch (error) {
            res.status(500).json({ message: 'Error retrieving order items', error });
        }
    };

    // Get order item by ID
    static getById = async (req, res) => {
        try {
            const { id } = req.params;
            const orderItem = await OrderItem.findByPk(id, {
                include: [
                    { model: Order, attributes: ['id', 'client_id'] },
                    { model: Product, attributes: ['id', 'name', 'price'] },
                    { model: Discount, attributes: ['id', 'code', 'pct_off'] }
                ]
            });
            if (!orderItem) {
                return res.status(404).json({ message: 'Order item not found' });
            }
            res.json(orderItem);
        } catch (error) {
            res.status(500).json({ message: 'Error searching for order item', error });
        }
    };

    // Create a new order item
    static create = async (req, res) => {
        try {
            const { order_id, product_id, quantity, unit_price, discount_id } = req.body;
            const newOrderItem = await OrderItem.create({
                order_id,
                product_id,
                quantity,
                unit_price,
                discount_id
            });
            res.status(202).json(newOrderItem); // Status 202 for accepted
        } catch (error) {
            res.status(500).json({ message: 'Error creating order item', error });
        }
    };

    // Update an order item
    static update = async (req, res) => {
        try {
            const { id } = req.params;
            const { order_id, product_id, quantity, unit_price, discount_id } = req.body;

            // Find the order item by ID
            const orderItem = await OrderItem.findByPk(id);
            if (!orderItem) {
                return res.status(404).json({ message: 'Order item not found' });
            }

            // Use Object.assign() to update the order item fields
            Object.assign(orderItem, { order_id, product_id, quantity, unit_price, discount_id });

            // Save the updated order item
            await orderItem.save();

            res.status(202).json(orderItem); // Status 202 for accepted
        } catch (error) {
            res.status(500).json({ message: 'Error updating order item', error });
        }
    };

    // Delete an order item
    static delete = async (req, res) => {
        try {
            const { id } = req.params;
            const orderItem = await OrderItem.findByPk(id);
            if (!orderItem) {
                return res.status(404).json({ message: 'Order item not found' });
            }
            await orderItem.destroy();
            res.json({ message: 'Order item deleted successfully' });
        } catch (error) {
            res.status(500).json({ message: 'Error deleting order item', error });
        }
    };
}
