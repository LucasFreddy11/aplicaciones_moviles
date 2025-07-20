import MenuItem from "../models/menu_items.model.js";

export class MenuItemCtrl {
    // Get all menu items
    static get = async (req, res) => {
        try {
            const menuItems = await MenuItem.findAll();
            res.json(menuItems);
        } catch (error) {
            res.status(500).json({ message: 'Error retrieving menu items', error });
        }
    };

    // Get menu item by ID
    static getById = async (req, res) => {
        try {
            const { id } = req.params;
            const menuItem = await MenuItem.findByPk(id);
            if (!menuItem) {
                return res.status(404).json({ message: 'Menu item not found' });
            }
            res.json(menuItem);
        } catch (error) {
            res.status(500).json({ message: 'Error searching for menu item', error });
        }
    };

    // Create a new menu item
    static create = async (req, res) => {
        try {
            const { name, label, path, icon, parent_id, display_order, active } = req.body;
            const newMenuItem = await MenuItem.create({
                name,
                label,
                path,
                icon,
                parent_id,
                display_order,
                active
            });
            res.status(202).json(newMenuItem); // Status 202 for accepted
        } catch (error) {
            res.status(500).json({ message: 'Error creating menu item', error });
        }
    };

    // Update a menu item
    static update = async (req, res) => {
        try {
            const { id } = req.params;
            const { name, label, path, icon, parent_id, display_order, active } = req.body;

            // Find the menu item by ID
            const menuItem = await MenuItem.findByPk(id);
            if (!menuItem) {
                return res.status(404).json({ message: 'Menu item not found' });
            }

            // Use Object.assign() to update the menu item fields
            Object.assign(menuItem, {
                name,
                label,
                path,
                icon,
                parent_id,
                display_order,
                active
            });

            // Save the updated menu item
            await menuItem.save();

            res.status(202).json(menuItem); // Status 202 for accepted
        } catch (error) {
            res.status(500).json({ message: 'Error updating the menu item', error });
        }
    };

    // Delete a menu item
    static delete = async (req, res) => {
        try {
            const { id } = req.params;
            const menuItem = await MenuItem.findByPk(id);
            if (!menuItem) {
                return res.status(404).json({ message: 'Menu item not found' });
            }
            await menuItem.destroy();
            res.json({ message: 'Menu item deleted successfully' });
        } catch (error) {
            res.status(500).json({ message: 'Error deleting the menu item', error });
        }
    };
}
