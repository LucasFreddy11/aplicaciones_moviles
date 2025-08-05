import ProductImage from "../models/product_images.model.js";
import Product from "../models/product.model.js";

export class ProductImageCtrl {
    // Obtener todas las imágenes de productos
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

    // Obtener una imagen de producto por ID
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

    // Crear una nueva imagen para el producto
    static create = async (req, res) => {
        try {
            const { product_id, file_path, alt_text, is_primary } = req.body;

            // Crear una nueva imagen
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

    // Actualizar una imagen de producto
    static update = async (req, res) => {
        try {
            const { id } = req.params;
            const { product_id, file_path, alt_text, is_primary } = req.body;

            // Buscar la imagen de producto por ID
            const productImage = await ProductImage.findByPk(id);
            if (!productImage) {
                return res.status(404).json({ message: 'Product image not found' });
            }

            // Actualizar los campos de la imagen de producto
            Object.assign(productImage, {
                product_id,
                file_path,
                alt_text,
                is_primary,
            });

            // Guardar la imagen de producto actualizada
            await productImage.save();

            res.status(202).json(productImage); // Status 202 for accepted
        } catch (error) {
            res.status(500).json({ message: 'Error updating product image', error });
        }
    };

    // Eliminar una imagen de producto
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
