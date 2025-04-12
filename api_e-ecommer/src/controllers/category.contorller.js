import Category from '../models/category.model.js'

export class CategoryController {

    //Get all categories
    static get = async (req, res) => {
        try {
            const categories = await Category.findAll();
            res.json(categories);
        } catch (error) {
            res.status(500).json({ message: 'Error al obtener las categorías', error });
        }
    }

    //get categori by id
    static getById = async (req, res) => {
        try {
            const { id } = req.params;
            const category = await Category.findByPk(id);
            if (!category) {
                return res.status(404).json({ message: 'Categoria no econtrada' });
            }
            res.json(category);
        } catch (error) {
            res.status(500).json({ message: 'Error al buscar la categoria', error });
        }
    }

    //Create new Category 
    static create = async (req, res) => {
        try {
            const { name } = req.body;
            const newCategory = await Category.create({ name });
            res.status(201).json(newCategory);
        } catch (error) {
            res.status(500).json({ message: 'Error al crear la categoria' });
        }
    }

    //Update category
    static update = async (req, res) => {
        try {
            const { id } = req.params;
            const { name } = req.body;
            const category = await Category.findByPk(id);
            if (!category) {
                res.status(404).json({ message: 'Categoria no encontrada' })
            }
            category.name = name;
            await category.save()
            res.json(category);
        } catch (error) {
            res.status(500).json({ message: 'Error al actualizar la categoría.', error });
        }
    }

    //Delete a category 
    static delete = async (req,res)=>{
        try {
            const {id} = req.params;
            const category = await Category.findByPk(id);
            if (!category) {
                return res.status(404).json({message: 'Categoria no encontrada'});
            }
            await category.destroy();
            res.json({message: 'Categoria eliminada correctamente'});
        } catch (error) {
            res.json(500).json({message:'Error al eliminar la categoría', error})
        }
    }
}