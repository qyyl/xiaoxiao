import { defineAsyncComponent } from 'vue'

// 自动导入工具组件
const toolComponents = import.meta.glob('./tool/*.vue')

// 自动导入业务组件
const businessComponents = import.meta.glob('./business/*.vue')

// 注册组件函数
export function registerComponents(app) {
  // 注册工具组件
  for (const [path, loader] of Object.entries(toolComponents)) {
    const name = path.replace('./tool/', '').replace('.vue', '')
    // 转换为 kebab-case
    const kebabName = name.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase()
    app.component(kebabName, defineAsyncComponent(loader))
  }

  // 注册业务组件
  for (const [path, loader] of Object.entries(businessComponents)) {
    const name = path.replace('./business/', '').replace('.vue', '')
    // 转换为 kebab-case
    const kebabName = name.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase()
    app.component(kebabName, defineAsyncComponent(loader))
  }
}

// 单独导出工具组件（供按需导入）
export const ToolComponents = Object.fromEntries(
  Object.entries(toolComponents).map(([path, loader]) => {
    const name = path.replace('./tool/', '').replace('.vue', '')
    return [name, defineAsyncComponent(loader)]
  })
)

// 单独导出业务组件（供按需导入）
export const BusinessComponents = Object.fromEntries(
  Object.entries(businessComponents).map(([path, loader]) => {
    const name = path.replace('./business/', '').replace('.vue', '')
    return [name, defineAsyncComponent(loader)]
  })
)
