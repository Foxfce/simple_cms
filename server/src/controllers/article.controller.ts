import type { Request, Response } from 'express';
import prisma from "../config/prisma.config";

export const createArticle = async (req: Request, res: Response) => {
    const { title, content } = req.body;
    try {
        console.log('Use create Article');
        if (!title || !content) return res.status(400).json({ error: 'Missing Title or Content' });
        const article = await prisma.article.create({
            data: {
                title,
                content
            }
        });
        res.json(article);
    } catch (error: any) {
        console.error(error);
        res.status(500).json({ error: "Error creating article", detail: error });
    }
}

export const getArticles = async (req: Request, res: Response) => {
    try {
        const articles = await prisma.article.findMany({ orderBy: { createdAt: 'desc' } });
        res.json(articles);     
    } catch (error : any) {
        console.error(error);
        res.status(404).json({error: "Article get article", detail: error });
        
    }
}

export const getArticle = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const article = await prisma.article.findUnique({
            where: {
                id: Number(id)
            }
        });
        if(!article) return res.status(404).json({error: 'Article not found'});
        res.json(article);
    } catch (error: any) {
        console.error(error);
        res.status(404).json({error: "Error get article", detail: error });
    }
}