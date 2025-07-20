import { DataTypes } from "sequelize";
import { psql } from "../config/db.js";
import Product from "./product.model.js";
import Discount from "./discount.model.js";

const DiscountProduct = psql.define(
  "discount_products",
  {
    discount_id: {
      type: DataTypes.BIGINT,
      allowNull: false,
      references: {
        model: Discount,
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
  },
  {
    tableName: "discount_products",
    timestamps: false,
    primaryKey: false,
  }
);

// Asociación
DiscountProduct.belongsTo(Discount, { foreignKey: "discount_id" });
DiscountProduct.belongsTo(Product, { foreignKey: "product_id" });

export default DiscountProduct;
