import dotenv from "dotenv";

dotenv.config()

export const ENV = {
    PORT: process.env.PORT,
    MONGO_URI : process.env.MONGO_URI,
    CLOUDINARY_CLOUD_NAME: process.env.CLOIUDINARY_CLOUD_NAME,
    CLOUDINARY_API_KEY: process.env.CLOIUDINARY_API_KEY,
    CLOUDINARY_API_SECRET: process.env.CLOIUDINARY_API_SECRET   
}