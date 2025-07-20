import Product from "../models/product.model.js";
import Category from "../models/category.model.js";

export class ProductCtrl {
    // Get all products
    static get = async (req, res) => {
        try {
            const products = await Product.findAll({
                include: [{ model: Category, attributes: ['id', 'name'] }]
            });
            res.json(products);
        } catch (error) {
            res.status(500).json({ message: 'Error retrieving products', error });
        }
    };

    // Get product by ID
    static getById = async (req, res) => {
        try {
            const { id } = req.params;
            const product = await Product.findByPk(id, {
                include: [{ model: Category, attributes: ['id', 'name'] }]
            });
            if (!product) {
                return res.status(404).json({ message: 'Product not found' });
            }
            res.json(product);
        } catch (error) {
            res.status(500).json({ message: 'Error searching for product', error });
        }
    };

    // Create a new product
    static create = async (req, res) => {
        try {
            const { name, description, price, stock, category_id } = req.body;
            const newProduct = await Product.create({
                name,
                description,
                price,
                stock,
                category_id
            });
            res.status(202).json(newProduct); // Status 202 for accepted
        } catch (error) {
            res.status(500).json({ message: 'Error creating the product', error });
        }
    };

    // Update a product
    static update = async (req, res) => {
        try {
            const { id } = req.params;
            const { name, description, price, stock, category_id } = req.body;

            // Find the product by ID
            const product = await Product.findByPk(id);
            if (!product) {
                return res.status(404).json({ message: 'Product not found' });
            }

            // Use Object.assign() to update the product fields
            Object.assign(product, {
                name,
                description,
                price,
                stock,
                category_id
            });

            // Save the updated product
            await product.save();

            res.status(202).json(product); // Status 202 for accepted
        } catch (error) {
            res.status(500).json({ message: 'Error updating the product', error });
        }
    };

    // Delete a product
    static delete = async (req, res) => {
        try {
            const { id } = req.params;
            const product = await Product.findByPk(id);
            if (!product) {
                return res.status(404).json({ message: 'Product not found' });
            }
            await product.destroy();
            res.json({ message: 'Product deleted successfully' });
        } catch (error) {
            res.status(500).json({ message: 'Error deleting the product', error });
        }
    };
}
