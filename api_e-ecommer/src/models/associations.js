import Product from "./product.model.js";
import Category from "./category.model.js";
import ProductImage from "./product_images.model.js";
import Review from "./review.model.js";
import Client from "./client.model.js";


// Asociaciones existentes
Product.belongsTo(Category, { foreignKey: "category_id" });
Category.hasMany(Product, { foreignKey: "category_id" });

Product.hasMany(ProductImage, { foreignKey: "product_id" });
ProductImage.belongsTo(Product, { foreignKey: "product_id" });

// Nuevas asociaciones para Reviews
Review.belongsTo(Client, { foreignKey: "client_id" });
Review.belongsTo(Product, { foreignKey: "product_id" });

// También es útil definir la inversa si la vas a usar
Client.hasMany(Review, { foreignKey: "client_id" });
Product.hasMany(Review, { foreignKey: "product_id" });


export {Product, Category, ProductImage, Review, Client }; // Puedes exportarlos juntos si lo deseas