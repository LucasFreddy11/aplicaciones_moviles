import { DataTypes } from "sequelize";
import { psql } from "../config/db.js";
import Client from "./client.model.js";

const Cart = psql.define(
  "carts",
  {
    id: {
      type: DataTypes.BIGINT,
      primaryKey: true,
      autoIncrement: true,
    },
    client_id: {
      type: DataTypes.BIGINT,
      allowNull: false,
      references: {
        model: Client,
        key: "id",
      },
    },
    created_at: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW,
    },
    updated_at: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW,
    },
  },
  {
    tableName: "carts",
    timestamps: false,
  }
);

// Asociación
Cart.belongsTo(Client, { foreignKey: "client_id" });

export default Cart;
