import dotenv from "dotenv";
dotenv.config();

import { v2 as cloudinary } from 'cloudinary';
import fs from "fs";

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_NAME, 
  api_key: process.env.CLOUDINARY_API_KEY, 
  api_secret:process.env.CLOUDINARY_API_SECRET
});

const uploadoncloudinary = async (localfilepath)=>{
    try {
        if(!localfilepath){
            console.log("did not received a file path while uploading on cloudinary");
            return null;
        } 

        const result = await cloudinary.uploader
        .upload(localfilepath, {
            resource_type:"auto"
        });
        
        return result;

    } catch (error) {

        console.log("Cloudinary upload failed-msg from cld fxn", error);

        fs.unlinkSync(localfilepath);
        return null;
    }
}

export { uploadoncloudinary };
