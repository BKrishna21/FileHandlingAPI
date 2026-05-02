import express from 'express';
import path from "path";
import fs, { existsSync } from "fs";
import { uploadoncloudinary } from "../utils/cloudinary.js";
import { v2 as cloudinary } from 'cloudinary';
import multer from "multer";

const storage= multer.diskStorage({
    destination:function(req,file,cb){
        return cb(null, "./uploads");
    },
    filename:function(req,file,cb){
        return cb(null, `${Date.now()}-${file.originalname}`)
    }
});

const uploads=multer({ storage,
    fileFilter: (req,file,cb)=>{
        if(file.mimetype.startsWith('image/') || file.mimetype.startsWith('application/pdf')){
            cb(null, true);
        }
        else{
            cb( new Error("Files are not of this type!"), false);
        }
    },
    limits: {
        fileSize: 3*1024*1024
    }
 });

export const uploadmiddleware=uploads.fields([

    {name:'profileimage', maxCount:1 },
    { name:'reportcard', maxCount:3 },
    { name:'assignment', maxCount:3 }

]);