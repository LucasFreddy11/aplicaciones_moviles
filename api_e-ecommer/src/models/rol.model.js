import { DataTypes } from "sequelize";
import { psql } from "../config/db.js";

const Rol = psql.define('rol',{
    id_rol:{
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    name:{
        type:DataTypes.STRING,
        allowNull: false
    }
},{
    tableName: 'rol',
    timestamps: false
});

export default Rol;