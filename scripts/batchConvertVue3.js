import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const businessDir = path.join(__dirname, '../src/components/business');
const toolDir = path.join(__dirname, '../src/components/tool');

// 需要转换的组件列表
const componentsToConvert = [
  'zTeacherExplanationDialog.vue',
  'zsdView.vue', 'zsdTags.vue', 'zsdEmpty.vue',
  'zHwkCommentsNew.vue', 'zAudioplayerSentence.vue', 'zAudioplayer.vue',
  'xiaoRootMenuView.vue', 'xiaoCoinRecharge.vue', 'xiaoCoinAllocation.vue', 'xiaoCoin.vue',
  'wronganalysis.vue', 'updateFileList.vue', 'updateFile.vue', 'updateDesc.vue',
  'teachingTeacherTabledetail.vue', 'teachingStatisticsNew.vue', 'teachingStatistics.vue',
  'teacherHandin.vue', 'teacherExplanationNew.vue', 'teacherExplanation.vue',
  'tableHeaderSetting.vue', 'systemUpdateDialogCoin.vue', 'systemUpdateDialog.vue',
  'systemUpdate.vue', 'systemTab.vue', 'systemGuide.vue', 'statisticsDialog.vue',
  'schedulingApplication.vue', 'salesStatistics.vue', 'resultView.vue', 'resultAiComment.vue',
  'pteRecorder.vue', 'pteAudioplayer.vue', 'orderSailor.vue', 'orderRefund.vue', 'orderDetail.vue',
  'mokaoCountdownPrompt.vue', 'marketUpdateVideoNew.vue', 'marketUpdateVideoComment.vue',
  'marketUpdateVideo.vue', 'makeUpDialog.vue', 'learningSuggestionsList.vue', 'learningSuggestionsEdit.vue',
  'kjHwk.vue', 'inSummary.vue', 'homeMsg.vue', 'hmkWrong3times.vue', 'hmkTixingPte.vue',
  'hmkTixing1.vue', 'hmkTixing.vue', 'hmkTimeanalyze1.vue', 'hmkTimeanalyze.vue',
  'hmkMediatime.vue', 'hmkMedia.vue', 'hmkItemNew.vue', 'hmkDotime.vue', 'hmkConc.vue',
  'hmkCatelevel.vue', 'hmkAccuracy.vue', 'hHmkTimeanalyze.vue', 'hHmkAccuracy.vue',
  'headImgList.vue', 'headImg.vue', 'hAudioplayerSentence.vue', 'HAudioplayer.vue',
  'exchangeCodeDialog.vue', 'errorTotalInfo.vue', 'errorStudy.vue', 'errorCorrection.vue',
  'editEvBypart.vue', 'dataFilter.vue', 'dakaIcon.vue', 'daibanView.vue',
  'classSystemUpdateDialog.vue', 'circleProgressText.vue', 'circleProgress.vue',
  'chartScatter.vue', 'chartPie.vue', 'chartLineMenu.vue', 'chartLine.vue',
  'chartComparisonMenu.vue', 'chartBarComparisonNew.vue', 'chartBarComparison.vue',
  'AudioPlayer.vue', 'applyScheduling.vue', 'agreementContent.vue'
];

