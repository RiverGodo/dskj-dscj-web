/**
 * Created by zhaiyunzhi on 2017/1/5.
 */
import api from './config'

export function getProjects() {
    return api.post('api/project/get_list');
}