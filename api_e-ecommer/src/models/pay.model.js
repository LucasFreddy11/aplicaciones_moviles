import { DataTypes } from "sequelize";
import { psql } from "../config/db.js";

const PaymentMethod = psql.define(
  "payment_methods",
  {
    id: {
      type: DataTypes.BIGINT,
      primaryKey: true,
      autoIncrement: true,
    },
    name: {
      type: DataTypes.STRING(50),
      allowNull: false,
    },
    provider: {
      type: DataTypes.STRING(50),
      allowNull: true,
    },
    config_json: {
      type: DataTypes.JSONB,
      allowNull: true,
    },
    active: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: true,
    },
  },
  {
    tableName: "payment_methods",
    timestamps: false,
  }
);

export default PaymentMethod;
