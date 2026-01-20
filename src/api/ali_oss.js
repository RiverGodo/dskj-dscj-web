/**
 * Created by zhaiyunzhi on 2017/1/5.
 */
import api from './config'

export function getSign(content_type, date, bucket, dir, filename, type) {
    return api.post('api/ali_oss/get_sign', { content_type: content_type, date: date, bucket: bucket, dir: dir, filename: filename, type: type });
}
