/**
 * 字符串工具
 */

/**
 * 下划线转驼峰
 * @param {string} str - 下划线字符串
 * @returns {string} 驼峰字符串
 */
export const underline2Camel = (str) => {
  return str.replace(/_([a-z])/g, (_, letter) => letter.toUpperCase())
}

/**
 * 驼峰转下划线
 * @param {string} str - 驼峰字符串
 * @returns {string} 下划线字符串
 */
export const camel2underline = (str) => {
  return str.replace(/([A-Z])/g, '_$1').toLowerCase()
}

/**
 * 判断字符串是否为空
 * @param {string} str - 字符串
 * @returns {boolean} 是否为空
 */
export const isBlank = (str) => {
  return !str || str.trim() === ''
}

/**
 * 生成随机字符串
 * @param {number} length - 长度
 * @returns {string} 随机字符串
 */
export const getRandom = (length = 8) => {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789'
  let result = ''
  for (let i = 0; i < length; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length))
  }
  return result
}

/**
 * Base64转Hex
 * @param {string} base64 - Base64字符串
 * @returns {string} Hex字符串
 */
export const base64ToHEX = (base64) => {
  const binary = atob(base64)
  let hex = ''
  for (let i = 0; i < binary.length; i++) {
    const byte = binary.charCodeAt(i)
    hex += byte.toString(16).padStart(2, '0')
  }
  return hex
}

/**
 * Hex转Base64
 * @param {string} hex - Hex字符串
 * @returns {string} Base64字符串
 */
export const hexToBase64 = (hex) => {
  let binary = ''
  for (let i = 0; i < hex.length; i += 2) {
    binary += String.fromCharCode(parseInt(hex.substr(i, 2), 16))
  }
  return btoa(binary)
}