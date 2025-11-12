import { v2 as cloudinary } from "cloudinary";
import fs from "fs";
import path from "path";

cloudinary.config({
  cloud_name: "dfyy6odwo",
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

export async function uploadOnCloudinary(localFilePath: string) {
  if (!localFilePath) {
    console.warn("uploadOnCloudinary called with empty file path");
    return null;
  }

  try {
    // Normalize path (important for Windows backslashes)
    const normalizedPath = path.resolve(localFilePath);
    console.log("Uploading file to Cloudinary:", normalizedPath);

    const result = await cloudinary.uploader.upload(normalizedPath, {
      resource_type: "auto",
    });

    console.log("Cloudinary upload success:", result.secure_url);

    // cleanup local file after upload
    if (fs.existsSync(normalizedPath)) {
      fs.unlinkSync(normalizedPath);
    }

    return result.url; // use secure_url (https)
  } catch (error: any) {
    console.error("Cloudinary upload failed:", error);

    // cleanup file on error as well
    if (fs.existsSync(localFilePath)) {
      fs.unlinkSync(localFilePath);
    }

    return null;
  }
}
