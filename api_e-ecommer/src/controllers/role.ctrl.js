import Role from "../models/role.model.js";

export class RoleCtrl {
    // Get all roles
    static get = async (req, res) => {
        try {
            const roles = await Role.findAll();
            res.json(roles);
        } catch (error) {
            res.status(500).json({ message: 'Error retrieving roles', error });
        }
    };

    // Get role by ID
    static getById = async (req, res) => {
        try {
            const { id } = req.params;
            const role = await Role.findByPk(id);
            if (!role) {
                return res.status(404).json({ message: 'Role not found' });
            }
            res.json(role);
        } catch (error) {
            res.status(500).json({ message: 'Error searching for role', error });
        }
    };

    // Create a new role
    static create = async (req, res) => {
        try {
            const { name } = req.body;
            const newRole = await Role.create({ name });
            res.status(201).json(newRole);
        } catch (error) {
            res.status(500).json({ message: 'Error creating the role', error });
        }
    };

    // Update role
    static update = async (req, res) => {
        try {
            const { id } = req.params;
            const { name } = req.body;
            const role = await Role.findByPk(id);
            if (!role) {
                return res.status(404).json({ message: 'Role not found' });
            }
            role.name = name;
            await role.save();
            res.json(role);
        } catch (error) {
            res.status(500).json({ message: 'Error updating the role', error });
        }
    };

    // Delete role
    static delete = async (req, res) => {
        try {
            const { id } = req.params;
            const role = await Role.findByPk(id);
            if (!role) {
                return res.status(404).json({ message: 'Role not found' });
            }
            await role.destroy();
            res.json({ message: 'Role deleted successfully' });
        } catch (error) {
            res.status(500).json({ message: 'Error deleting the role', error });
        }
    };
}
