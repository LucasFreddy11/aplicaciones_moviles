import DiscountCategory from "../models/discount_categories.js";
import Discount from "../models/discount.model.js";
import Category from "../models/category.model.js";

export class DiscountCategoryCtrl {
    // Get all discount-category relationships
    static get = async (req, res) => {
        try {
            const discountCategories = await DiscountCategory.findAll({
                include: [
                    { model: Discount, attributes: ['id', 'code', 'pct_off'] },
                    { model: Category, attributes: ['id', 'name'] }
                ]
            });
            res.json(discountCategories);
        } catch (error) {
            res.status(500).json({ message: 'Error retrieving discount-category relationships', error });
        }
    };

    // Get discount-category relationship by ID
    static getById = async (req, res) => {
        try {
            const { id } = req.params;
            const discountCategory = await DiscountCategory.findByPk(id, {
                include: [
                    { model: Discount, attributes: ['id', 'code', 'pct_off'] },
                    { model: Category, attributes: ['id', 'name'] }
                ]
            });
            if (!discountCategory) {
                return res.status(404).json({ message: 'Discount-category relationship not found' });
            }
            res.json(discountCategory);
        } catch (error) {
            res.status(500).json({ message: 'Error searching for discount-category relationship', error });
        }
    };

    // Create a new discount-category relationship
    static create = async (req, res) => {
        try {
            const { discount_id, category_id } = req.body;
            const newDiscountCategory = await DiscountCategory.create({
                discount_id,
                category_id
            });
            res.status(202).json(newDiscountCategory); // Status 202 for accepted
        } catch (error) {
            res.status(500).json({ message: 'Error creating discount-category relationship', error });
        }
    };

    // Delete a discount-category relationship
    static delete = async (req, res) => {
        try {
            const { id } = req.params;
            const discountCategory = await DiscountCategory.findByPk(id);
            if (!discountCategory) {
                return res.status(404).json({ message: 'Discount-category relationship not found' });
            }
            await discountCategory.destroy();
            res.json({ message: 'Discount-category relationship deleted successfully' });
        } catch (error) {
            res.status(500).json({ message: 'Error deleting discount-category relationship', error });
        }
    };
}
