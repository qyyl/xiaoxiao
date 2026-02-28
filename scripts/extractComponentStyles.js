import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const cssFile = path.join(__dirname, '../org/css/components.css');
const toolDir = path.join(__dirname, '../src/components/tool');
const businessDir = path.join(__dirname, '../src/components/business');

// 读取 CSS 文件
const cssContent = fs.readFileSync(cssFile, 'utf-8');

// 组件样式映射（根据 CSS 注释中的组件名）
const componentStyleMap = {
  // 工具组件
  'audio-player': ['audio-player'],
  'audio-player-1': ['audio-player'],
  'camera': ['camera'],
  'canvas-paint': ['canvas-paint'],
  'drag-sort-table': ['drag-sort-table'],
  'dropdown-input': ['dropdown-input'],
  'dropdown-number-input': ['dropdown-input'],
  'empty': ['empty'],
  'empty1': ['empty'],
  'z-calendar': ['z-calendar'],
  'z-file': ['z-file'],
  'z-note': ['z-note'],
  'z-tags': ['z-tags'],
  'recorder-map3': ['recorder-map3'],
  'img-icon-hover': ['img-icon-hover'],
  'radio-view': ['radio-view'],
  'pte-audioplayer': ['pte-component'],
  'pte-recorder': ['pte-component'],
  'z-audioplayer': ['z-audioplayer'],
  'z-audioplayer-sentence': ['z-audioplayer'],
  'h-audioplayer-sentence': ['z-audioplayer'],
  'zsd-view': ['zsd-view'],
  'zsd-tags': ['zsd-view'],
  'zsd-empty': ['zsd-view'],
  'teacher-explanation': ['teacher-explanation'],
  'teacher-explanation-new': ['teacher-explanation'],
  'z-teacher-explanation-dialog': ['teacher-explanation'],
  'update-file': ['update-file'],
  'update-file-list': ['update-file-list'],
  'error-correction': ['error-correction'],
  'error-study': ['error-study'],
  'error-total-info': ['error-total-info'],
  
  // 业务组件
  'xiao-root-menu-view': ['root-mv-left'],
  'xiao-title-bar': [],
  'xiao-coin': ['coin'],
  'xiao-coin-allocation': ['coin'],
  'xiao-coin-recharge': ['coinrecharge'],
  'agreement-content': [],
  'home-msg': [],
  'head-img': [],
  'head-img-list': [],
  'in-summary': [],
  'system-tab': [],
  'scheduling-application': [],
  'apply-scheduling': [],
  'system-update': [],
  'system-guide': [],
  'order-refund': [],
  'ai-teacher': [],
  'teacher-handin': ['teacher-home-item'],
  'mokao-countdown-prompt': [],
  'result-ai-comment': [],
  'system-update-dialog': [],
  'class-system-update-dialog': [],
  'system-update-dialog-coin': [],
  'order-detail': [],
  'order-sailor': [],
  'make-up-dialog': [],
  'exchange-code-dialog': [],
  'pdf-view': ['pdf-box'],
  'sat-result-pdf': ['pdf-box'],
  'pdf-level': ['pdf-box'],
  'tpo-result-pdf': ['pdf-box'],
  'top-result-pdf-feedback': ['pdf-box'],
  'top-result-pdf-feedback1': ['pdf-box'],
  'top-result-pdf-qr': ['pdf-box'],
  'learning-suggestions-edit': [],
  'learning-suggestions-list': [],
  'ai-coin-btn': [],
  'ai-coin-btn-color': [],
  'avatar-group': [],
  'file-enclosure': [],
  'pdf-views': ['pdf-box'],
  'z-full-dialog': [],
  'password-verification': [],
  'c-radio-group': [],
  'z-cascader-filter': [],
  'vue-carousel': [],
  'vue-img-carousel': ['vue-img-carousel'],
  'word-audio-play': [],
  'help-button': [],
  'scale-img': [],
  'chart-bar-comparison': [],
  'chart-bar-comparison-new': [],
  'chart-comparison-menu': [],
  'chart-pie': [],
  'chart-line': [],
  'chart-line-menu': [],
  'chart-scatter': [],
  'circle-progress': [],
  'circle-progress-text': [],
  'sales-statistics': [],
  'teaching-statistics': [],
  'teaching-statistics-new': [],
  'statistics-dialog': [],
  'teaching-teacher-tabledetail': [],
  'data-filter': [],
  'table-header-setting': [],
  'market-update-video': [],
  'market-update-video-new': [],
  'market-update-video-comment': [],
  'update-desc': [],
  'wronganalysis': [],
  'z-hwk-comments-new': [],
  'daiban-view': [],
  'daka-icon': [],
  'kj-hwk': [],
  'hmk-conc': [],
  'hmk-dotime': [],
  'h-hmk-timeanalyze': [],
  'hmk-timeanalyze': [],
  'hmk-timeanalyze1': [],
  'hmk-accuracy': [],
  'h-hmk-accuracy': [],
  'hmk-wrong3times': [],
  'hmk-mediatime': [],
  'hmk-media': [],
  'hmk-item-new': [],
  'hmk-tixing-1': [],
  'hmk-tixing': [],
  'hmk-tixing-pte': [],
  'hmk-catelevel': [],
  'cloud-disk-upload': [],
  'cloud-disk-update-file': [],
  'upload-pic': [],
  'upload-img-list': [],
  'file-list-dialog': [],
  'result-view': [],
  'edit-ev-bypart': [],
  'h-validate': [],
  'c-checkbox': [],
  'c-edit-input': [],
  'hwk-drag-width': [],
  'select-option-editdel': [],
  'z-filter-date-picker': [],
  'x-daterange-picker': [],
  'h-filter-date-picker': [],
  'z-number-input': [],
  'z-date': [],
  'z-no-data': [],
  'z-filter': [],
  'd-filter': [],
  'h-filter': [],
  'z-filter-tag': [],
  'c-filter-tag': [],
  'z-filter-tree': [],
  'z-filter-single': [],
  'h-filter-single': [],
  'z-filter-cascader': [],
  'z-daily': [],
  'help-search': [],
  'user-pool-table-header': [],
  'empty-view': [],
  'audio-cut': [],
  'z-dialog': [],
  'z-dropdown-checkbox': [],
  'z-dropdown-radio': [],
  'z-textarea-input': [],
  'z-help': [],
  'z-avatar': [],
  'z-cone': [],
  'account-type': [],
  'select-input1': [],
  'h-audioplayer': [],
  'h-audioplayer-sentence': [],
  'xiao-cascader': [],
  'z-full-dialog': []
};