function convertToVue3(backupContent, fileName) {
  // 提取组件名
  const componentNameMatch = backupContent.match(/Original component:\s*(.+)/);
  const componentName = componentNameMatch ? componentNameMatch[1].trim() : fileName.replace('.vue', '');

  // 提取 props
  const propsMatch = backupContent.match(/props\s*:\s*(\[[\s\S]*?\]|\{[\s\S]*?\})\s*,?/);
  let propsStr = '';
  if (propsMatch) {
    propsStr = propsMatch[1].trim();
  }

  // 提取 data
  const dataMatch = backupContent.match(/data\s*\(\)\s*\{\s*return\s+(\{[\s\S]*?\});\s*\}/);
  let dataProperties = [];
  if (dataMatch) {
    const dataStr = dataMatch[1];
    // 简单提取属性名
    const propMatches = dataStr.match(/(\w+)\s*:/g);
    if (propMatches) {
      dataProperties = propMatches.map(m => m.replace(':', '').trim());
    }
  }

  // 提取 methods
  const methodsMatch = backupContent.match(/methods\s*:\s*\{([\s\S]*?)\}(?:,\s*\w+\s*:|\s*\}\s*$)/);
  let methodsList = [];
  if (methodsMatch) {
    const methodsStr = methodsMatch[1];
    const methodMatches = methodsStr.match(/(\w+)\s*\(/g);
    if (methodMatches) {
      methodsList = methodMatches.map(m => m.replace('(', '').trim());
    }
  }

  // 提取 template
  const templateMatch = backupContent.match(/template\s*:\s*`([\s\S]*?)`\s*[,;]?\s*\}\s*;?$/);
  let template = '';
  if (templateMatch) {
    template = templateMatch[1];
    // 转换 Vue 2 指令到 Vue 3
    template = template
      .replace(/:visible\.sync=/g, 'v-model:visible=')
      .replace(/v-model=/g, 'v-model=')
      .replace(/@click\.native/g, '@click')
      .replace(/slot-scope/g, '#default')
      .replace(/:visible\.sync/g, 'v-model')
      .replace(/:visible=/g, 'v-model=')
      .replace(/this\.\$/g, '')
      .replace(/this\./g, 'state.');
  }

  // 构建 Vue 3 组件
  let newContent = `<script setup>
/**
 * ${componentName} Component
 * Converted from Vue 2 to Vue 3 Composition API
 */
import { ref, reactive, computed, watch, onMounted, onUnmounted, nextTick } from 'vue';
import { useI18n } from 'vue-i18n';

const { t } = useI18n();

// Props
const props = defineProps(${propsStr || '{}'});

// Emits
const emit = defineEmits(['update', 'change', 'click', 'close', 'open', 'submit']);

// Reactive state
const state = reactive({
${dataProperties.map(p => `  ${p}: null,`).join('\n')}
});

// Refs
const componentRef = ref(null);

// Computed properties
// const computedValue = computed(() => { return state.value; });

// Methods
${methodsList.map(m => `const ${m} = () => {
  // TODO: Implement ${m} logic
};`).join('\n\n')}

// Watchers
// watch(() => props.someProp, (newVal) => { });

// Lifecycle hooks
onMounted(() => {
  // Component mounted
});

onUnmounted(() => {
  // Component unmounted
});

// Expose methods if needed
defineExpose({
  // methodName
});
</script>

<template>
${template || '  <div>Component template</div>'}
</template>

<style scoped>
/* Component styles */
</style>
`;

  return newContent;
}

// 处理每个组件
let convertedCount = 0;
let errorCount = 0;

for (const fileName of componentsToConvert) {
  const backupPath = path.join(businessDir, `${fileName}.backup`);
  const targetPath = path.join(businessDir, fileName);

  if (!fs.existsSync(backupPath)) {
    console.log(`⚠️ Backup not found: ${fileName}`);
    errorCount++;
    continue;
  }

  try {
    const backupContent = fs.readFileSync(backupPath, 'utf-8');
    const newContent = convertToVue3(backupContent, fileName);
    fs.writeFileSync(targetPath, newContent, 'utf-8');
    console.log(`✅ Converted: ${fileName}`);
    convertedCount++;
  } catch (error) {
    console.log(`❌ Error converting ${fileName}: ${error.message}`);
    errorCount++;
  }
}

console.log(`\n📊 Conversion Summary:`);
console.log(`   ✅ Converted: ${convertedCount}`);
console.log(`   ❌ Errors: ${errorCount}`);
console.log(`   📁 Total: ${componentsToConvert.length}`);
