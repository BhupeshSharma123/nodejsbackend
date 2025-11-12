import type { Request, Response } from "express";
import { uploadOnCloudinary } from "../utils/cloudinary";
import product from "../schema/product";

export async function AddProduct(req: Request, res: Response) {
  try {
    console.log("BODY:", req.body);
    console.log("FILES:", req.files);

    const { name, price } = req.body;
    if (!name || !price) {
      return res
        .status(400)
        .json({ success: false, message: "Name and price are required" });
    }

    let imageUrl = null;

    // handle file upload
    let imagePath = null;
    if (req.file) {
      imagePath = req.file.path;
    } else if (req.files && (req.files as any).images?.[0]) {
      imagePath = (req.files as any).images[0].path;
    }

    if (imagePath) {
      const uploadedUrl = await uploadOnCloudinary(imagePath);
      imageUrl = uploadedUrl;
    } else if (req.body.imageUrl) {
      imageUrl = req.body.imageUrl;
    }

    const newProduct = await product.create({
      name,
      price,
      images: [imageUrl],
    });

    res.status(201).json({
      success: true,
      message: "✅ Product added successfully",
      product: newProduct,
    });
  } catch (error: any) {
    console.error("Error in AddProduct:", error);
    res.status(500).json({
      success: false,
      message: "❌ Error adding product",
      error: error.message,
    });
  }
}

export async function DeleteProduct(req: Request, res: Response) {
  try {
    const { id } = req.params;

    if (!id) {
      return res.status(400).json({ message: "Product ID is required" });
    }
    const existingProduct = await product.findById(id);
    if (!existingProduct) {
      return res.status(404).json({ message: "Product not found" });
    }
    await product.findByIdAndDelete(id);

    res.status(200).json({
      message: "Product deleted successfully",
      id,
    });
  } catch (error) {
    console.error("Error deleting product:", error);
    res.status(500).json({ message: "Internal server error" });
  }
}
export async function GetProducts(req: Request, res: Response) {
  try {
    const { startDate, endDate, minPrice, maxPrice } = req.query;

    const filter: any = {};

    // Date filter
    if (startDate || endDate) {
      filter.createdAt = {};
      if (startDate) filter.createdAt.$gte = new Date(startDate as string);
      if (endDate) {
        const end = new Date(endDate as string);
        end.setHours(23, 59, 59, 999);
        filter.createdAt.$lte = end;
      }
    }

    // Price filter
    if (minPrice || maxPrice) {
      filter.price = {};
      if (minPrice) filter.price.$gte = Number(minPrice);
      if (maxPrice) filter.price.$lte = Number(maxPrice);
    }

    // Fetch products (always executed)
    const products = await product.find(filter).sort({ createdAt: -1 });

    return res.status(200).json({
      message: "Products fetched successfully",
      count: products.length,
      products,
    });
  } catch (error: any) {
    console.error("Error fetching products:", error);
    return res.status(500).json({
      message: "Internal server error",
      error: error.message,
    });
  }
}
