import Order from "../models/order.model.js";
import Client from "../models/client.model.js";
import PaymentMethod from "../models/pay.model.js";
import Address from "../models/addresses.model.js";

export class OrderCtrl {
    // Get all orders
    static get = async (req, res) => {
        try {
            const orders = await Order.findAll({
                include: [
                    { model: Client, attributes: ['id', 'first_name', 'last_name'] },
                    { model: PaymentMethod, attributes: ['id', 'name'] },
                    { model: Address, attributes: ['id', 'city', 'country'] }
                ]
            });
            res.json(orders);
        } catch (error) {
            res.status(500).json({ message: 'Error retrieving orders', error });
        }
    };

    // Get order by ID
    static getById = async (req, res) => {
        try {
            const { id } = req.params;
            const order = await Order.findByPk(id, {
                include: [
                    { model: Client, attributes: ['id', 'first_name', 'last_name'] },
                    { model: PaymentMethod, attributes: ['id', 'name'] },
                    { model: Address, attributes: ['id', 'city', 'country'] }
                ]
            });
            if (!order) {
                return res.status(404).json({ message: 'Order not found' });
            }
            res.json(order);
        } catch (error) {
            res.status(500).json({ message: 'Error searching for order', error });
        }
    };

    // Create a new order
    static create = async (req, res) => {
        try {
            const { client_id, payment_method_id, shipping_address_id, total_amount } = req.body;
            const newOrder = await Order.create({
                client_id,
                payment_method_id,
                shipping_address_id,
                total_amount
            });
            res.status(202).json(newOrder); // Status 202 for accepted
        } catch (error) {
            res.status(500).json({ message: 'Error creating the order', error });
        }
    };

    // Update an order
    static update = async (req, res) => {
        try {
            const { id } = req.params;
            const { client_id, payment_method_id, shipping_address_id, total_amount, status } = req.body;

            // Find the order by ID
            const order = await Order.findByPk(id);
            if (!order) {
                return res.status(404).json({ message: 'Order not found' });
            }

            // Use Object.assign() to update the order fields
            Object.assign(order, { client_id, payment_method_id, shipping_address_id, total_amount, status });

            // Save the updated order
            await order.save();

            res.status(202).json(order); // Status 202 for accepted
        } catch (error) {
            res.status(500).json({ message: 'Error updating the order', error });
        }
    };

    // Delete an order
    static delete = async (req, res) => {
        try {
            const { id } = req.params;
            const order = await Order.findByPk(id);
            if (!order) {
                return res.status(404).json({ message: 'Order not found' });
            }
            await order.destroy();
            res.json({ message: 'Order deleted successfully' });
        } catch (error) {
            res.status(500).json({ message: 'Error deleting the order', error });
        }
    };
}
