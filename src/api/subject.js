import api from './config'

export function get_list() {
    return api.post('/api/subject/get_list', {});
}