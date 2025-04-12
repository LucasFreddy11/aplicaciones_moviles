import Rol from '../models/rol.model.js'

export class RolController {

    static get = async (req, res) => {
        try {
            const roles = await Rol.findAll();
            res.json(roles)
        } catch (error) {
            res.status(500).json({ message: 'Error al obtener los roles', error })
        }
    };

    //get role by ID
    static getById = async (req, res) => {
        try {
            const { id } = req.params;
            const rol = await Rol.findByPk(id);
            if (!rol) {
                return res.status(404).json({ message: 'Rol no encontrado' });
            }
            res.json(rol);
        } catch (error) {
            res.status(500).json({ message: 'Erro al buscar el rol', error })
        }
    };

    //Create new rol
    static create = async (req, res) => {
        try {
            const { name } = req.body;
            const newRol = await Rol.create({ name });
            res.status(201).json(newRol);
        } catch (error) {
            res.status(500).json({ message: 'Error al crear el rol ', error });
        }
    };

    // update rol existen
    static update = async (req, res) => {
        try {
            const { id } = req.params;
            const { name } = req.body;
            const rol = await Rol.findByPk(id);
            if (!rol) {
                return res.status(404).json({ message: 'Rol no encontrado' });
            }
            rol.name = name;
            await rol.save();
            res.json(rol);
        } catch (error) {
            res.status(500).json({ message: 'Error al actualizar el rol', error });
        }
    }

    //Delete rol
    static delete = async (req, res) => {
        try {
            const { id } = req.params;
            const rol = await Rol.findByPk(id);
            if (!rol) {
                return res.status(404).json({ message: 'Rol no encontradio' });
            }
            await rol.destroy();
            res.json({ message: 'Rol eliminado correctamente' });
        } catch (error) {
            return res.status(500).json({ message: 'Error al eliminar el rol', error });
        }
    };

}