<template>
    <div class="dscj-my-collections new-my-collections">
        <div class="dscj-my-course-header">
            <span @click="handleQueryLearn(1)" class="isSelected">全部课程</span>
            <!--<span :class="{'isSelected': isSelected == 2}" @click="handleQueryLearn(2)">已学完</span>-->
        </div>
        <div class="dscj-my-course-body">
            <loadingIndicator v-show="isLoading"></loadingIndicator>
            <div class="left">
                <section v-if="isSelected == 1 && !isLoading && (my_collection_products.fav && my_collection_products.fav.length > 0)">
                    <div :key="index" v-for="(item, index) in (my_collection_products.fav && my_collection_products.fav)" class="public-course-item-wrap">
                         <course-item :courseItem="item" :style="{'marginRight': (index+1) % 3 != 0 ? '14px' : ''}"/>
                    </div>
                </section>
                <empty currentEmptyId="6" v-if="isSelected == 1 && !isLoading && (my_collection_products.fav && my_collection_products.fav.length == 0)"></empty>
            </div>
        </div>
        <div class="pagination-wrapper">
          <common-pagination :total="100" @on-page-change="handlePageChange" :currentPage="1"/>
        </div>
    </div>
</template>
<script>
import { mapActions, mapState } from "vuex";

import DscjEmptyCourse from "@/components/DscjEmptyCourse.vue";
import CourseItem from "@/components/CourseItem";
import LoadingIndicator from "@/components/LoadingIndicator";
import CommonPagination from "@/components/CommonPagination";
export default {
  components: {
    'empty': DscjEmptyCourse,
    'loadingIndicator': LoadingIndicator,
    "course-item": CourseItem,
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
    handleQueryLearn(v) {
      this.isSelected = v;
    },
    handlePageChange() {},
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
<style lang="scss">
.new-my-collections {
  .pagination-wrapper{
    margin-top: 30px;
  }
  .course-item {
    width: 224px;
    .course-item-top-wrapper {
      height: 134.5px;
    }
    .course-item-bottom-wrapper {
      p:first-child {
        padding-top: 10px;
        font-size: 14px;
        min-height: 42px;
      }
      .price,
      .free {
        font-size: 10px;
      }
      .update {
        font-size: 10px;
      }
      .course-item-bottom {
        padding-bottom: 10px;
      }
    }
  }
}
</style>

<style lang="scss" scoped>
@import "../../assets/style/_mixins";
@include commonCourseStyle;
</style>