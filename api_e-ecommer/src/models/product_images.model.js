import { DataTypes } from "sequelize";
import { psql } from "../config/db.js";
import Product from "./Product.js";

const ProductImage = psql.define(
    "product_images",
    {
        id: {
            type: DataTypes.BIGINT,
            primaryKey: true,
            autoIncrement: true,
        },
        product_id: {
            type: DataTypes.BIGINT,
            allowNull: false,
            references: {
                model: Product,
                key: "id",
            },
        },
        file_path: {
            type: DataTypes.STRING(255),
            allowNull: false,
        },
        alt_text: {
            type: DataTypes.STRING(150),
            allowNull: true,
        },
        is_primary: {
            type: DataTypes.BOOLEAN,
            allowNull: false,
            defaultValue: false,
        },
        uploaded_at: {
            type: DataTypes.DATE,
            allowNull: false,
            defaultValue: DataTypes.NOW,
        },
    },
    {
        tableName: "product_images",
        timestamps: false,
    }
);

// Asociación
ProductImage.belongsTo(Product, { foreignKey: "product_id" });

export default ProductImage;
