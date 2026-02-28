import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const businessDir = path.join(__dirname, '../src/components/business');
const toolDir = path.join(__dirname, '../src/components/tool');

// 获取所有有备份文件的组件
function getComponentsWithBackup(dir) {
  const files = fs.readdirSync(dir);
  const components = [];
  for (const file of files) {
    if (file.endsWith('.vue.backup')) {
      const componentName = file.replace('.vue.backup', '');
      components.push(componentName);
    }
  }
  return components;
}

function convertToVue3(backupContent, fileName) {
  // 提取组件名
  const componentNameMatch = backupContent.match(/Original component:\s*(.+)/);
  const componentName = componentNameMatch ? componentNameMatch[1].trim() : fileName.replace('.vue', '');

  // 提取 props
  const propsMatch = backupContent.match(/props\s*:\s*\{([\s\S]*?)\}\s*,\s*(?:data|mounted|methods|watch)/);
  let propsStr = '';
  if (propsMatch) {
    propsStr = '{' + propsMatch[1] + '}';
  }

  // 提取 data
  const dataMatch = backupContent.match(/data\s*\(\)\s*\{\s*return\s+(\{[\s\S]*?\});\s*\}/);
  let dataStr = '';
  if (dataMatch) {
    dataStr = dataMatch[1];
  }

  // 提取 methods
  const methodsMatch = backupContent.match(/methods\s*:\s*\{([\s\S]*?)\}\s*,\s*(?:filters|watch|beforeDestroy|template)/);
  let methodsStr = '';
  if (methodsMatch) {
    methodsStr = methodsMatch[1];
  }

  // 提取 watch
  const watchMatch = backupContent.match(/watch\s*:\s*\{([\s\S]*?)\}\s*,\s*(?:beforeDestroy|template)/);
  let watchStr = '';
  if (watchMatch) {
    watchStr = watchMatch[1];
  }

  // 提取 filters
  const filtersMatch = backupContent.match(/filters\s*:\s*\{([\s\S]*?)\}\s*,\s*(?:watch|beforeDestroy|template)/);
  let filtersStr = '';
  if (filtersMatch) {
    filtersStr = filtersMatch[1];
  }

  // 提取 mounted
  const mountedMatch = backupContent.match(/mounted\s*\(\)\s*\{([\s\S]*?)\}\s*,\s*(?:methods|filters|watch)/);
  let mountedStr = '';
  if (mountedMatch) {
    mountedStr = mountedMatch[1];
  }

  // 提取 template
  const templateMatch = backupContent.match(/template\s*:\s*`([\s\S]*?)`\s*\}\s*;?\s*<\/script>\s*$/);
  let template = '';
  if (templateMatch) {
    template = templateMatch[1];
    // 转换 Vue 2 到 Vue 3
    template = template
      .replace(/:visible\.sync=/g, 'v-model:visible=')
      .replace(/:visible\.sync/g, 'v-model')
      .replace(/:visible=/g, 'v-model=')
      .replace(/@click\.native/g, '@click')
      .replace(/slot-scope/g, '#default')
      .replace(/slot="(.+?)"/g, '#$1')
      .replace(/this\.\$/g, '')
      .replace(/this\./g, 'state.')
      .replace(/\$i18n\(/g, 't(')
      .replace(/\$refs\./g, 'refs.')
      .replace(/\$emit\(/g, 'emit(')
      .replace(/\$nextTick/g, 'nextTick')
      .replace(/\$message\./g, 'ElMessage.')
      .replace(/\$confirm\(/g, 'ElMessageBox.confirm(')
      .replace(/\$loading\./g, 'ElLoading.');
  }

  // 转换 data 属性为 reactive
  let dataProperties = [];
  if (dataStr) {
    // 提取属性名
    const propMatches = dataStr.match(/(\w+)\s*:/g);
    if (propMatches) {
      dataProperties = propMatches.map(m => m.replace(':', '').trim());
    }
  }

  // 转换 methods
  let methodsList = [];
  if (methodsStr) {
    // 提取方法名
    const methodMatches = methodsStr.match(/(\w+)\s*\(/g);
    if (methodMatches) {
      methodsList = methodMatches.map(m => m.replace('(', '').trim());
    }
  }

  // 构建 Vue 3 组件
  let newContent = `<script setup>
/**
 * ${componentName} Component
 * Converted from Vue 2 to Vue 3 Composition API
 */
import { ref, reactive, computed, watch, onMounted, onUnmounted, nextTick } from 'vue';
import { useI18n } from 'vue-i18n';
import { ElMessage, ElMessageBox, ElLoading } from 'element-plus';

const { t } = useI18n();

// Props
const props = defineProps(${propsStr || '{}'});

// Emits
const emit = defineEmits(['update', 'change', 'click', 'close', 'open', 'submit', 'end', 'play', 'pause']);

// Refs
const refs = {
${dataProperties.filter(p => !p.includes(' ')).map(p => `  ${p}: ref(null),`).join('\n')}
};

// Reactive state
const state = reactive(${dataStr || '{}'});

// Computed properties
${filtersStr ? '// Filters converted to computed\n' + filtersStr.replace(/(\w+)\((\w+)\)\s*\{/g, 'const $1 = computed(() => {') : ''}

// Methods
${methodsStr ? methodsStr.replace(/(\w+)\s*\(([^)]*)\)\s*\{/g, 'const $1 = ($2) => {').replace(/this\./g, 'state.').replace(/this\$/g, '') : ''}

// Watchers
${watchStr ? watchStr.replace(/"(\w+)"\s*:\s*\{/g, 'watch(() => props.$1, (val, oldval) => {').replace(/handler\s*:\s*function\s*\(([^)]*)\)\s*\{/g, '(').replace(/\}\s*\}\s*,?/g, '});') : ''}

// Lifecycle hooks
onMounted(() => {
${mountedStr ? mountedStr.replace(/this\./g, 'state.').replace(/this\$/g, '') : '  // Component mounted'}
});

onUnmounted(() => {
  // Component unmounted
});

// Expose methods if needed
defineExpose({
${methodsList.map(m => `  ${m},`).join('\n')}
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

// 处理 business 目录
const businessComponents = getComponentsWithBackup(businessDir);
console.log(`Found ${businessComponents.length} business components with backup files\n`);

let convertedCount = 0;
let errorCount = 0;

for (const componentName of businessComponents) {
  const backupPath = path.join(businessDir, `${componentName}.vue.backup`);
  const targetPath = path.join(businessDir, `${componentName}.vue`);

  try {
    const backupContent = fs.readFileSync(backupPath, 'utf-8');
    const newContent = convertToVue3(backupContent, componentName);
    fs.writeFileSync(targetPath, newContent, 'utf-8');
    console.log(`✅ Converted: ${componentName}.vue`);
    convertedCount++;
  } catch (error) {
    console.log(`❌ Error converting ${componentName}.vue: ${error.message}`);
    errorCount++;
  }
}

console.log(`\n📊 Conversion Summary:`);
console.log(`   ✅ Converted: ${convertedCount}`);
console.log(`   ❌ Errors: ${errorCount}`);
console.log(`   📁 Total: ${businessComponents.length}`);
