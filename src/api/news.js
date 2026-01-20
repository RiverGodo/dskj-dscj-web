import api from './config'

export function get_news(page_index, page_size){
    return api.post('api/news/get_news', {page_index, page_size});
}