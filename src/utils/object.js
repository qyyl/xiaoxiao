/**
 * 对象操作工具
 */

/**
 * 深拷贝对象
 * @param {any} obj - 要拷贝的对象
 * @returns {any} 拷贝后的对象
 */
export const deepClone = (obj) => {
  if (obj === null || typeof obj !== 'object') {
    return obj
  }
  if (obj instanceof Date) {
    return new Date(obj.getTime())
  }
  if (obj instanceof Array) {
    return obj.map(item => deepClone(item))
  }
  if (typeof obj === 'object') {
    const clonedObj = {}
    for (const key in obj) {
      if (obj.hasOwnProperty(key)) {
        clonedObj[key] = deepClone(obj[key])
      }
    }
    return clonedObj
  }
}

/**
 * 比较两个对象的差异
 * @param {Object} obj1 - 第一个对象
 * @param {Object} obj2 - 第二个对象
 * @returns {Object} 差异对象
 */
export const diff = (obj1, obj2) => {
  const result = {}
  for (const key in obj1) {
    if (obj1.hasOwnProperty(key)) {
      if (!obj2.hasOwnProperty(key)) {
        result[key] = { oldValue: obj1[key], newValue: undefined }
      } else if (JSON.stringify(obj1[key]) !== JSON.stringify(obj2[key])) {
        result[key] = { oldValue: obj1[key], newValue: obj2[key] }
      }
    }
  }
  for (const key in obj2) {
    if (obj2.hasOwnProperty(key) && !obj1.hasOwnProperty(key)) {
      result[key] = { oldValue: undefined, newValue: obj2[key] }
    }
  }
  return result
}

/**
 * 判断是否为空对象
 * @param {Object} obj - 对象
 * @returns {boolean} 是否为空
 */
export const isEmptyObject = (obj) => {
  return Object.keys(obj).length === 0
}

/**
 * 比较两个对象是否相等
 * @param {Object} obj1 - 第一个对象
 * @param {Object} obj2 - 第二个对象
 * @returns {boolean} 是否相等
 */
export const equals = (obj1, obj2) => {
  return JSON.stringify(obj1) === JSON.stringify(obj2)
}

/**
 * 获取数据类型
 * @param {any} obj - 数据
 * @returns {string} 类型名称
 */
export const getTypeByObj = (obj) => {
  return Object.prototype.toString.call(obj).slice(8, -1).toLowerCase()
}