import { Router } from "express";
import { upload } from "../middleware/multer.middleware";
import { AddProduct, DeleteProduct, GetProducts } from "../controllers/product.controller";

const productRouter = Router();
productRouter.post(
  "/",
  upload.fields([{ name: "images", maxCount: 1 }]),
  AddProduct
);
productRouter.get("/", GetProducts);
productRouter.delete("/:id", DeleteProduct);

export default productRouter;
