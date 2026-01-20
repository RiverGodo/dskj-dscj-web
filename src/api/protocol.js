import api from './config'

/**
 * 获取产品协议
 */
 export function get_product_protocol(product_id){
     return api.post('api/protocol/get_product_protocol', {product_id})
 }
