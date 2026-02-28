/**
 * 数组操作工具
 */

/**
 * 取两个数组的交集
 * @param {Array} arr1 - 第一个数组
 * @param {Array} arr2 - 第二个数组
 * @returns {Array} 交集数组
 */
export const getIntersection = (arr1, arr2) => {
  return arr1.filter(item => arr2.includes(item))
}

/**
 * 取两个数组的并集
 * @param {Array} arr1 - 第一个数组
 * @param {Array} arr2 - 第二个数组
 * @returns {Array} 并集数组
 */
export const getUnion = (arr1, arr2) => {
  return [...new Set([...arr1, ...arr2])]
}

/**
 * 判断目标数组是否包含查询数组的任一元素
 * @param {Array} target - 目标数组
 * @param {Array} query - 查询数组
 * @returns {boolean} 是否包含
 */
export const hasOneOf = (target, query) => {
  return target.some(item => query.includes(item))
}

/**
 * 判断数组是否为空
 * @param {Array} arr - 数组
 * @returns {boolean} 是否为空
 */
export const isEmpty = (arr) => {
  return !arr || arr.length === 0
}

/**
 * 根据对象属性分组
 * @param {Array} arr - 数组
 * @param {string} prop - 属性名
 * @returns {Object} 分组后的对象
 */
export const splitByProp = (arr, prop) => {
  return arr.reduce((acc, item) => {
    const key = item[prop]
    if (!acc[key]) {
      acc[key] = []
    }
    acc[key].push(item)
    return acc
  }, {})
}