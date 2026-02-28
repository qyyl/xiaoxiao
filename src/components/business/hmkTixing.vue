<script setup>
/**
 * hmk-tixing Component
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
            tabName:"0",
        );

// Refs
const refs = {};

// Filters (converted to functions)
// No filters

// Methods


    

// Watchers
// No watchers

// Lifecycle hooks
onMounted(() => {
  // Component mounted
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
<div class="hmk-tixing-new grid-item marginTop20" style="position: relative;" v-if="data">
                <p class="fc-black fontSize16 fw600">{{$t('k1574')}}</p>
                <div class="flexDiv" style="position: absolute;top:30px;right: 20px;">
                    <div class="smallGreenPoint" style="background: #01A75D"></div>
                    <p class="marginRight20 fc-gray-deep fontSize12">GOOD</p>
                    <div class="smallYellowPoint"></div>
                    <p class="marginRight20 fc-gray-deep fontSize12">FAIR</p>
                    <div class="smallRedPoint"></div>
                    <p class="fc-gray-deep fontSize12">WEAK</p>
                </div>
                    <el-tabs v-model="tabName" class="tixingTab marginTop20">
                        <el-tab-pane :label="cate.tag" :name="index+''" v-for="(cate,index) in data">
                            <div style="padding: 0 20px 20px;">
                                <div class="x-flex-box x-flex-wrap">
                                    <p class="marginTop20" v-if="!cate.levelAbility || cate.levelAbility.length==0">{{$t('k1575')}}</p>
                                    <template v-else> 
                                        <div class="hmk-tixing-content" style="float: left;margin-top: 20px;" :style="{ paddingBottom: ['口语','写作','Speaking','Writing'].indexOf(cate.tag)>-1?'0px':'22px'}"  v-for="item in cate.levelAbility">
                                            <div v-if="item.value==3" class="lin-w bigGreenPoint"></div>
                                            <div v-else-if="item.value==2" class="lin-w bigYellowPoint"></div>
                                            <div v-else-if="item.value==1" class="lin-w bigRedPoint"></div>
                                            <div v-else-if="item.value==0" class="lin-w bigRedPoint"></div>
                                            <p style="margin-right: 50px;">{{item.name}}</p>
                                            <div v-if="['口语','写作','Speaking','Writing'].indexOf(cate.tag)==-1" class="hmk-tixing-tongji x-flex-box x-flex-center"> 
                                                <span class="x-flex-box x-flex-center"><img src="/org/image/check-success.png" style="width: 17px;margin-right: 5px"><span class="x-color-5 xiao-font-12">{{item.correctNum || 0}}</span></span>
                                                <span class="x-flex-box x-flex-center xiao-margin-l-5"><img src="/org/image/check-red.png" style="width: 17px;margin-right: 5px"><span class="x-color-5 xiao-font-12">{{item.wrongNum || 0}}</span></span>
                                            </div>
                                        </div>
                                    </template>
                                </div>

                            </div>
                        </el-tab-pane>
                    </el-tabs>
            </div>
</template>

<style scoped>
/* Component styles */
</style>
