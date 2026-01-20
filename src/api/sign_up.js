import api from './config'

/**
 * 获取课程列表
 * */
export function get_subjects() {
    return api.post('api/w/get_subjects', {version: 'phone'})
}

/**
 * 获取笔试题
 * */
export function get_questions(s_id) {
    return api.post('api/w/get_questions', {s_id: s_id, version: 'phone'})
}

/**
 * 提交基本信息
 * */
export function set_base_info2(payload) {
    return api.post('api/w/set_base_info2', {
        realname: payload.realname,
        school: payload.school,
        school_subject: payload.school_subject,
        school_grade: payload.school_grade,
        certificate: payload.certificate,
        project_id: 1,
        product_id: payload.product_id
    })
}

/**
 * 研究生选择科目
 * */
export function set_subject(s_id, signup_id) {
    return api.post('api/w/set_subject', {s_id: s_id, signup_id: signup_id})
}

/**
 * 获取报名进度
 * */
export function get_signup_progress() {
    return api.post('api/w/get_signup_progress')
}

/**
 * 提交笔试
 * */
export function submit_answer(payload) {
    return api.post('api/w/submit_answer', {
        s_id: payload.s_id,
        answers: payload.answers,
        use_time: payload.use_time
    })
}