<template>
    <div class="dscj-home-wrap">
        <my-header></my-header>
        <div class="container">
            <router-view></router-view>
        </div>
    </div>
</template>
<script>
    import Header from "../../components/Header.vue"
    export default {
        components: {
            'my-header': Header
        }
    }
</script>
<style lang="scss">

</style>