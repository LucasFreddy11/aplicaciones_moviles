import { DataTypes } from "sequelize";
import { psql } from "../config/db.js";

const Pay = psql.define('pay', {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
    },
    name:{
        type:DataTypes.STRING(100),
        allowNull: false //in database it's not null
    }
},{
    tableName:'pay',
    timestamps:false
});

export default Pay;