import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const componentsFile = path.join(__dirname, '../org/js/components.js');
const toolOutputDir = path.join(__dirname, '../src/components/tool');
const businessOutputDir = path.join(__dirname, '../src/components/business');

// 工具组件列表（可复用的基础组件）
const toolComponents = [
  'audio-player', 'audio-player-1', 'camera', 'download-chrome',
  'drag-sort-table', 'dropdown-number-input', 'dropdown-input',
  'empty', 'empty1', 'empty-view', 'z-date', 'z-no-data',
  'z-filter', 'd-filter', 'h-filter', 'z-filter-tag', 'c-filter-tag',
  'z-filter-tree', 'z-filter-single', 'h-filter-single', 'z-filter-cascader',
  'z-daily', 'help-search', 'user-pool-table-header', 'audio-cut',
  'z-calendar', 'z-dialog', 'z-dropdown-checkbox', 'z-dropdown-radio',
  'z-file', 'z-note', 'z-tags', 'z-week-picker', 'z-textarea-input',
  'z-help', 'z-avatar', 'z-cone', 'xiao-title-bar', 'select-input1',
  'word-audio-play', 'help-button', 'hwk-drag-width', 'select-option-editdel',
  'z-filter-date-picker', 'x-daterange-picker', 'h-filter-date-picker',
  'z-number-input', 'pdf-view', 'sat-result-pdf', 'pdf-level', 'tpo-result-pdf',
  'top-result-pdf-feedback', 'top-result-pdf-feedback1', 'top-result-pdf-qr',
  'xiao-cascader', 'h-validate', 'c-checkbox', 'c-edit-input',
  'ai-coin-btn', 'ai-coin-btn-color', 'avatar-group', 'file-enclosure',
  'pdf-views', 'z-full-dialog', 'password-verification', 'c-radio-group',
  'z-cascader-filter', 'vue-carousel', 'vue-img-carousel', 'scale-img',
  'recorder-map3', 'img-icon-hover', 'radio-view', 'upload-pic',
  'upload-img-list', 'file-list-dialog', 'cloud-disk-upload',
  'cloud-disk-update-file', 'language-change'
];

// 读取原始文件
const content = fs.readFileSync(componentsFile, 'utf-8');

// 提取 cookie 工具函数
const cookieMatch = content.match(/var _cookie = \{[\s\S]*?^    \}$/m);
if (cookieMatch) {
  const cookieUtil = cookieMatch[0].replace('var _cookie = ', 'export const cookie = ');
  fs.writeFileSync(path.join(__dirname, '../src/utils/cookie.js'), cookieUtil + ';\n', 'utf-8');
  console.log('Extracted: cookie utility');
}

// 提取 realFormatSecond 函数
const realFormatSecondMatch = content.match(/function realFormatSecond\(second\) \{[\s\S]*?^        \}$/m);

// 解析组件
const componentRegex = /Vue\.component\(['"]([^'"]+)['"]\s*,\s*(\{[\s\S]*?\}\s*\}\s*\})/g;
let match;
const components = [];

// 由于正则无法完美匹配嵌套的大括号，我们需要用更智能的方式
const lines = content.split('\n');
let i = 0;

