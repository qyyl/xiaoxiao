/**
 * 校验工具
 */

/**
 * 校验邮箱格式
 * @param {string} email - 邮箱地址
 * @returns {boolean} 是否有效
 */
export const isEmail = (email) => {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return regex.test(email)
}

/**
 * 校验手机号
 * @param {string} phone - 手机号
 * @returns {boolean} 是否有效
 */
export const isPhone = (phone) => {
  const regex = /^1[3-9]\d{9}$/
  return regex.test(phone)
}

/**
 * 校验URL地址
 * @param {string} url - URL地址
 * @returns {boolean} 是否有效
 */
export const isURL = (url) => {
  const regex = /^https?:\/\/(www\.)?[-a-zA-Z0-9@:%._\+~#=]{1,256}\.[a-zA-Z0-9()]{1,6}\b([-a-zA-Z0-9()@:%_\+.~#?&//=]*)$/
  return regex.test(url)
}

/**
 * 校验身份证号
 * @param {string} idCard - 身份证号
 * @returns {boolean} 是否有效
 */
export const isIDCard = (idCard) => {
  const regex = /^[1-9]\d{5}(19|20)\d{2}(0[1-9]|1[0-2])(0[1-9]|[12]\d|3[01])\d{3}[\dXx]$/
  return regex.test(idCard)
}

/**
 * 校验是否为中文
 * @param {string} str - 字符串
 * @returns {boolean} 是否为中文
 */
export const isChinese = (str) => {
  const regex = /^[\u4e00-\u9fa5]+$/
  return regex.test(str)
}

/**
 * 校验IP地址
 * @param {string} ip - IP地址
 * @returns {boolean} 是否有效
 */
export const isIPv4 = (ip) => {
  const regex = /^((25[0-5]|2[0-4]\d|[01]?\d\d?)\.){3}(25[0-5]|2[0-4]\d|[01]?\d\d?)$/
  return regex.test(ip)
}