import { DataTypes } from "sequelize";
import { psql } from "../config/db.js";

const Review = psql.define("review", {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
    },
    client_id: {  
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: 'clients',
            key: 'id',
        },
    },
    product_id: {  
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: 'products',
            key: 'id',
        },
    },
    review_text: {
        type: DataTypes.TEXT,
        allowNull: true,
    },
}, {
    tableName: 'reviews',  
    timestamps: false,
});

// Conexión con los modelos
Review.associate = (models) => {
    Review.belongsTo(models.Client, { foreignKey: "client_id" });
    Review.belongsTo(models.Product, { foreignKey: "product_id" });
};

export default Review;
