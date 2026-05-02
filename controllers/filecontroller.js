import express from "express";
import path from "path";
import fs, { existsSync } from "fs";
import { uploadoncloudinary } from "../utils/cloudinary.js";
import { v2 as cloudinary } from 'cloudinary';
import multer from "multer";


const app=express();


export const getalldocs = async (req,res) => {
    const filename = req.params.filename;
    console.log(filename);

    const filepath = path.join("uploads",filename);

    if(!fs.existsSync(filepath)){
        return res.status(404).json({ msg: "file not found "});
    }

    res.download(filepath);
    // res.sendFile(filepath, { root:'.'});
    // return res.status(200).send("Download file api working fine");
};


export const uploaddocs = async (req,res)=>{

    // const correctupload= checkratelimit();

    // if(!correctupload){
    //     res.status(429).json({ message:",Too Many requests,Rate limit exceeded!" });
    // }

    if(!req.files){
        return res.status(400).json({ status:'no files uploaded'});
    }
    // console.log(req.files);

    try {
        const uploadedfiles = {};
        for (let field in req.files){

            uploadedfiles[field]=[];
            for(let file of req.files[field]){

                // console.log(file);
                console.log(file.path);
                const absolutePath = path.resolve(file.path);
                const result =await uploadoncloudinary(absolutePath);
                if(!result){
                    console.log("Upload failed for:", file.path);
                    return res.status(404).json({ message:"uploading on cloudinary failed bcs of file.path issue"})
                }
                fs.unlinkSync(file.path);

                uploadedfiles[field].push({
                    url:result?.secure_url,
                    public_id:result?.public_id
                });
            }
        }

        return res.status(200)
        .json({ 
            message:'Files uploaded successfully',
            files: uploadedfiles
        });

    } catch (error) {
        return res.status(500).json({ 
            "error":error.message 
        });
    }   
};

export const deletedocs = async(req,res)=>{
    try {
        const publicid = req.params.public_id;
        const result = await cloudinary.uploader.destroy(publicid);

        return res.status(200).json({
            message:"File deleted from cloudinary"
        });
        
    } catch (error) {
        console.log("error in deleting from cloudinary", error);
        return res.status(500).json({
            message:"deleting failed from cloudinary"
        });    
    }   
}




//file upload for single file
// app.post('/upload', uploads.single('profileimage'), function(req,res,next){
//     console.log(req.file);
//     console.log(req.body);
    
//     return res.status(200).redirect('/');
// })