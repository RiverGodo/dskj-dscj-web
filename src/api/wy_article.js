import api from './config'

// 获取文章列表
export const getArticleList = (payload) => {
    return api.post('api/article/getArticleList', payload);
}

// 获取文章详情
export const getArticleDetail = (payload) => {
    return api.post('api/article/getArticleDetail', payload);
}

// 获取我的收藏的文章列表
export const getMyFavArticleList = (payload) => {
    return api.post('api/article/getMyFavArticleList', payload);
}

// 收藏或取消收藏详情
export const favOrCancelFavArticle = (payload) => {
    return api.post('api/article/favOrCancelFavArticle', payload);
}

// 手动添加文章阅读日志（在获取文章详情时添加记录，如果不使用获取文章详情接口，则使用此接口）
export const addArticleReadLog = (payload) => {
    return api.post('api/article/addArticleReadLog', payload);
}