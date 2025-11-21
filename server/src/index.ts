import dotenv from "dotenv";
import express from 'express';
import bodyParser from "body-parser";
import path from "path";
import cors from 'cors';

import articleRouter from "./routes/articles.route";
import uploadRouter from "./routes/upload";

console.log("Starting Express server...");

export const app = express();

// Load .env to process.env
dotenv.config();

app.use(cors());
app.use(bodyParser.json({ limit: '10mb' }));
app.use(express.json());

// Serve uploaded files
app.use('/uploads', express.static(path.join(process.cwd(), 'uploads')));

app.use('/api/upload', uploadRouter);
app.use('/api/articles', articleRouter);

// app.get('/', (req, res) => res.send('Hello world'));

const PORT = process.env.PORT || 4000;

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});  