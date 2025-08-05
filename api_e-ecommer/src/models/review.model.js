import { DataTypes } from "sequelize";
import { psql } from "../config/db.js";

const Review = psql.define("reviews", { // Cambiado a "reviews" para que coincida con tableName
    id: {
        type: DataTypes.BIGINT, // Cambiado a BIGINT para consistencia con otros IDs
        autoIncrement: true,
        primaryKey: true,
    },
    client_id: {
        type: DataTypes.BIGINT, // Cambiado a BIGINT
        allowNull: false,
      
    },
    product_id: {
        type: DataTypes.BIGINT, // Cambiado a BIGINT
        allowNull: false,
        
    },
    review_text: {
        type: DataTypes.TEXT,
        allowNull: true,
    },
}, {
    tableName: 'reviews',
    timestamps: false,
});

export default Review;