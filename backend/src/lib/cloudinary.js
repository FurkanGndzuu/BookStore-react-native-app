import {v2 as cloudinary} from "cloudinary";
import dotenv from "dotenv";


cloudinary.config({
    cloud_name : process.env.CLOIUDINARY_CLOUD_NAME,
    api_key : process.env.CLOIUDINARY_API_KEY,
    api_secret : process.env.CLOIUDINARY_API_SECRET
})

export default cloudinary;