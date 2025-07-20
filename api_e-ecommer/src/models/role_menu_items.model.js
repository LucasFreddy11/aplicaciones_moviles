import { DataTypes } from "sequelize";
import { psql } from "../config/db.js";
import Role from "./role.model.js";
import MenuItem from "./menu_items.model.js";

const RoleMenuItem = psql.define(
    "role_menu_items",
    {
        role_id: {
            type: DataTypes.BIGINT,
            allowNull: false,
            references: {
                model: Role,
                key: "id",
            },
        },
        menu_item_id: {
            type: DataTypes.BIGINT,
            allowNull: false,
            references: {
                model: MenuItem,
                key: "id",
            },
        },
    },
    {
        tableName: "role_menu_items",
        timestamps: false,
        primaryKey: false,
    }
);

// Asociaciones
RoleMenuItem.belongsTo(Role, { foreignKey: "role_id" });
RoleMenuItem.belongsTo(MenuItem, { foreignKey: "menu_item_id" });

export default RoleMenuItem;
