import { DataTypes } from "sequelize";
import { psql } from "../config/db.js";

const Category  = psql.define('categorie',{
    id:{
        type:DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey:true
    },
    name:{
        type: DataTypes.STRING(100),
        allowNull: false
    }
},{
    tableName: 'categories',
    timestamps: false
});

export default Category;