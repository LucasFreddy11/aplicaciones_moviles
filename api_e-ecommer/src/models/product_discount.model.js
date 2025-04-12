import { DataTypes } from 'sequelize';
import { psql } from '../config/db.js';

const ProductDiscount = psql.define('products_discount', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  product_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'products',
      key: 'id'
    }
  },
  discount_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'discount',
      key: 'id'
    }
  },
  applied_date: {
    type: DataTypes.DATEONLY,
    allowNull: false
  }
}, {
  tableName: 'products_discount',
  timestamps: false
});

export default ProductDiscount;
