import RoleMenuItem from "../models/role_menu_items.model.js";
import Role from "../models/role.model.js";
import MenuItem from "../models/menu_items.model.js";

export class RoleMenuItemCtrl {
    static get = async (req, res) => {
        try {
            const items = await RoleMenuItem.findAll({
                include: [
                    { model: Role, attributes: ['id', 'name'] },
                    { model: MenuItem, attributes: ['id', 'label', 'path'] }
                ]
            });
            res.json(items);
        } catch (error) {
            res.status(500).json({ message: 'Error retrieving role-menu items', error });
        }
    };

    static getById = async (req, res) => {
        try {
            const { id } = req.params;
            const item = await RoleMenuItem.findByPk(id, {
                include: [
                    { model: Role, attributes: ['id', 'name'] },
                    { model: MenuItem, attributes: ['id', 'label', 'path'] }
                ]
            });
            if (!item) {
                return res.status(404).json({ message: 'Role-menu item not found' });
            }
            res.json(item);
        } catch (error) {
            res.status(500).json({ message: 'Error searching role-menu item', error });
        }
    };

    static create = async (req, res) => {
        try {
            const { role_id, menu_item_id } = req.body;
            const exists = await RoleMenuItem.findOne({ where: { role_id, menu_item_id } });
            if (exists) {
                return res.status(409).json({ message: 'Relationship already exists' });
            }
            const newItem = await RoleMenuItem.create({ role_id, menu_item_id });
            res.status(202).json(newItem);
        } catch (error) {
            res.status(500).json({ message: 'Error creating role-menu item', error });
        }
    };

    static delete = async (req, res) => {
        try {
            const { id } = req.params;
            const item = await RoleMenuItem.findByPk(id);
            if (!item) {
                return res.status(404).json({ message: 'Role-menu item not found' });
            }
            await item.destroy();
            res.json({ message: 'Role-menu item deleted successfully' });
        } catch (error) {
            res.status(500).json({ message: 'Error deleting role-menu item', error });
        }
    };
}
