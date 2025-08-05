import Order from "../models/order.model.js";
import Client from "../models/client.model.js";
import PaymentMethod from "../models/pay.model.js";
import Address from "../models/addresses.model.js";

export class OrderCtrl {
    static get = async (req, res) => {
        try {
            const orders = await Order.findAll({
                include: [
                    { model: Client, attributes: ['id', 'first_name', 'last_name'] },
                    { model: PaymentMethod, attributes: ['id', 'name'] },
                    { model: Address, attributes: ['id', 'city'] }
                ]
            });
            res.json(orders);
        } catch (error) {
            res.status(500).json({ message: 'Error retrieving orders', error });
        }
    };

    static getById = async (req, res) => {
        try {
            const { id } = req.params;
            const order = await Order.findByPk(id, {
                include: [
                    { model: Client, attributes: ['id', 'first_name', 'last_name'] },
                    { model: PaymentMethod, attributes: ['id', 'name'] },
                    { model: Address, attributes: ['id', 'city'] }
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

    static create = async (req, res) => {
        try {
            const { client_id, payment_method_id, shipping_address_id, total_amount } = req.body;
            const newOrder = await Order.create({
                client_id,
                payment_method_id,
                shipping_address_id,
                total_amount
            });
            res.status(202).json(newOrder);
        } catch (error) {
            res.status(500).json({ message: 'Error creating the order', error });
        }
    };

    static update = async (req, res) => {
        try {
            const { id } = req.params;
            const { client_id, payment_method_id, shipping_address_id, total_amount, status } = req.body;

            const order = await Order.findByPk(id);
            if (!order) {
                return res.status(404).json({ message: 'Order not found' });
            }

            Object.assign(order, { client_id, payment_method_id, shipping_address_id, total_amount, status });

            await order.save();

            res.status(202).json(order);
        } catch (error) {
            res.status(500).json({ message: 'Error updating the order', error });
        }
    };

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