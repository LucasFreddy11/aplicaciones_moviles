import { DataTypes } from "sequelize";
import { psql } from "../config/db.js";

const Client = psql.define('clients', {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
    },
    name: {
        type: DataTypes.STRING(100),
        allowNull: false
    },
    last_name: {
        type: DataTypes.STRING(100),
        allowNull: false
    },
    email: {
        type: DataTypes.STRING(255),
        unique: true
    },
    password: {
        type: DataTypes.STRING(255),
        allowNull: false
    },
    id_rol: {
        type: DataTypes.INTEGER,
        defaultValue:1,
        references:{
            model:'rol',
            key: 'id_rol'
        }
    }
},{
    tableName: 'clients',
    timestamps:false
});

export default Client;