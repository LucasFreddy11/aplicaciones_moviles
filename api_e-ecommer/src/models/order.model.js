import { DataTypes } from "sequelize";
import { psql } from "../config/db.js";

const Order = psql.define('orders',{
    id:{
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey:true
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
            model: 'products',
            key: 'id'
        }
    },
    order_date:{
        type: DataTypes.DATEONLY,
        allowNull: false
    },
    quantity:{
        type:DataTypes.INTEGER,
        allowNull: false
    },
    pay_method:{
        type:DataTypes.INTEGER,
        allowNull:false,
        references:{
            model: 'pay',
            key: 'id'
        }
    }
},{
    tableName:'orders',
    timestamps:false
});

export default Order;