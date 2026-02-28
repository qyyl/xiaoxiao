<script setup>
/**
 * hmk-catelevel Component
 * Converted from Vue 2 to Vue 3 Composition API
 */
import { ref, reactive, computed, watch, onMounted, onUnmounted, nextTick } from 'vue';
import { useI18n } from 'vue-i18n';
import { ElMessage, ElMessageBox, ElLoading } from 'element-plus';

const { t } = useI18n();

// Props
const props = defineProps({});

// Emits
const emit = defineEmits(['update', 'change', 'click', 'close', 'open', 'submit', 'end', 'play', 'pause']);

// Reactive state
const state = reactive(
            levels:{1:"below basic",2:"basic",3:"low-intermediate",4:"high-intermediate",5:"advanced"},
            showSingleInput:false,
            editEvbypartParams:{},
        );

// Refs
const refs = {};

// Filters (converted to functions)
// No filters

// Methods

        const showSingleInputDialog = (cate,index) => {
            state.editEvbypartParams.section = cate.id
            state.editEvbypartParams.title = cate.tag//当前正在编辑的是阅读还是写作
            state.editEvbypartParams.ev = cate.levelEvaluate.evaluation//评价文字
            state.editEvbypartParams.index = index//当前正在编辑的下标
            state.showSingleInput = true
        },
        //老师修改分项评价提交成功监听
        const onEvByPartSubmit = (text,index) => {
            emit('submit', text,index)
        },
    

// Watchers

        params(){
            state.editEvbypartParams = state.params
        }
    

// Lifecycle hooks
onMounted(() => {

        state.editEvbypartParams = state.params
    
});

onUnmounted(() => {
  // Component unmounted
});

// Expose methods if needed
defineExpose({
  // Exposed methods
});
</script>

<template>
 <div :class="{'hmk-catelevel-new': isNew}" class="grid-item marginTop20" v-if="data && data.length>0">
            <edit-ev-bypart :show.sync="showSingleInput" :params="editEvbypartParams" @submit = "onEvByPartSubmit"></edit-ev-bypart>
                <p class="fc-black fontSize16 fw600">{{$t('k1409')}}</p>
               <div class="flexDivBetween">
                   <div style="width: 480px;">
                       <div class="marginTop20" v-for="cate in data">
                           <div class="flexDivBetween fontSize16">
                               <p class="fc-gray-deep">{{cate.tag}}</p>
                               <p class="fc-black fw500" style="margin-right: 8px;">{{levels[cate.levelEvaluate.level]}}</p>
                           </div>
                           <div class="flex marginTop10">
                               <div v-if="cate.levelEvaluate.level==1" class="rectangle1" v-for="item in cate.levelEvaluate.level"></div>
                               <div v-if="cate.levelEvaluate.level==2" class="rectangle2" v-for="item in cate.levelEvaluate.level"></div>
                               <div v-if="cate.levelEvaluate.level==3" class="rectangle3" v-for="item in cate.levelEvaluate.level"></div>
                               <div v-if="cate.levelEvaluate.level==4" class="rectangle4" v-for="item in cate.levelEvaluate.level"></div>
                               <div v-if="cate.levelEvaluate.level==5" class="rectangle5" v-for="item in cate.levelEvaluate.level"></div>
                                   <div class="rectangleGray" v-for="item in (5-cate.levelEvaluate.level)"></div>
                           </div>
                       </div>
                   </div>
                   <div class="marginTop20" style="margin-left: 30px;min-width: 50%;">
                       <div :class="index==0?'flexDiv':'flexDiv marginTop20'" style="padding-bottom: 20px;" :style="data.length==1?'':'border-bottom: 1px solid #F1F3F8;'" v-for="(cate,index) in data">
                           <p class="fc-black fw500 fontSize16 marginRight10" :style="{ minWidth: [0,5,100].indexOf(role)<0?'55px':'45px'}">{{cate.tag}}<i v-if="[0,5,100].indexOf(role)<0 && handin" class="el-icon-edit textBlue marginLeft5 cursorPointer" @click="showSingleInputDialog(cate,index)"></i></p>
                           <p v-if="cate.levelEvaluate.evaluation" class="fc-gray-deep x-pre-line" style="font-size: 12px;flex-grow:1;">{{cate.levelEvaluate.evaluation}}</p>
                           <p v-else class="fc-gray-deep" style="font-size: 12px;flex-grow:1;">{{$t('k1576')}}</p>
                       </div>
                   </div>
               </div>
            </div>
</template>

<style scoped>
/* Component styles */
</style>
