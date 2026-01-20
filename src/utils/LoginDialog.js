import Vue from 'vue';
import LoginDialog from '../views/auth_center/LoginDialog.vue';
import store from '../store/index';
export default (flag) => {
    const loginDialog = document.createElement('div');
    loginDialog.id = 'dialog-container';
    loginDialog.innerHTML = "<login-dialog :flag='flag'></login-dialog>";
    document.getElementById('app').appendChild(loginDialog);

    new Vue({
        el: loginDialog,
        store,
        data: {
            flag: flag
        },
        components: { 'login-dialog': LoginDialog }
    });
}
