import { DataTypes } from "sequelize";
import { psql } from "../config/db.js";

const Category = psql.define(
  "categories",
  {
    id: {
      type: DataTypes.BIGINT,
      primaryKey: true,
      autoIncrement: true,
    },
    name: {
      type: DataTypes.STRING(100),
      allowNull: false,
      unique: true,
    },
  },
  {
    tableName: "categories",
    timestamps: false,
  }
);

export default Category;
