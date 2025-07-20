import ProductImage from "../models/product_images.model.js";
import Product from "../models/product.model.js";

export class ProductImageCtrl {
    // Get all product images
    static get = async (req, res) => {
        try {
            const productImages = await ProductImage.findAll({
                include: [{ model: Product, attributes: ['id', 'name'] }]
            });
            res.json(productImages);
        } catch (error) {
            res.status(500).json({ message: 'Error retrieving product images', error });
        }
    };

    // Get product image by ID
    static getById = async (req, res) => {
        try {
            const { id } = req.params;
            const productImage = await ProductImage.findByPk(id, {
                include: [{ model: Product, attributes: ['id', 'name'] }]
            });
            if (!productImage) {
                return res.status(404).json({ message: 'Product image not found' });
            }
            res.json(productImage);
        } catch (error) {
            res.status(500).json({ message: 'Error searching for product image', error });
        }
    };

    // Create a new product image
    static create = async (req, res) => {
        try {
            const { product_id, file_path, alt_text, is_primary } = req.body;
            const newProductImage = await ProductImage.create({
                product_id,
                file_path,
                alt_text,
                is_primary
            });
            res.status(202).json(newProductImage); // Status 202 for accepted
        } catch (error) {
            res.status(500).json({ message: 'Error creating product image', error });
        }
    };

    // Update product image
    static update = async (req, res) => {
        try {
            const { id } = req.params;
            const { product_id, file_path, alt_text, is_primary } = req.body;

            // Find the product image by ID
            const productImage = await ProductImage.findByPk(id);
            if (!productImage) {
                return res.status(404).json({ message: 'Product image not found' });
            }

            // Use Object.assign() to update the product image fields
            Object.assign(productImage, {
                product_id,
                file_path,
                alt_text,
                is_primary,
            });

            // Save the updated product image
            await productImage.save();

            res.status(202).json(productImage); // Status 202 for accepted
        } catch (error) {
            res.status(500).json({ message: 'Error updating product image', error });
        }
    };

    // Delete a product image
    static delete = async (req, res) => {
        try {
            const { id } = req.params;
            const productImage = await ProductImage.findByPk(id);
            if (!productImage) {
                return res.status(404).json({ message: 'Product image not found' });
            }
            await productImage.destroy();
            res.json({ message: 'Product image deleted successfully' });
        } catch (error) {
            res.status(500).json({ message: 'Error deleting product image', error });
        }
    };
}
