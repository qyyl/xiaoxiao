/**
 * 缓存工具
 */

/**
 * 对象级localStorage存取
 * @param {string} key - 键
 * @param {any} value - 值
 */
export const setLocalObject = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch (error) {
    console.error('localStorage set error:', error)
  }
}

/**
 * 对象级localStorage读取
 * @param {string} key - 键
 * @returns {any} 值
 */
export const getLocalObject = (key) => {
  try {
    const value = localStorage.getItem(key)
    return value ? JSON.parse(value) : null
  } catch (error) {
    console.error('localStorage get error:', error)
    return null
  }
}

/**
 * 对象级sessionStorage存取
 * @param {string} key - 键
 * @param {any} value - 值
 */
export const setSessionObject = (key, value) => {
  try {
    sessionStorage.setItem(key, JSON.stringify(value))
  } catch (error) {
    console.error('sessionStorage set error:', error)
  }
}

/**
 * 对象级sessionStorage读取
 * @param {string} key - 键
 * @returns {any} 值
 */
export const getSessionObject = (key) => {
  try {
    const value = sessionStorage.getItem(key)
    return value ? JSON.parse(value) : null
  } catch (error) {
    console.error('sessionStorage get error:', error)
    return null
  }
}

/**
 * 设置Cookie
 * @param {string} name - 名称
 * @param {string} value - 值
 * @param {number} days - 天数
 */
export const setCookie = (name, value, days = 1) => {
  const expires = new Date()
  expires.setTime(expires.getTime() + days * 24 * 60 * 60 * 1000)
  document.cookie = `${name}=${value};expires=${expires.toUTCString()};path=/`
}

/**
 * 获取Cookie
 * @param {string} name - 名称
 * @returns {string} 值
 */
export const getCookie = (name) => {
  const cookieStr = document.cookie
  const cookies = cookieStr.split(';')
  for (const cookie of cookies) {
    const [key, value] = cookie.trim().split('=')
    if (key === name) {
      return value
    }
  }
  return ''
}

/**
 * 删除Cookie
 * @param {string} name - 名称
 */
export const removeCookie = (name) => {
  document.cookie = `${name}=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/`
}