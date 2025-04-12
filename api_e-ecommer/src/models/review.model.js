import { DataTypes } from "sequelize";
import { psql } from "../config/db.js";

const Review = psql.define('review',{
    id:{
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey:  true        
    },
    id_client:{
        type:DataTypes.INTEGER,
        allowNull:false,
        references:{
            model:'clients',
            key:'id'
        }
    },
    id_product:{
        type:DataTypes.INTEGER,
        allowNull:false,
        references:{
            model:'products',
            key:'id'
        }
    },
    review_text:{
        type: DataTypes.TEXT,
        allowNull:  true,
    }
},{
    tableName:'review',
    timestamps: false
});

export default Review;