<template>
  <div class="dscj-my-collections">
    <div class="dscj-my-course-header">
      <span @click="handleQueryLearn(1)" class="isSelected">正在学</span>
      <span :class="{'isSelected': isSelected == 2}" @click="handleQueryLearn(2)">已学完</span>
    </div>
    <div class="dscj-my-course-body">
      <loadingIndicator v-show="isLoading"></loadingIndicator>
      <div class="left">
        <section v-if="isSelected == 1 && !isLoading && (my_collection_products.fav && my_collection_products.fav.length > 0)">
          <div :key="index" v-for="(item, index) in (my_collection_products.fav && my_collection_products.fav)" class="public-course-item-wrap">
            <my-course-item :item="item" :style="{'marginRight': (index+1) % 3 != 0 ? '18px' : ''}" />
          </div>
        </section>
        <empty currentEmptyId="6" v-if="isSelected == 1 && !isLoading && (my_collection_products.fav && my_collection_products.fav.length == 0)"></empty>
      </div>
    </div>
    <div class="pagination-wrapper">
      <common-pagination :total="100" @on-page-change="handlePageChange" :currentPage="1" />
    </div>
  </div>
</template>
<script>
import { mapActions, mapState } from "vuex";

import DscjEmptyCourse from "@/components/DscjEmptyCourse.vue";
import LoadingIndicator from "@/components/LoadingIndicator";
import MyCourseItem from "@/components/MyCourseItem";
import CommonPagination from "@/components/CommonPagination";
export default {
  components: {
    'empty': DscjEmptyCourse,
    'loadingIndicator': LoadingIndicator,
    "my-course-item": MyCourseItem,
    "common-pagination": CommonPagination
  },
  data() {
    return {
      datalist: [],
      datalist1: [],
      isSelected: 1,
      isShow: false
    };
  },
  mounted() {
    this.queryMyCollectionProducts({
      page_index: 0,
      page_size: 12
    });
  },
  watch: {
    has_buy_products(v) {
      if (v) {
        this.isShow = false;
      }
    }
  },
  methods: {
    handlePageChange(){

    },
    handleQueryLearn(v) {
      this.isSelected = v;
    },
    gotoStudy(v) {
      const tab = window.open(
        `/course-detail?curid=${v.curriculum_id}&jy=0&product_id=${
          v.product_id
        }`,
        "_self"
      );
      tab.focus();
    },

    ...mapActions(["queryMyCollectionProducts"])
  },
  computed: {
    ...mapState({
      isLoading: state => state.open_product.isLoading,
      my_collection_products: state => state.open_product.my_collection_products
    })
  }
};
</script>
<style lang="scss" scoped>
@import "../../assets/style/_mixins";
@include commonCourseStyle;
.pagination-wrapper {
  clear: left;
  padding-top: 20px;
}
</style>