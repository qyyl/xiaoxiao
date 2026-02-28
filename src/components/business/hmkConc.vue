<script setup>
/**
 * hmk-conc Component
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
const state = reactive({});

// Refs
const refs = {};

// Filters (converted to functions)
// No filters

// Methods
// No methods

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
<div v-if="conc && conc.concLevel" class="marginTop20" style="background: #FFFFFF;box-shadow: 0px 2px 8px 0px rgba(0, 0, 0, 0.08);border-radius: 8px;padding: 30px 0 30px 30px;">
                    <p class="fc-black fontSize16 bold">{{$t('k1542')}}</p>
                   <div class="flexDivBetween" style="padding: 0 15%;">
                           <img :src="'/org/image/'+conc.concLevel.toLowerCase()+'face.png'" width="88"/>
                           <img :src="'/org/image/'+conc.concLevel.toLowerCase()+'face.png'" width="88"/>
                           <div class="flexColumnDivCenter">
                                <img :src="'../components/public/'+conc.concLevel.toLowerCase()+'.png'" width="142"/>
                                <div class="flexDiv fc-gray-light marginTop5 x-title-14 x-color-1">{{$t('k1543')}}<span class="textRed">{{conc.countSneak}}</span>
                                    <el-popover
                                        placement="bottom"
                                        width="300"
                                        trigger="hover">
                                    <p class="textColor_blue">{{$t('k1544')}}</p>
                                    <p>{{$t('k1545')}}</p>
                                    <p class="textColor_blue" style="margin-top: 10px;">{{$t('k1543')}}</p>
                                    <p >{{$t('k1546')}}</p>
                                    <i #reference class="el-icon-warning-outline marginLeft10"></i>
                                </el-popover>
                                </div>
                            </div>
                           <img :src="'/org/image/'+conc.concLevel.toLowerCase()+'face.png'" width="88"/>
                           <img :src="'/org/image/'+conc.concLevel.toLowerCase()+'face.png'" width="88"/>
                    </div>
                </div>
</template>

<style scoped>
/* Component styles */
</style>
