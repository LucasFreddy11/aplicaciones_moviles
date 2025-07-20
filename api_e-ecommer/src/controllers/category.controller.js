import Category from "../models/category.model.js";

export class CategoryCtrl {
    // Get all categories
    static get = async (req, res) => {
        try {
            const categories = await Category.findAll();
            res.json(categories);
        } catch (error) {
            res.status(500).json({ message: 'Error retrieving categories', error });
        }
    };

    // Get category by ID
    static getById = async (req, res) => {
        try {
            const { id } = req.params;
            const category = await Category.findByPk(id);
            if (!category) {
                return res.status(404).json({ message: 'Category not found' });
            }
            res.json(category);
        } catch (error) {
            res.status(500).json({ message: 'Error searching for category', error });
        }
    };

    // Create a new category
    static create = async (req, res) => {
        try {
            const { name } = req.body;
            const newCategory = await Category.create({ name });
            res.status(202).json(newCategory); // Status 202 for accepted
        } catch (error) {
            res.status(500).json({ message: 'Error creating the category', error });
        }
    };

    // Update a category
    static update = async (req, res) => {
        try {
            const { id } = req.params;
            const { name } = req.body;

            // Find the category by ID
            const category = await Category.findByPk(id);
            if (!category) {
                return res.status(404).json({ message: 'Category not found' });
            }

            Object.assign(category, { name });
            await category.save();

            res.status(202).json(category); 
        } catch (error) {
            res.status(500).json({ message: 'Error updating the category', error });
        }
    };

    // Delete a category
    static delete = async (req, res) => {
        try {
            const { id } = req.params;
            const category = await Category.findByPk(id);
            if (!category) {
                return res.status(404).json({ message: 'Category not found' });
            }
            await category.destroy();
            res.json({ message: 'Category deleted successfully' });
        } catch (error) {
            res.status(500).json({ message: 'Error deleting the category', error });
        }
    };
}
