<script setup>
/**
 * hmk-tixing-1 Component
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
<div class="grid-item marginTop20" style="position: relative;" v-if="data && data.length>0">
                <p class="fc-black fontSize16 fw600">{{$t('k1574')}}</p>
                <div class="flexDiv" style="position: absolute;top:30px;right: 20px;">
                    <div class="smallGreenPoint"></div>
                    <p class="marginRight20 fc-gray-deep fontSize12">GOOD</p>
                    <div class="smallYellowPoint"></div>
                    <p class="marginRight20 fc-gray-deep fontSize12">FAIR</p>
                    <div class="smallRedPoint"></div>
                    <p class="fc-gray-deep fontSize12">WEAK</p>
                </div>
                    <el-tabs v-model="tabName" class="tixingTab marginTop20">
                        <el-tab-pane :label="cate.tag" :name="index+''" v-for="(cate,index) in data">
                            <div class="" style="padding: 0 20px 20px;">
                                <div style="display: grid;grid-template-columns:repeat(4, 1fr);margin:0 100px;">
                                    <p class="marginTop20" v-if="cate.levelAbility.length==0">{{$t('k1575')}}</p>
                                    <div class="flexDiv" style="float: left;margin-top: 20px;" v-for="item in cate.levelAbility">
                                        <div v-if="item.value==3" class="bigGreenPoint"></div>
                                        <div v-else-if="item.value==2" class="bigYellowPoint"></div>
                                        <div v-else-if="item.value==1" class="bigRedPoint"></div>
                                        <div v-else-if="item.value==0" class="bigRedPoint"></div>
                                        <p style="margin-right: 50px;">{{item.name}}</p>
                                    </div>
                                </div>

                            </div>
                        </el-tab-pane>
                    </el-tabs>
            </div>
</template>

<style scoped>
/* Component styles */
</style>
