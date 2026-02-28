<script setup>
/**
 * hmk-wrong3times Component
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
<div v-if="data.length>0" class="grid-item marginTop20">
                    <p class="fc-black fontSize16 bold">{{$t('k1556')}}</p>
                    <div class="marginTop10" style="display: grid;grid-template-columns:repeat(3, 1fr);overflow: auto;max-height: 400px;">
                        <div class="flexDivBetween" v-for="(word,index) in data" style="padding: 5px 40px;" :style="{ background: parseInt(index/3)%2==0?'#F6F7F9':'' }">
                            <p class="fc-black fontSize18">{{word.words}}</p>
                            <p class="fc-gray-light">{{$t('k1557')}}<span class="textRed">{{word.wrongNumber}}</span>{{$t('k685')}}</p>
                        </div>
                    </div>
                </div>
</template>

<style scoped>
/* Component styles */
</style>
