import { Request, Response, NextFunction } from 'express';
import Article from '../models/Article';
import { AppError } from '../middleware/errorHandler';
import logger from '../utils/logger';
import { successResponse } from '../utils/response';

// 获取文章列表（支持分页）
export const getArticles = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 10;
    
    const skip = (page - 1) * limit;
    
    const [articles, total] = await Promise.all([
      Article.find().sort({ publishedAt: -1 }).skip(skip).limit(limit),
      Article.countDocuments(),
    ]);
    
    successResponse(res, {
      list: articles,
      pagination: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    logger.error('获取文章列表失败:', error);
    next(error);
  }
};

// 获取单个文章
export const getArticleById = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { id } = req.params;
    
    const article = await Article.findOne({ id: parseInt(id) });
    
    if (!article) {
      next(new AppError('文章不存在', 404));
      return;
    }
    
    successResponse(res, article);
  } catch (error) {
    logger.error('获取文章失败:', error);
    next(error);
  }
};

// 创建文章
export const createArticle = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { title, content, publishedAt } = req.body;
    
    const article = await Article.create({
      title,
      content,
      publishedAt: publishedAt || new Date(),
    });
    
    successResponse(res, article.toObject(), '文章创建成功', 201);
  } catch (error) {
    logger.error('创建文章失败:', error);
    next(error);
  }
};

// 更新文章
export const updateArticle = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { id } = req.params;
    const { title, content, publishedAt } = req.body;
    
    const article = await Article.findOne({ id: parseInt(id) });
    
    if (!article) {
      next(new AppError('文章不存在', 404));
      return;
    }
    
    article.title = title;
    article.content = content;
    if (publishedAt) {
      article.publishedAt = new Date(publishedAt);
    }
    
    await article.save();
    
    successResponse(res, article.toObject(), '文章更新成功');
  } catch (error) {
    logger.error('更新文章失败:', error);
    next(error);
  }
};

// 删除文章
export const deleteArticle = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { id } = req.params;
    
    await Article.findOneAndDelete({ id: parseInt(id) });
    
    successResponse(res, null, '文章删除成功');
  } catch (error) {
    logger.error('删除文章失败:', error);
    next(error);
  }
};
