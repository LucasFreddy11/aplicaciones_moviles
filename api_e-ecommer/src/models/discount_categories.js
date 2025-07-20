import { DataTypes } from "sequelize";
import { psql } from "../config/db.js";
import Discount from "./discount.model.js";
import Category from "./category.model.js";

const DiscountCategory = psql.define(
  "discount_categories",
  {
    discount_id: {
      type: DataTypes.BIGINT,
      allowNull: false,
      references: {
        model: Discount,
        key: "id",
      },
      primaryKey: true,
    },
    category_id: {
      type: DataTypes.BIGINT,
      allowNull: false,
      references: {
        model: Category,
        key: "id",
      },
      primaryKey: true,
    },
  },
  {
    tableName: "discount_categories",
    timestamps: false,
  }
);

DiscountCategory.belongsTo(Discount, { foreignKey: "discount_id" });
DiscountCategory.belongsTo(Category, { foreignKey: "category_id" });

export default DiscountCategory;
