import { DataTypes } from "sequelize";
import { psql } from "../config/db.js";
import Order from "./order.model.js";
import Product from "./product.model.js";
import Discount from "./discount.model.js";

const OrderItem = psql.define(
    "order_items",
    {
        id: {
            type: DataTypes.BIGINT,
            primaryKey: true,
            autoIncrement: true,
        },
        order_id: {
            type: DataTypes.BIGINT,
            allowNull: false,
            references: {
                model: Order,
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
        unit_price: {
            type: DataTypes.NUMERIC(10, 2),
            allowNull: false,
            validate: {
                min: 0,
            },
        },
        discount_id: {
            type: DataTypes.BIGINT,
            allowNull: true,
            references: {
                model: Discount,
                key: "id",
            },
        },
    },
    {
        tableName: "order_items",
        timestamps: false,
    }
);

// Asociaciones
OrderItem.belongsTo(Order, { foreignKey: "order_id" });
OrderItem.belongsTo(Product, { foreignKey: "product_id" });
OrderItem.belongsTo(Discount, { foreignKey: "discount_id" });

export default OrderItem;
