import { DataTypes } from "sequelize";
import { psql } from "../config/db.js";

const Discount = psql.define(
    "discounts",
    {
        id: {
            type: DataTypes.BIGINT,
            primaryKey: true,
            autoIncrement: true,
        },
        code: {
            type: DataTypes.STRING(30),
            allowNull: false,
            unique: true,
        },
        description: {
            type: DataTypes.TEXT,
            allowNull: true,
        },
        pct_off: {
            type: DataTypes.NUMERIC(5, 2),
            allowNull: false,
            validate: {
                min: 0,
                max: 100,
            },
        },
        start_date: {
            type: DataTypes.DATE,
            allowNull: false,
        },
        end_date: {
            type: DataTypes.DATE,
            allowNull: false,
        },
        type: {
            type: DataTypes.STRING(20),
            allowNull: false,
            validate: {
                isIn: [['product', 'category', 'cart']]
            }
        }
        ,
    },
    {
        tableName: "discounts",
        timestamps: false,
    }
);

export default Discount;
