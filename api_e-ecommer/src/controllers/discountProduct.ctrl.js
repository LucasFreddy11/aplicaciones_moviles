import DiscountProduct from "../models/product_discount.model.js";
import Discount from "../models/discount.model.js";
import Product from "../models/product.model.js";

export class DiscountProductCtrl{
    // Get all discount-product relationships
    static get = async (req, res) => {
        try {
            const discountProducts = await DiscountProduct.findAll({
                include: [
                    { model: Discount, attributes: ['id', 'code', 'pct_off'] },
                    { model: Product, attributes: ['id', 'name', 'price'] }
                ]
            });
            res.json(discountProducts);
        } catch (error) {
            res.status(500).json({ message: 'Error retrieving discount-product relationships', error });
        }
    };

    // Get discount-product relationship by ID
    static getById = async (req, res) => {
        try {
            const { id } = req.params;
            const discountProduct = await DiscountProduct.findByPk(id, {
                include: [
                    { model: Discount, attributes: ['id', 'code', 'pct_off'] },
                    { model: Product, attributes: ['id', 'name', 'price'] }
                ]
            });
            if (!discountProduct) {
                return res.status(404).json({ message: 'Discount-product relationship not found' });
            }
            res.json(discountProduct);
        } catch (error) {
            res.status(500).json({ message: 'Error searching for discount-product relationship', error });
        }
    };

    // Create a new discount-product relationship
    static create = async (req, res) => {
        try {
            const { discount_id, product_id } = req.body;
            const newDiscountProduct = await DiscountProduct.create({
                discount_id,
                product_id
            });
            res.status(202).json(newDiscountProduct); // Status 202 for accepted
        } catch (error) {
            res.status(500).json({ message: 'Error creating discount-product relationship', error });
        }
    };

    // Delete a discount-product relationship
    static delete = async (req, res) => {
        try {
            const { id } = req.params;
            const discountProduct = await DiscountProduct.findByPk(id);
            if (!discountProduct) {
                return res.status(404).json({ message: 'Discount-product relationship not found' });
            }
            await discountProduct.destroy();
            res.json({ message: 'Discount-product relationship deleted successfully' });
        } catch (error) {
            res.status(500).json({ message: 'Error deleting discount-product relationship', error });
        }
    };
}
