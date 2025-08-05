import { DataTypes } from "sequelize";
import { psql } from "../config/db.js";
import Client from "./client.model.js";

const Address = psql.define("addresses",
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
    type: {
      type: DataTypes.ENUM("shipping", "billing"),
      allowNull: false,
    },
    city: {
      type: DataTypes.STRING(50),
      allowNull: false,
    },
    country: {
      type: DataTypes.STRING(50),
      allowNull: true,
    },
  },
  {
    tableName: "addresses",
    timestamps: false,
  }
);

Address.belongsTo(Client, { foreignKey: "client_id" });

export default Address;