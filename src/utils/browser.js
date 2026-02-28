/**
 * 浏览器工具
 */

/**
 * 获取浏览器名称
 * @returns {string} 浏览器名称
 */
export const getExplorer = () => {
  const userAgent = navigator.userAgent
  if (userAgent.indexOf('Chrome') > -1) {
    return 'Chrome'
  }
  if (userAgent.indexOf('Firefox') > -1) {
    return 'Firefox'
  }
  if (userAgent.indexOf('Safari') > -1) {
    return 'Safari'
  }
  if (userAgent.indexOf('Edge') > -1) {
    return 'Edge'
  }
  if (userAgent.indexOf('MSIE') > -1 || userAgent.indexOf('Trident') > -1) {
    return 'IE'
  }
  return 'Other'
}

/**
 * 获取URL参数
 * @param {string} name - 参数名
 * @param {string} url - URL地址，默认当前页面
 * @returns {string} 参数值
 */
export const getQueryString = (name, url = window.location.href) => {
  const reg = new RegExp(`(^|&)${name}=([^&]*)(&|$)`)
  const r = url.split('?')[1] ? url.split('?')[1].match(reg) : null
  return r ? decodeURIComponent(r[2]) : ''
}

/**
 * 添加URL参数
 * @param {string} url - URL地址
 * @param {Object} params - 参数对象
 * @returns {string} 新的URL
 */
export const addUrlParam = (url, params) => {
  const urlObj = new URL(url)
  Object.keys(params).forEach(key => {
    urlObj.searchParams.set(key, params[key])
  })
  return urlObj.toString()
}

/**
 * 删除URL参数
 * @param {string} url - URL地址
 * @param {Array} params - 要删除的参数名数组
 * @returns {string} 新的URL
 */
export const delUrlParam = (url, params) => {
  const urlObj = new URL(url)
  params.forEach(key => {
    urlObj.searchParams.delete(key)
  })
  return urlObj.toString()
}

/**
 * 函数防抖
 * @param {Function} func - 要执行的函数
 * @param {number} wait - 等待时间，单位毫秒
 * @returns {Function} 防抖后的函数
 */
export const debounce = (func, wait = 300) => {
  let timeout
  return function() {
    const context = this
    const args = arguments
    clearTimeout(timeout)
    timeout = setTimeout(() => {
      func.apply(context, args)
    }, wait)
  }
}