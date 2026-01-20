<template>
    <div class="personal-center-container">
        <my-header :type="0"></my-header>
        <el-row class="personal-center view-md">
            <side-menu-per></side-menu-per>
            <div class="child-container">
                <router-view></router-view>
            </div>
        </el-row>
    </div>
</template>
<script>
    import Header from '../../components/Header.vue'
    // import Footer from '../components/Footer.vue'
    import SideMenuPer from '../../components/SideMenuPer.vue'
    import loading from '../../components/LoadingIndicator'
    import { mapState } from 'vuex'
    export default {
        data() {
            return {

            }
        },
        components: {
            'my-header': Header,
            // 'my-footer': Footer,
            'side-menu-per': SideMenuPer,
            'loading': loading,

        }
    }
</script>
<style lang="sass">
    .personal-center-container {
        padding-bottom: 30px;
        .banner {
            margin-top: 100px;
            text-align: center;
        }
        .personal-center {
            margin-top: 100px;
            width: 1024px;
        }
        .child-container {
            border: 1px solid #E5E5E5;
            padding-left: 20px;
            padding-right: 20px;
            float: right;
            width: 715px;
        }
    }
</style>