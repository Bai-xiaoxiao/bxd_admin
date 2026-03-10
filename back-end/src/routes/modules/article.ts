import { Router } from 'express'
import * as articleController from '../../controllers/article'

const router = Router()

// 获取文章列表
router.get('/', articleController.getArticles);

// 获取单个文章
router.get('/:id', articleController.getArticleById);

// 创建文章
router.post('/', articleController.createArticle);
export default router
