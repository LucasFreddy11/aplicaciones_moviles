import { DataTypes } from "sequelize";
import { psql } from "../config/db.js";

const Role = psql.define( 'roles', 
  {
    id: {                    
      type: DataTypes.BIGINT,
      primaryKey: true,
      autoIncrement: true,
    },
    name: {                  
      type: DataTypes.STRING(50),
      allowNull: false,
      unique: true,
    },
  },
  {
    tableName: 'roles',
    timestamps: false,
  }
);

export default Role;
