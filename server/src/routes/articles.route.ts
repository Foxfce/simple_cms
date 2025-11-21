import { Router } from "express";
import {
    createArticle,
    getArticle,
    getArticles
} from "../controllers/article.controller";

const router = Router();

// Create
router.get('/', getArticles);
router.post('/', createArticle);
router.get('/:id', getArticle);

export default router;