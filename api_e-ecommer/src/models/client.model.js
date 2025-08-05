import { DataTypes } from "sequelize";
import { psql } from "../config/db.js";
import Role from "./role.model.js";

const Client = psql.define("clients",
  {
    id: {
      type: DataTypes.BIGINT,
      primaryKey: true,
      autoIncrement: true,
    },
    first_name: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },
    last_name: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },
    email: {
      type: DataTypes.STRING(255),
      allowNull: false,
      unique: true,
    },
    password: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },
    role_id: {
      type: DataTypes.BIGINT,
      allowNull: false,
    },
    status: {
      type: DataTypes.STRING(50),
      defaultValue: "active",
    },
  },
  {
    tableName: "clients",
    timestamps: false,
  }
);

// Asociación
Client.belongsTo(Role, { foreignKey: "role_id" });

export default Client;
