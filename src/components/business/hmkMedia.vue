<script setup>
/**
 * hmk-media Component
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

        const init = () => {
            var o = document.getElementById("hmkVideo");
            const if = (!o) => {
                return
            }

            var width = o.offsetWidth-100; //宽度

            new ZVideo({
                id: '#hmkVideo',
                width: width, //视频宽度
                height:  width /  16 * 9, //视频高度
                playbackRates: [0.7, 1.0, 1.5, 2.0], //播放速度, 暂时没开发
                autoplay: false, //如果true,浏览器准备好时开始播放。
                muted: false, // 静音。
                loop: false, // 导致视频一结束就重新开始。
                poster: null, //封面
                sources: state.medias
            })
        },
    

// Watchers
// No watchers

// Lifecycle hooks
onMounted(() => {

        state.init()
    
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
<div class="grid-item marginTop20" v-if="medias && medias.length>0">
                        <p class="fc-black fontSize16 bold">{{$t('k1561')}}</p>
                        <div id="hmkVideo" style="width: 100%;margin-top: 10px;"></div>
                    </div>
</template>

<style scoped>
/* Component styles */
</style>
