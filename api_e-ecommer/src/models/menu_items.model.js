import { DataTypes } from "sequelize";
import { psql } from "../config/db.js";

const MenuItem = psql.define(
    "menu_items",
    {
        id: {
            type: DataTypes.BIGINT,
            primaryKey: true,
            autoIncrement: true,
        },
        name: {
            type: DataTypes.STRING(50),
            allowNull: false,
            unique: true,
        },
        label: {
            type: DataTypes.STRING(100),
            allowNull: false,
        },
        path: {
            type: DataTypes.STRING(200),
            allowNull: false,
        },
        icon: {
            type: DataTypes.STRING(50),
            allowNull: true,
        },
        parent_id: {
            type: DataTypes.BIGINT,
            allowNull: true,
            references: {
                model: "menu_items",
                key: "id",
            },
        },
        display_order: {
            type: DataTypes.INTEGER,
            allowNull: false,
            defaultValue: 0,
        },
        active: {
            type: DataTypes.BOOLEAN,
            allowNull: false,
            defaultValue: true,
        },
    },
    {
        tableName: "menu_items",
        timestamps: false,
    }
);

export default MenuItem;
