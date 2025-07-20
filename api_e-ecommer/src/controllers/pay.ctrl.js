import PaymentMethod from "../models/pay.model.js";

export class PaymentMethodCtrl {
    // Get all payment methods
    static get = async (req, res) => {
        try {
            const paymentMethods = await PaymentMethod.findAll();
            res.json(paymentMethods);
        } catch (error) {
            res.status(500).json({ message: 'Error retrieving payment methods', error });
        }
    };

    // Get payment method by ID
    static getById = async (req, res) => {
        try {
            const { id } = req.params;
            const paymentMethod = await PaymentMethod.findByPk(id);
            if (!paymentMethod) {
                return res.status(404).json({ message: 'Payment method not found' });
            }
            res.json(paymentMethod);
        } catch (error) {
            res.status(500).json({ message: 'Error searching for payment method', error });
        }
    };

    // Create a new payment method
    static create = async (req, res) => {
        try {
            const { name, provider, config_json, active } = req.body;
            const newPaymentMethod = await PaymentMethod.create({
                name,
                provider,
                config_json,
                active
            });
            res.status(202).json(newPaymentMethod); // Status 202 for accepted
        } catch (error) {
            res.status(500).json({ message: 'Error creating payment method', error });
        }
    };

    // Update a payment method
    static update = async (req, res) => {
        try {
            const { id } = req.params;
            const { name, provider, config_json, active } = req.body;

            // Find the payment method by ID
            const paymentMethod = await PaymentMethod.findByPk(id);
            if (!paymentMethod) {
                return res.status(404).json({ message: 'Payment method not found' });
            }

            // Use Object.assign() to update the payment method fields
            Object.assign(paymentMethod, { name, provider, config_json, active });

            // Save the updated payment method
            await paymentMethod.save();

            res.status(202).json(paymentMethod); // Status 202 for accepted
        } catch (error) {
            res.status(500).json({ message: 'Error updating payment method', error });
        }
    };

    // Delete a payment method
    static delete = async (req, res) => {
        try {
            const { id } = req.params;
            const paymentMethod = await PaymentMethod.findByPk(id);
            if (!paymentMethod) {
                return res.status(404).json({ message: 'Payment method not found' });
            }
            await paymentMethod.destroy();
            res.json({ message: 'Payment method deleted successfully' });
        } catch (error) {
            res.status(500).json({ message: 'Error deleting payment method', error });
        }
    };
}
