import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const businessDir = path.join(__dirname, '../src/components/business');

// 读取所有业务组件
const files = fs.readdirSync(businessDir).filter(f => f.endsWith('.vue'));

console.log(`Found ${files.length} business components to convert`);

// 转换单个组件
function convertComponent(content, fileName) {
  // 提取组件名
  const componentNameMatch = content.match(/Original component:\s*(.+)/);
  const componentName = componentNameMatch ? componentNameMatch[1].trim() : fileName.replace('.vue', '');
  
  // 提取 props
  const propsMatch = content.match(/props\s*:\s*(\[[\s\S]*?\]|\{[\s\S]*?\})\s*,?/);
  let propsStr = '';
  if (propsMatch) {
    propsStr = propsMatch[1].trim();
  }
  
  // 提取 data
  const dataMatch = content.match(/data\s*\(\)\s*\{\s*return\s+(\{[\s\S]*?\});\s*\}/);
  let dataObj = {};
  if (dataMatch) {
    try {
      // 尝试解析 data 对象
      const dataStr = dataMatch[1];
      // 简单的属性提取
      const propMatches = dataStr.match(/(\w+)\s*:\s*([^,\n]+)/g);
      if (propMatches) {
        propMatches.forEach(match => {
          const parts = match.match(/(\w+)\s*:\s*(.+)/);
          if (parts) {
            dataObj[parts[1]] = parts[2].trim();
          }
        });
      }
    } catch (e) {
      console.log(`  Warning: Could not parse data for ${fileName}`);
    }
  }
  
  // 提取 methods
  const methodsMatch = content.match(/methods\s*:\s*(\{[\s\S]*?\})\s*,?/);
  let methods = [];
  if (methodsMatch) {
    const methodsStr = methodsMatch[1];
    // 提取方法名
    const methodMatches = methodsStr.match(/(\w+)\s*\([^)]*\)\s*\{/g);
    if (methodMatches) {
      methods = methodMatches.map(m => m.match(/(\w+)\s*\(/)[1]);
    }
  }
  
  // 提取 emits
  const emitMatches = content.match(/this\.\$emit\(['"]([^'"]+)['"]/g);
  const emits = [...new Set((emitMatches || []).map(m => m.match(/this\.\$emit\(['"]([^'"]+)['"]/)[1]))];
  
  // 提取 template
  const templateMatch = content.match(/template\s*:\s*`([\s\S]*?)`\s*[,;]?\s*\}\s*;?$/);
  let template = '';
  if (templateMatch) {
    template = templateMatch[1];
  }
  
  // 提取生命周期
  const hasCreated = content.includes('created()');
  const hasMounted = content.includes('mounted()');
  const hasComputed = content.includes('computed:');
  const hasWatch = content.includes('watch:');
  
  // 构建 Vue 3 组件
  let newContent = '';
  
  // Script setup
  newContent += `<script setup>\n`;
  newContent += `/**\n`;
  newContent += ` * ${componentName} Component\n`;
  newContent += ` * Converted from Vue 2 to Vue 3 Composition API\n`;
  newContent += ` */\n`;
  newContent += `import { ref, reactive, computed, watch, onMounted, onCreated } from 'vue';\n`;
  
  // Props
  if (propsStr) {
    newContent += `\n// Props\n`;
    newContent += `const props = defineProps(${propsStr});\n`;
  }
  
  // Emits
  if (emits.length > 0) {
    newContent += `\n// Emits\n`;
    newContent += `const emit = defineEmits([${emits.map(e => `'${e}'`).join(', ')}]);\n`;
  }
  
  // State
  if (Object.keys(dataObj).length > 0) {
    newContent += `\n// Reactive state\n`;
    newContent += `const state = reactive({\n`;
    Object.entries(dataObj).forEach(([key, value]) => {
      newContent += `  ${key}: ${value},\n`;
    });
    newContent += `});\n`;
  }
  
  // 占位符注释
  if (methods.length > 0) {
    newContent += `\n// Methods (TODO: Convert from Options API)\n`;
    methods.forEach(method => {
      newContent += `// const ${method} = () => {\n`;
      newContent += `//   // TODO: Implement method logic\n`;
      newContent += `// };\n`;
    });
  }
  
  if (hasComputed) {
    newContent += `\n// Computed properties (TODO: Convert from Options API)\n`;
  }
  
  if (hasWatch) {
    newContent += `\n// Watchers (TODO: Convert from Options API)\n`;
  }
  
  // Lifecycle hooks
  if (hasCreated || hasMounted) {
    newContent += `\n// Lifecycle hooks\n`;
    if (hasMounted) {
      newContent += `onMounted(() => {\n`;
      newContent += `  // TODO: Add mounted logic\n`;
      newContent += `});\n`;
    }
  }
  
  newContent += `</script>\n\n`;
  
  // Template
  if (template) {
    newContent += `<template>\n`;
    // 转换模板中的语法
    let convertedTemplate = template;
    // 替换 this. 为 state.
    convertedTemplate = convertedTemplate.replace(/this\./g, 'state.');
    // 替换 $t( 为 t(
    convertedTemplate = convertedTemplate.replace(/\$t\(/g, 't(');
    // 替换 $emit( 为 emit(
    convertedTemplate = convertedTemplate.replace(/\$emit\(/g, 'emit(');
    
    newContent += convertedTemplate;
    newContent += `\n</template>\n\n`;
  } else {
    newContent += `<template>\n  <!-- TODO: Add template -->\n</template>\n\n`;
  }
  
  // Style
  newContent += `<style scoped>\n`;
  newContent += `/* Component styles */\n`;
  newContent += `</style>\n`;
  
  return newContent;
}

// 处理每个文件
let convertedCount = 0;
let errorCount = 0;

files.forEach(file => {
  try {
    const filePath = path.join(businessDir, file);
    const content = fs.readFileSync(filePath, 'utf-8');
    
    // 转换组件
    const newContent = convertComponent(content, file);
    
    // 备份原文件
    const backupPath = path.join(businessDir, `${file}.backup`);
    fs.writeFileSync(backupPath, content, 'utf-8');
    
    // 写入新内容
    fs.writeFileSync(filePath, newContent, 'utf-8');
    
    console.log(`✓ Converted: ${file}`);
    convertedCount++;
  } catch (error) {
    console.error(`✗ Error converting ${file}:`, error.message);
    errorCount++;
  }
});

console.log(`\n========================================`);
console.log(`Conversion Summary:`);
console.log(`  Total files: ${files.length}`);
console.log(`  Converted: ${convertedCount}`);
console.log(`  Errors: ${errorCount}`);
console.log(`========================================`);
console.log('\nNote: Backup files created with .backup extension');
console.log('Please review and manually adjust the converted components.');
