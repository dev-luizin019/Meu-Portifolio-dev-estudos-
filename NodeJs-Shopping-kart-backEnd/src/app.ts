import express from "express";
import { errorMidleware } from "./midlewares/error.midleware";
import { userRouter } from "./modules/User/user.route";
import dotenv from "dotenv";
import { productRouter } from "./modules/Product/product.route";
import { typeRouter } from "./modules/Type/type.routes";
import { cartRouter } from "./modules/Cart/cart.route";
import { adminRouter } from "./modules/Admin/admin.route";
import { uploadDir } from "./uploadFunctions/upload.midlewares";

const app = express();

app.use(express.json());
app.use('/uploads', express.static(uploadDir))



app.use("/user", userRouter);
app.use("/product", productRouter);
app.use("/type", typeRouter)
app.use("/cart", cartRouter)
app.use("/admin", adminRouter)
app.use(errorMidleware);



dotenv.config();
const port = process.env.PORT || 8080;
app.listen(port, () => {
  console.clear();
  console.log("Servidor rodando em http://localhost/" + port);
});
