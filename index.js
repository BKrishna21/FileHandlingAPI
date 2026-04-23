import express from "express";
import dotenv from 'dotenv';
import multer from "multer";
import path from "path";
import fs, { existsSync } from "fs";


dotenv.config();

const app=express();
const PORT=4000;

app.use(express.json());
app.use(express.urlencoded({ extended:false }));

app.get('/', (req,res)=>{
    res.send("welcome to my project!")
});

// const uploads = multer({ dest: 'uploads/' });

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


//for single file
// app.post('/upload', uploads.single('profileimage'), function(req,res,next){
//     console.log(req.file);
//     console.log(req.body);
    
//     return res.status(200).redirect('/');
// })

//for multiple files with limit
app.post('/docupload', uploads.fields([

    {name:'profileimage', maxCount:1 },
    { name:'reportcard', maxCount:3 },
    { name:'assignment', maxCount:3 }

]), function(req,res,next)
{
    if(!req.files){
        return res.status(400).json({ status:'no files uploaded'});
    }
    console.log(req.files);

    return res.status(200)
    .json({ 
        message:'FIles uploaded successfully',
        files: req.files
    }); 
})

app.get('/file/:filename', (req,res)=>{

    const filename = req.params.filename;
    console.log(filename);

    const filepath = path.join("uploads",filename);

    if(!fs.existsSync(filepath)){
        return res.status(404).json({ msg: "file not found "});
    }

    res.download(filepath);
    // res.sendFile(filepath, { root:'.'});
    // return res.status(200).send("Download file api working fine");
})

app.delete('/file/:filename', (req,res)=>{
    const filename=req.params.filename;
    const filepath=path.join("uploads",filename);

    if( !fs.existsSync(filepath)){
        return res.status(404).json({ status:"file not found!!" });
    }

    fs.unlink(filepath,(err)=>{
        if(err){
            return res.json({ status:"error deleting file", error:err });
        }
    });

    res.status(200).json({ status:"file deleted successfully",filename });
})


app.listen(PORT, (req,res)=>{
    console.log(`The server is running at: ${PORT}`);
})
