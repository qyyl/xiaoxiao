/**
 * 计算工具
 */

/**
 * 精确加法
 * @param {number} num1 - 第一个数
 * @param {number} num2 - 第二个数
 * @returns {number} 结果
 */
export const plus = (num1, num2) => {
  const decimal1 = (num1.toString().split('.')[1] || '').length
  const decimal2 = (num2.toString().split('.')[1] || '').length
  const base = Math.pow(10, Math.max(decimal1, decimal2))
  return (num1 * base + num2 * base) / base
}

/**
 * 精确减法
 * @param {number} num1 - 被减数
 * @param {number} num2 - 减数
 * @returns {number} 结果
 */
export const minus = (num1, num2) => {
  const decimal1 = (num1.toString().split('.')[1] || '').length
  const decimal2 = (num2.toString().split('.')[1] || '').length
  const base = Math.pow(10, Math.max(decimal1, decimal2))
  return (num1 * base - num2 * base) / base
}

/**
 * 精确乘法
 * @param {number} num1 - 第一个数
 * @param {number} num2 - 第二个数
 * @returns {number} 结果
 */
export const times = (num1, num2) => {
  const decimal1 = (num1.toString().split('.')[1] || '').length
  const decimal2 = (num2.toString().split('.')[1] || '').length
  const base = Math.pow(10, decimal1 + decimal2)
  return (num1 * 10 ** decimal1) * (num2 * 10 ** decimal2) / base
}

/**
 * 精确除法
 * @param {number} num1 - 被除数
 * @param {number} num2 - 除数
 * @returns {number} 结果
 */
export const divide = (num1, num2) => {
  const decimal1 = (num1.toString().split('.')[1] || '').length
  const decimal2 = (num2.toString().split('.')[1] || '').length
  const base = Math.pow(10, decimal1 - decimal2)
  return (num1 * 10 ** decimal1) / (num2 * 10 ** decimal2) * base
}

/**
 * 四舍五入指定位数
 * @param {number} num - 数字
 * @param {number} decimal - 小数位数
 * @returns {number} 结果
 */
export const round = (num, decimal = 2) => {
  return Math.round(num * 10 ** decimal) / 10 ** decimal
}

/**
 * 数字转大写中文
 * @param {number} num - 数字
 * @returns {string} 大写中文
 */
export const num2ChineseNum = (num) => {
  const digits = ['零', '壹', '贰', '叁', '肆', '伍', '陆', '柒', '捌', '玖']
  const units = ['', '拾', '佰', '仟']
  const bigUnits = ['', '万', '亿']
  
  if (num === 0) {
    return '零'
  }
  
  let result = ''
  let unitIndex = 0
  let bigUnitIndex = 0
  
  while (num > 0) {
    const section = num % 10000
    if (section > 0) {
      let sectionResult = ''
      let sectionUnitIndex = 0
      let temp = section
      
      while (temp > 0) {
        const digit = temp % 10
        if (digit > 0) {
          sectionResult = digits[digit] + units[sectionUnitIndex] + sectionResult
        } else if (sectionResult && !sectionResult.startsWith('零')) {
          sectionResult = '零' + sectionResult
        }
        temp = Math.floor(temp / 10)
        sectionUnitIndex++
      }
      
      result = sectionResult + bigUnits[bigUnitIndex] + result
    }
    
    num = Math.floor(num / 10000)
    bigUnitIndex++
  }
  
  return result
}