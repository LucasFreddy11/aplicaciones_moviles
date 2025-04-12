import { DataTypes } from "sequelize";
import { psql } from "../config/db.js";

const Discount = psql.define('discount',{
    id:{
        type:DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
    },
    name:{
        type:DataTypes.STRING(100),
        allowNull:  false
    },
    percentage:{
        type: DataTypes.DECIMAL(5,2),
        allowNull: false
    },
    start_date:{
        type: DataTypes.DATEONLY,
        allowNull: false
    },
    end_date:{
        type:DataTypes.DATEONLY,
        allowNull:false
    }
},{
    tableName:'discount',
    timestamps: false
});

export default Discount;