// 提取通用样式（全局样式）
const globalStyles = `
/* 全局变量 */
:root {
  --green: #00A75C;
  --orange: #F19C1B;
  --yellow: #FFCE20;
  --red: #ED4C2F;
  --theme: var(--primary-1);
  --blue: var(--primary-1);
  --border-radius: 4px;
  --border-color: #E6EBF0;
  --border-gray-color: #E5E6EB;
}

/* 全局样式 */
* {
  margin: 0;
  padding: 0;
  outline: 0;
  background: transparent;
  box-sizing: border-box;
  word-break: normal;
}

/* 文字大小 */
.xx-font-H1 { font-size: 24px; line-height: 34px; font-weight: 600; }
.xx-font-H2 { font-size: 20px; line-height: 30px; font-weight: 600; }
.xx-font-H3 { font-size: 16px; line-height: 26px; font-weight: 600; }
.xx-font-H4 { font-size: 14px; line-height: 26px; font-weight: 600; }
.xx-font-T1 { font-size: 16px; line-height: 26px; font-weight: 400; }
.xx-font-T2 { font-size: 14px; line-height: 26px; font-weight: 400; }
.xx-font-T3 { font-size: 12px; line-height: 20px; font-weight: 400; }
.xx-font-T3-B { font-size: 12px; line-height: 20px; font-weight: 600; }

/* Flex 布局 */
.x-flex-box { display: flex; }
.x-flex-center { align-items: center; justify-content: center; }
`;

// 将样式写入全局 CSS 文件
const globalCssPath = path.join(__dirname, '../src/styles/components.css');
fs.mkdirSync(path.dirname(globalCssPath), { recursive: true });
fs.writeFileSync(globalCssPath, globalStyles, 'utf-8');
console.log('Created global styles: src/styles/components.css');

console.log('\nNote: Component-specific styles need to be manually extracted from org/css/components.css');
console.log('The CSS file contains styles for all 167 components organized by component name in comments.');
