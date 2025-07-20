import { DataTypes } from "sequelize";
import { psql } from "../config/db.js";
import Client from "./client.model.js";
import PaymentMethod from "./pay.model.js";
import Address from "./addresses.model.js";

const Order = psql.define(
    "orders",
    {
        id: {
            type: DataTypes.BIGINT,
            primaryKey: true,
            autoIncrement: true,
        },
        client_id: {
            type: DataTypes.BIGINT,
            allowNull: false,
            references: {
                model: Client,
                key: "id",
            },
        },
        order_date: {
            type: DataTypes.DATE,
            allowNull: false,
            defaultValue: DataTypes.NOW,
        },
        status: {
            type: DataTypes.STRING(20),
            allowNull: false,
            defaultValue: "pending",
        },
        payment_method_id: {
            type: DataTypes.BIGINT,
            allowNull: false,
            references: {
                model: PaymentMethod,
                key: "id",
            },
        },
        shipping_address_id: {
            type: DataTypes.BIGINT,
            allowNull: false,
            references: {
                model: Address,
                key: "id",
            },
        },
        total_amount: {
            type: DataTypes.NUMERIC(10, 2),
            allowNull: false,
            validate: {
                min: 0,
            },
        },
    },
    {
        tableName: "orders",
        timestamps: false,
    }
);

// Asociaciones
Order.belongsTo(Client, { foreignKey: "client_id" });
Order.belongsTo(PaymentMethod, { foreignKey: "payment_method_id" });
Order.belongsTo(Address, { foreignKey: "shipping_address_id" });

export default Order;