while (i < lines.length) {
  const line = lines[i];
  const componentMatch = line.match(/Vue\.component\(['"]([^'"]+)['"]\s*,\s*(\{)?/);
  
  if (componentMatch) {
    const componentName = componentMatch[1];
    let braceCount = componentMatch[2] ? 1 : 0;
    let componentCode = '';
    let startIdx = i;
    
    // 如果当前行没有开始大括号，查找下一行
    if (braceCount === 0) {
      i++;
      while (i < lines.length && !lines[i].includes('{')) {
        i++;
      }
      if (i < lines.length) {
        braceCount = 1;
        componentCode = lines.slice(startIdx, i + 1).join('\n');
      }
    } else {
      componentCode = lines[i];
    }
    
    // 继续读取直到大括号平衡
    i++;
    while (i < lines.length && braceCount > 0) {
      const currentLine = lines[i];
      componentCode += '\n' + currentLine;
      
      // 计算大括号
      for (const char of currentLine) {
        if (char === '{') braceCount++;
        if (char === '}') braceCount--;
      }
      
      i++;
    }
    
    components.push({
      name: componentName,
      code: componentCode
    });
  } else {
    i++;
  }
}

console.log(`Found ${components.length} components`);

// 转换组件为 Vue 3 格式
function convertToVue3(componentName, componentCode) {
  // 移除 Vue.component 包装
  let code = componentCode.replace(/Vue\.component\(['"][^'"]+['"]\s*,\s*/, '');
  
  // 提取 props
  const propsMatch = code.match(/props\s*:\s*(\{[\s\S]*?\})\s*,/);
  const props = propsMatch ? propsMatch[1] : '{}';
  
  // 提取 data
  const dataMatch = code.match(/data\s*\(\)\s*\{[\s\S]*?return\s+(\{[\s\S]*?\});\s*\}/);
  const data = dataMatch ? dataMatch[1] : '{}';
  
  // 提取 computed
  const computedMatch = code.match(/computed\s*:\s*(\{[\s\S]*?\})\s*,/);
  const computed = computedMatch ? computedMatch[1] : '{}';
  
  // 提取 methods
  const methodsMatch = code.match(/methods\s*:\s*(\{[\s\S]*?\})\s*,/);
  const methods = methodsMatch ? methodsMatch[1] : '{}';
  
  // 提取 template
  const templateMatch = code.match(/template\s*:\s*`([\s\S]*?)`\s*\}\s*\)?;?$/);
  const template = templateMatch ? templateMatch[1] : '';
  
  // 提取 watch
  const watchMatch = code.match(/watch\s*:\s*(\{[\s\S]*?\})\s*,/);
  const watch = watchMatch ? watchMatch[1] : '';
  
  // 提取 created
  const createdMatch = code.match(/created\s*\(\)\s*\{([\s\S]*?)\},?/);
  const created = createdMatch ? createdMatch[1] : '';
  
  // 提取 mounted
  const mountedMatch = code.match(/mounted\s*\(\)\s*\{([\s\S]*?)\},?/);
  const mounted = mountedMatch ? mountedMatch[1] : '';
  
  // 构建 Vue 3 组件
  let scriptContent = '';
  
  // 添加 setup 导入
  scriptContent += `<script setup>\n`;
  scriptContent += `import { ref, computed, watch, onMounted, onCreated } from 'vue';\n\n`;
  
  // 添加 props
  if (props && props !== '{}') {
    scriptContent += `const props = defineProps(${props});\n\n`;
  }
  
  // 添加 data
  if (data && data !== '{}') {
    scriptContent += `// Reactive data\n`;
    scriptContent += `const state = ref(${data});\n\n`;
  }
  
  // 添加 computed
  if (computed && computed !== '{}') {
    scriptContent += `// Computed properties\n`;
    // 简化处理，实际应该解析每个 computed
    scriptContent += `// TODO: Convert computed properties\n\n`;
  }
  
  // 添加 methods
  if (methods && methods !== '{}') {
    scriptContent += `// Methods\n`;
    // 简化处理
    scriptContent += `// TODO: Convert methods\n\n`;
  }
  
  // 添加生命周期
  if (created) {
    scriptContent += `// onCreated hook\n`;
    scriptContent += `// TODO: Convert created hook\n\n`;
  }
  
  if (mounted) {
    scriptContent += `onMounted(() => {\n`;
    scriptContent += `  // TODO: Convert mounted hook\n`;
    scriptContent += `});\n\n`;
  }
  
  scriptContent += `</script>\n\n`;
  
  // 添加 template
  if (template) {
    scriptContent += `<template>\n${template}</template>\n\n`;
  }
  
  // 添加 scoped style
  scriptContent += `<style scoped>\n/* Component styles */\n</style>\n`;
  
  return scriptContent;
}

// 简单的转换：保持 Options API 格式但导出为默认组件
function convertToVue3Simple(componentName, componentCode) {
  // 移除 Vue.component 包装
  let code = componentCode.replace(/Vue\.component\(['"][^'"]+['"]\s*,\s*/, '');
  // 移除末尾的分号和括号
  code = code.replace(/\)\s*;?\s*$/, '');
  
  // 构建 Vue 3 组件文件
  let vueContent = '';
  
  // 添加 script setup
  vueContent += `<script>\n`;
  vueContent += `// Converted from Vue 2 to Vue 3\n`;
  vueContent += `// Original component: ${componentName}\n`;
  vueContent += `export default ${code};\n`;
  vueContent += `</script>\n`;
  
  return vueContent;
}

// 处理每个组件
let toolCount = 0;
let businessCount = 0;

components.forEach(({ name, code }) => {
  const isTool = toolComponents.includes(name);
  const outputDir = isTool ? toolOutputDir : businessOutputDir;
  
  // 转换组件名（驼峰命名）
  const fileName = name
    .split('-')
    .map((part, index) => index === 0 ? part : part.charAt(0).toUpperCase() + part.slice(1))
    .join('') + '.vue';
  
  // 转换组件代码
  const vueContent = convertToVue3Simple(name, code);
  
  // 写入文件
  const outputPath = path.join(outputDir, fileName);
  fs.writeFileSync(outputPath, vueContent, 'utf-8');
  
  if (isTool) {
    toolCount++;
  } else {
    businessCount++;
  }
  
  console.log(`Extracted: ${name} -> ${isTool ? 'tool' : 'business'}/${fileName}`);
});

console.log(`\nExtraction complete!`);
console.log(`Tool components: ${toolCount}`);
console.log(`Business components: ${businessCount}`);
console.log(`Total: ${components.length}`);
