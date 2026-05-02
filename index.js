import express from "express";
import dotenv from 'dotenv';
import routes from "./routes/fileroutes.js";

dotenv.config();


const app=express();
const PORT=4000;

app.use(express.json());
app.use(express.urlencoded({ extended:false }));

app.get('/', (req,res)=>{
    res.send("welcome to my project!")
});


app.use('/file', routes);


app.listen(PORT, (req,res)=>{
    console.log(`The server is running at: ${PORT}`);
})
