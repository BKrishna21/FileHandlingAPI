import express from "express";

import { getalldocs,uploaddocs,deletedocs } from "../controllers/filecontroller.js";
import { uploadmiddleware } from "../middleware/filemiddleware.js";
import { checkratelimit } from "../middleware/ratelimitmiddleware.js";

const routes=express.Router();

routes.get('/:filename', getalldocs);

routes.post('/docupload', checkratelimit, uploadmiddleware, uploaddocs);

routes.delete('/:public_id', deletedocs);

export default routes;