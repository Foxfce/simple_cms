import { Router } from "express";
import multer from 'multer';
import path from 'path';

const router = Router();

const storage = multer.diskStorage({
    destination: (req, file, cb) =>{
        cb(null, path.join(__dirname, '..', '..', 'uploads'));
    },
    filename: (req, file, cb) => {
        const ext = path.extname(file.originalname);
        cb(null, Date.now()+'-'+Math.round(Math.random()*1e9)+ext)
    }
});

const upload = multer({storage});

router.post('/', upload.single('file'), (req,res)=>{
    if(!req.file) return res.status(400).json({error: 'No file'});
    const url = `${req.protocol}://${req.get('host')}/uploads/${req.file.filename}`;
    res.json({url});
});

export default router;