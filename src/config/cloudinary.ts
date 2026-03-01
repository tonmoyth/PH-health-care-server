import { v2 as cloudinary, UploadApiResponse } from "cloudinary";
import { envVers } from "./env";
import AppError from "../errorHelers/AppError";
import status from "http-status";

cloudinary.config({
  cloud_name: envVers.CLOUNINARY.CLOUD_NAME,
  api_key: envVers.CLOUNINARY.API_KEY,
  api_secret: envVers.CLOUNINARY.API_SECRET,
});

export const uploadFileCloudinary = (
  buffer: Buffer,
  originalName: string,
): Promise<UploadApiResponse> => {
  if (!buffer || !originalName) {
    throw new Error("Buffer and original name are required for upload.");
  }

  const extension = originalName.split(".").pop()?.toLocaleLowerCase();

  const fileNameWithoutExtension = originalName
    .split(".")
    .slice(0, -1)
    .join(".")
    .toLowerCase()
    .replace(/\s+/g, "-")
    // eslint-disable-next-line no-useless-escape
    .replace(/[^a-z0-9\-]/g, "");

  const uniqueName =
    Math.random().toString(36).substring(2) +
    "-" +
    Date.now() +
    "-" +
    fileNameWithoutExtension;

  const folder = extension === "pdf" ? "pdfs" : "images";

  return new Promise((resolve, reject) => {
    cloudinary.uploader
      .upload_stream(
        {
          folder: `ph-healthcare/${folder}`,
          public_id: uniqueName,
          resource_type: "auto",
        },
        (error, result) => {
          if (error) {
            return reject(
              new AppError(
                status.INTERNAL_SERVER_ERROR,
                "Failed to upload file to Cloudinary",
              ),
            );
          } else {
            resolve(result as UploadApiResponse);
          }
        },
      )
      .end(buffer); //ai buffer akbar pathaw tar por stream off koro
  });
};

export const deleteFileFromCloudinary = async (publicId: string) => {
  try {
    const ragx = /\/v\d+\/(.+?)(?:\.[a-zA-Z0-9]+)+$/;

    const match = publicId.match(ragx);

    if (match && match[1]) {
      const extractedPublicId = match[1];

      const result = await cloudinary.uploader.destroy(extractedPublicId, {
        resource_type: "image",
      });

      console.log("File deleted from Cloudinary:", result);
    }
  } catch (error) {
    console.error("Error deleting file from Cloudinary:", error);
  }
};

export const cloudinaryUpload = cloudinary;
