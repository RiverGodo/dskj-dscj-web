import api from './config'

// 获取产品列表
export const getProductList = (payload) => {
    return api.post('api/product/getProductList', payload);
}

// 获取产品详情
export const getProductDetail = (payload) => {
    return api.post('api/product/getProductDetail', payload);
}

// 我的收藏产品列表
export const getMyFavProductList = (payload) => {
    return api.post('api/product/getMyFavProductList', payload);
}