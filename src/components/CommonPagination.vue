<template>
    <div class="common-pagnination">
        <span class="go-home" @click="startIndex">首页</span>
        <el-pagination 
            @current-change="pageChange" 
            :current-page="currentIndex" 
            layout="prev, pager, next" 
            :total="total">
        </el-pagination>
    </div>
</template>
<script>
export default {
    props: ['total', 'currentPage'],
    data(){
        return {
            currentIndex: 1
        }
    },
    watch: {
        currentPage(v){
            this.currentIndex = v;
        }
    },
    methods: {
        pageChange(v){
            this.$emit('on-page-change', v)
        },
        startIndex(){
            this.$emit('on-page-change', 0)
        }
    }
};
</script>
<style lang="scss">
.common-pagnination {
  display: flex;
  justify-content: center;
  align-items: center;

  .el-pagination {
    width: 400px;
  }
  .el-pager li {
    border: 1px solid #d1dbe5;
    border-radius: 50%;
    margin-left: 6px;
    margin-right: 6px;
    &:hover {
      color: #ffc107;
    }
  }
  .el-pager li.active + li {
    border: 1px solid #d1dbe5;
  }
  .el-pager li.active {
    background: #ffc107;
  }
  .go-home {
    height: 28px;
    line-height: 28px;
    float: left;
    display: block;
    margin-right: 6px;
    cursor: pointer;
  }

  .go-home,
  .btn-prev,
  .btn-next {
    border: 1px solid #d9d9d9;
    border-radius: 100px;
    font-size: 14px;
    color: #8c9095;
    padding-left: 15px;
    padding-right: 15px;
    &:hover {
      color: #ffc107;
    }
  }
  .btn-prev {
    margin-right: 6px;
  }
  .btn-next {
    margin-left: 6px;
  }
  .btn-prev:before {
    content: "上一页";
  }
  .btn-next:before {
    content: "下一页";
  }
  .el-icon {
    display: none !important;
  }
}
</style>
