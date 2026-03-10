import { adminRequestClient } from '#/api/request';

interface Article {
  id: number;
  title: string;
  content: string;
  createTime: string;
  updateTime: string;
}

interface ArticleCreateParams {
  title: string;
  content: string;
}

interface ArticleUpdateParams {
  id: number;
  title?: string;
  content?: string;
}

/**
 * 获取所有文章列表
 */
export async function getArticleListApi() {
  return adminRequestClient.get<Article[]>('/article');
}

/**
 * 根据ID获取文章详情
 */
export async function getArticleByIdApi(id: number) {
  return adminRequestClient.get<Article>(`/article/${id}`);
}

/**
 * 创建文章
 */
export async function createArticleApi(params: ArticleCreateParams) {
  return adminRequestClient.post<Article>('/article', params);
}

/**
 * 修改文章
 */
export async function updateArticleApi(params: ArticleUpdateParams) {
  return adminRequestClient.put<Article>('/article', params);
}

/**
 * 删除文章
 */
export async function deleteArticleApi(id: number) {
  return adminRequestClient.delete(`/article/${id}`);
}

