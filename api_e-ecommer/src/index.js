import express from "express";
import * as cors from "cors";
import { connectPostgres } from "./config/db.js";

import clientRoutes from "./routers/client.routes.js";
import roleRoutes from "./routers/role.routes.js";
import categoryRoutes from "./routers/category.routes.js";
import productRoutes from "./routers/products.routes.js";
import discountRoutes from "./routers/discounts.routes.js";
import discountProductRoutes from "./routers/discountProducts.routes.js";
import discountCategoryRoutes from "./routers/discountCategories.routes.js";
import cartRoutes from "./routers/cart.routes.js";
import cartItemRoutes from "./routers/cartItems.routes.js";
import orderRoutes from "./routers/order.routes.js";
import orderItemRoutes from "./routers/orderItem.routes.js";
import paymentMethodRoutes from "./routers/pay.routes.js";
import reviewRoutes from "./routers/review.routes.js";
import menuItemRoutes from "./routers/menuItems.routes.js";
import roleMenuItemRoutes from "./routers/roleMenuItem.routes.js";
import productImageRouter from "./routers/productImages.routes.js";

import "./models/associations.js";


const app = express();
const port = process.env.PORT || 4000;

connectPostgres();

app.use(cors.default())

app.use(express.urlencoded({extended: true}));
app.use(express.json());

app.get("/", (__, res) => {
  res.send("Express + Node Server LIVE");
});

app.use("/clients", clientRoutes); //ya esta 
app.use("/roles", roleRoutes);  //ya esta 
app.use("/categories", categoryRoutes); //esta
app.use("/products", productRoutes); //ya etsa 
app.use("/discounts", discountRoutes);
app.use("/discount-products", discountProductRoutes);
app.use("/discount-categories", discountCategoryRoutes);
app.use("/cart", cartRoutes); //ya esta 
app.use("/cart-items", cartItemRoutes);
app.use("/orders", orderRoutes);
app.use("/order-items", orderItemRoutes);
app.use("/payment-methods", paymentMethodRoutes);
app.use("/reviews", reviewRoutes);//
app.use("/menu-items", menuItemRoutes);
app.use("/role-menu-items", roleMenuItemRoutes);
app.use("/product-images", productImageRouter);


app.listen(port, () => {
  console.log(`[server]: Server is running at http://localhost:${port}`);
});
