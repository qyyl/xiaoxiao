import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const businessDir = path.join(__dirname, '../src/components/business');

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

function extractSection(content, startPattern, endPattern) {
  const match = content.match(new RegExp(startPattern + '([\\s\\S]*?)' + endPattern));
  return match ? match[1] : '';
}

function convertToVue3(backupContent, fileName) {
  // 提取组件名
  const componentNameMatch = backupContent.match(/Original component:\s*(.+)/);
  const componentName = componentNameMatch ? componentNameMatch[1].trim() : fileName.replace('.vue', '');

  // 提取整个 export default 对象
  const exportMatch = backupContent.match(/export\s+default\s*\{([\s\S]*)\}\s*;?\s*<\/script>\s*$/);
  if (!exportMatch) {
    console.log(`  ⚠️ Could not parse export default in ${fileName}`);
    return null;
  }
  
  const fullContent = exportMatch[1];

  // 提取 props
  let propsSection = '';
  const propsMatch = fullContent.match(/props\s*:\s*\{/);
  if (propsMatch) {
    let braceCount = 1;
    let startIdx = fullContent.indexOf('props:') + propsMatch[0].length;
    let endIdx = startIdx;
    while (braceCount > 0 && endIdx < fullContent.length) {
      if (fullContent[endIdx] === '{') braceCount++;
      if (fullContent[endIdx] === '}') braceCount--;
      endIdx++;
    }
    propsSection = fullContent.substring(startIdx - 1, endIdx);
  }

  // 提取 data
  let dataSection = '';
  const dataMatch = fullContent.match(/data\s*\(\)\s*\{\s*return\s+\{/);
  if (dataMatch) {
    let braceCount = 1;
    let startIdx = fullContent.indexOf('data()') + dataMatch[0].length;
    let endIdx = startIdx;
    while (braceCount > 0 && endIdx < fullContent.length) {
      if (fullContent[endIdx] === '{') braceCount++;
      if (fullContent[endIdx] === '}') braceCount--;
      endIdx++;
    }
    // 找到 data() 的结束括号
    let dataEndIdx = endIdx;
    braceCount = 1;
    while (braceCount > 0 && dataEndIdx < fullContent.length) {
      if (fullContent[dataEndIdx] === '{') braceCount++;
      if (fullContent[dataEndIdx] === '}') braceCount--;
      dataEndIdx++;
    }
    dataSection = fullContent.substring(startIdx, endIdx - 1);
  }

  // 提取 mounted
  let mountedSection = '';
  const mountedMatch = fullContent.match(/mounted\s*\(\)\s*\{/);
  if (mountedMatch) {
    let braceCount = 1;
    let startIdx = fullContent.indexOf('mounted()') + mountedMatch[0].length;
    let endIdx = startIdx;
    while (braceCount > 0 && endIdx < fullContent.length) {
      if (fullContent[endIdx] === '{') braceCount++;
      if (fullContent[endIdx] === '}') braceCount--;
      endIdx++;
    }
    mountedSection = fullContent.substring(startIdx, endIdx - 1);
  }

  // 提取 methods
  let methodsSection = '';
  const methodsMatch = fullContent.match(/methods\s*:\s*\{/);
  if (methodsMatch) {
    let braceCount = 1;
    let startIdx = fullContent.indexOf('methods:') + methodsMatch[0].length;
    let endIdx = startIdx;
    while (braceCount > 0 && endIdx < fullContent.length) {
      if (fullContent[endIdx] === '{') braceCount++;
      if (fullContent[endIdx] === '}') braceCount--;
      endIdx++;
    }
    methodsSection = fullContent.substring(startIdx, endIdx - 1);
  }

  // 提取 watch
  let watchSection = '';
  const watchMatch = fullContent.match(/watch\s*:\s*\{/);
  if (watchMatch) {
    let braceCount = 1;
    let startIdx = fullContent.indexOf('watch:') + watchMatch[0].length;
    let endIdx = startIdx;
    while (braceCount > 0 && endIdx < fullContent.length) {
      if (fullContent[endIdx] === '{') braceCount++;
      if (fullContent[endIdx] === '}') braceCount--;
      endIdx++;
    }
    watchSection = fullContent.substring(startIdx, endIdx - 1);
  }

  // 提取 filters
  let filtersSection = '';
  const filtersMatch = fullContent.match(/filters\s*:\s*\{/);
  if (filtersMatch) {
    let braceCount = 1;
    let startIdx = fullContent.indexOf('filters:') + filtersMatch[0].length;
    let endIdx = startIdx;
    while (braceCount > 0 && endIdx < fullContent.length) {
      if (fullContent[endIdx] === '{') braceCount++;
      if (fullContent[endIdx] === '}') braceCount--;
      endIdx++;
    }
    filtersSection = fullContent.substring(startIdx, endIdx - 1);
  }

  // 提取 template
  let templateSection = '';
  const templateMatch = backupContent.match(/template\s*:\s*`([\s\S]*?)`\s*\}\s*;?\s*<\/script>\s*$/);
  if (templateMatch) {
    templateSection = templateMatch[1];
  }

  // 转换代码
  // 1. 转换 this.xxx 到 state.xxx
  const convertThisToState = (code) => {
    return code
      .replace(/this\.\$(refs|emit|nextTick|i18n|message|confirm|loading|refs)/g, '$1')
      .replace(/this\./g, 'state.')
      .replace(/\$i18n\(/g, 't(')
      .replace(/\$refs\./g, 'refs.')
      .replace(/\$emit\(/g, 'emit(')
      .replace(/\$nextTick/g, 'nextTick')
      .replace(/\$message\./g, 'ElMessage.')
      .replace(/\$confirm\(/g, 'ElMessageBox.confirm(')
      .replace(/\$loading\./g, 'ElLoading.');
  };

  // 2. 转换模板
  const convertTemplate = (template) => {
    return template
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
  };

  // 3. 转换 methods
  const convertMethods = (methods) => {
    if (!methods) return '';
    return methods
      .replace(/(\w+)\s*\(([^)]*)\)\s*\{/g, 'const $1 = ($2) => {')
      .replace(/,\s*const\s+/g, '\nconst ');
  };

  // 4. 转换 watch
  const convertWatch = (watch) => {
    if (!watch) return '';
    return watch
      .replace(/"(\w+)"\s*:\s*\{\s*handler\s*:\s*function\s*\(([^)]*)\)\s*\{/g, 'watch(() => props.$1, ($2) => {')
      .replace(/\}\s*\}\s*,?/g, '});');
  };

  // 5. 转换 filters
  const convertFilters = (filters) => {
    if (!filters) return '';
    return filters
      .replace(/(\w+)\((\w+)\)\s*\{/g, 'const $1 = ($2) => {')
      .replace(/,\s*const\s+/g, '\nconst ');
  };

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
const props = defineProps(${propsSection || '{}'});

// Emits
const emit = defineEmits(['update', 'change', 'click', 'close', 'open', 'submit', 'end', 'play', 'pause']);

// Reactive state
const state = reactive(${dataSection || '{}'});

// Refs
const refs = {};

// Filters (converted to functions)
${convertFiltersToFunctions(filtersSection)}

// Methods
${convertMethodsToFunctions(methodsSection)}

// Watchers
${convertWatchToFunctions(watchSection)}

// Lifecycle hooks
onMounted(() => {
${mountedSection ? convertThisToState(mountedSection) : '  // Component mounted'}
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
${templateSection ? convertTemplate(templateSection) : '  <div>Component template</div>'}
</template>

<style scoped>
/* Component styles */
</style>
`;

  return newContent;
}

function convertFiltersToFunctions(filters) {
  if (!filters) return '// No filters';
  return filters
    .replace(/(\w+)\s*\(([^)]*)\)\s*\{/g, 'const $1 = ($2) => {')
    .replace(/,\s*const\s+/g, '\nconst ')
    .replace(/\$i18n\(/g, 't(');
}

function convertMethodsToFunctions(methods) {
  if (!methods) return '// No methods';
  return methods
    .replace(/(\w+)\s*\(([^)]*)\)\s*\{/g, 'const $1 = ($2) => {')
    .replace(/,\s*const\s+/g, '\nconst ')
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

function convertWatchToFunctions(watch) {
  if (!watch) return '// No watchers';
  return watch
    .replace(/"(\w+)"\s*:\s*\{\s*handler\s*:\s*function\s*\(([^)]*)\)\s*\{/g, 'watch(() => props.$1, ($2) => {')
    .replace(/(\w+)\s*:\s*\{/g, 'watch(() => state.$1, () => {')
    .replace(/\}\s*\}\s*,?/g, '});')
    .replace(/this\.\$/g, '')
    .replace(/this\./g, 'state.')
    .replace(/\$i18n\(/g, 't(')
    .replace(/\$refs\./g, 'refs.')
    .replace(/\$emit\(/g, 'emit(')
    .replace(/\$nextTick/g, 'nextTick');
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
    if (newContent) {
      fs.writeFileSync(targetPath, newContent, 'utf-8');
      console.log(`✅ Converted: ${componentName}.vue`);
      convertedCount++;
    } else {
      console.log(`⚠️ Skipped: ${componentName}.vue (parse error)`);
      errorCount++;
    }
  } catch (error) {
    console.log(`❌ Error converting ${componentName}.vue: ${error.message}`);
    errorCount++;
  }
}

console.log(`\n📊 Conversion Summary:`);
console.log(`   ✅ Converted: ${convertedCount}`);
console.log(`   ⚠️ Skipped: ${errorCount}`);
console.log(`   📁 Total: ${businessComponents.length}`);
