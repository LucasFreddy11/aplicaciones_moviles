import { DataTypes } from "sequelize";
import { psql } from "../config/db.js";
import Cart from "./cart.model.js";
import Product from "./pay.model.js";

const CartItem = psql.define(
    "cart_items",
    {
        id: {
            type: DataTypes.BIGINT,
            primaryKey: true,
            autoIncrement: true,
        },
        cart_id: {
            type: DataTypes.BIGINT,
            allowNull: false,
            references: {
                model: Cart,
                key: "id",
            },
        },
        product_id: {
            type: DataTypes.BIGINT,
            allowNull: false,
            references: {
                model: Product,
                key: "id",
            },
        },
        quantity: {
            type: DataTypes.INTEGER,
            allowNull: false,
            validate: {
                min: 1,
            },
        },
        added_at: {
            type: DataTypes.DATE,
            allowNull: false,
            defaultValue: DataTypes.NOW,
        },
    },
    {
        tableName: "cart_items",
        timestamps: false,
    }
);

// Asociación
CartItem.belongsTo(Cart, { foreignKey: "cart_id" });
CartItem.belongsTo(Product, { foreignKey: "product_id" });

export default CartItem;
