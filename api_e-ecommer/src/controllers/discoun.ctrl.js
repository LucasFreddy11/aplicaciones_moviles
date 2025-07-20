import Discount from "../models/discount.model.js";

export class DiscountCtrl {
    // Get all discounts
    static get = async (req, res) => {
        try {
            const discounts = await Discount.findAll();
            res.json(discounts);
        } catch (error) {
            res.status(500).json({ message: 'Error retrieving discounts', error });
        }
    };

    // Get discount by ID
    static getById = async (req, res) => {
        try {
            const { id } = req.params;
            const discount = await Discount.findByPk(id);
            if (!discount) {
                return res.status(404).json({ message: 'Discount not found' });
            }
            res.json(discount);
        } catch (error) {
            res.status(500).json({ message: 'Error searching for discount', error });
        }
    };

    // Create a new discount
    static create = async (req, res) => {
        try {
            const { code, description, pct_off, start_date, end_date, type } = req.body;
            const newDiscount = await Discount.create({
                code,
                description,
                pct_off,
                start_date,
                end_date,
                type,
            });
            res.status(202).json(newDiscount); // Status 202 for accepted
        } catch (error) {
            res.status(500).json({ message: 'Error creating the discount', error });
        }
    };

    // Update a discount
    static update = async (req, res) => {
        try {
            const { id } = req.params;
            const { code, description, pct_off, start_date, end_date, type } = req.body;

            // Find the discount by ID
            const discount = await Discount.findByPk(id);
            if (!discount) {
                return res.status(404).json({ message: 'Discount not found' });
            }

            // Use Object.assign() to update the discount fields
            Object.assign(discount, {code,description,pct_off,start_date,end_date,type,});

            // Save the updated discount
            await discount.save();

            res.status(202).json(discount); // Status 202 for accepted
        } catch (error) {
            res.status(500).json({ message: 'Error updating the discount', error });
        }
    };

    // Delete a discount
    static delete = async (req, res) => {
        try {
            const { id } = req.params;
            const discount = await Discount.findByPk(id);
            if (!discount) {
                return res.status(404).json({ message: 'Discount not found' });
            }
            await discount.destroy();
            res.json({ message: 'Discount deleted successfully' });
        } catch (error) {
            res.status(500).json({ message: 'Error deleting the discount', error });
        }
    };
}
