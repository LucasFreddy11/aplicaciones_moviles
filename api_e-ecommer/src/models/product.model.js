import { DataTypes } from "sequelize";
import { psql } from "../config/db.js";
import Category from "./category.model.js";

const Product = psql.define(
    "products",
    {
        id: {
            type: DataTypes.BIGINT,
            primaryKey: true,
            autoIncrement: true,
        },
        name: {
            type: DataTypes.STRING(150),
            allowNull: false,
        },
        description: {
            type: DataTypes.TEXT,
            allowNull: true,
        },
        price: {
            type: DataTypes.NUMERIC(10, 2),
            allowNull: false,
            validate: {
                min: 0,
            },
        },
        stock: {
            type: DataTypes.INTEGER,
            allowNull: false,
            validate: {
                min: 0,
            },
        },
        category_id: {
            type: DataTypes.BIGINT,
            allowNull: false,
            references: {
                model: Category,
                key: "id",
            },
        },
    },
    {
        tableName: "products",
        timestamps: false,
    }
);

// Asociación
Product.belongsTo(Category, { foreignKey: "category_id" });

export default Product;
