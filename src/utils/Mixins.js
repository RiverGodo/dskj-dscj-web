import {
    MessageBox
} from 'element-ui';
export var Verification = {
    methods: {
        handleCheckUser(username, password) {
            // 测试账号
            if (username.trim().charAt(0) == '0') {
                return true;
            }

            //验证手机号
            if (username.length > 0) {
                // var reg1 = new RegExp(/^1[3|4|5|7|8][0-9]\d{4,8}$/);

                if (username.trim().length != 11) {
                    MessageBox.alert('请输入11位手机号', '提示', {
                        confirmButtonText: '确定',
                        callback: action => {}
                    });
                    return false;
                }
            } else {
                MessageBox.alert('请输入手机号!', '提示', {
                    confirmButtonText: '确定',
                    callback: action => {}
                });
                return false;
            }

            if (password.length > 0) {
                var reg2 = new RegExp(/^[a-zA-Z0-9_]*$/);

                if (password.length < 6 || password.length > 19) {
                    MessageBox.alert('密码长度必须为6-19位', '提示', {
                        confirmButtonText: '确定',
                        callback: action => {}
                    });
                    return false;
                }

                if (!reg2.test(password)) {
                    MessageBox.alert('密码中只能包含英文字母，数字，下划线', '提示', {
                        confirmButtonText: '确定',
                        callback: action => {}
                    });
                    return false;
                }
            } else {
                MessageBox.alert('请输入密码!', '提示', {
                    confirmButtonText: '确定',
                    callback: action => {}
                });
                return false;
            }

            return true;
        },
        handleMessageIdentification(sms_code) {
            if (sms_code.length == 0) {
                MessageBox.alert('请输入验证码', '提示', {
                    confirmButtonText: '确定',
                    callback: action => {}
                });
                return false;
            }
            return true;
        },
        handleCorrectPhone(username) {
            if (username.length > 0) {
                // var reg1 = new RegExp(/^1[3|4|5|7|8][0-9]\d{4,8}$/);

                if (username.trim().length != 11) {
                    MessageBox.alert('请输入11位手机号', '提示', {
                        confirmButtonText: '确定',
                        callback: action => {}
                    });
                    return false;
                }
            } else {
                MessageBox.alert('请输入手机号!', '提示', {
                    confirmButtonText: '确定',
                    callback: action => {}
                });
                return false;
            }

            return true;
        }
    }
}