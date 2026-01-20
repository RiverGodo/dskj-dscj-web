<template>
    <p id="loading" :style="{ fontSize: size + 'px' }"><i class="el-icon-loading"></i></p>
</template>
<style lang='scss'>
    #loading {
        text-align: center;
        width: 50%;
        color: #ccc;
        margin: {
            top: 25px;
            bottom: 25px;
            left: auto;
            right: auto;
        }
    }
</style>
<script>
    'use strict'

    export default {
        mounted() {
        },
        props: {
            size: {
                type: Number,
                default: 25
            }
        }
    }

</script>