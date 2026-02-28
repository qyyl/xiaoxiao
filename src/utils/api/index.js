/**
 * API 接口管理
 */
import request from './request'

// 示例 API 接口
export const api = {
  // 用户相关
  user: {
    login: (data) => request.post('/user/login', data),
    logout: () => request.post('/user/logout'),
    getInfo: () => request.get('/user/info')
  },
  
  // 示例数据
  demo: {
    getList: (params) => request.get('/demo/list', params),
    getDetail: (id) => request.get(`/demo/detail/${id}`),
    create: (data) => request.post('/demo/create', data),
    update: (id, data) => request.put(`/demo/update/${id}`, data),
    delete: (id) => request.delete(`/demo/delete/${id}`)
  }
}

export default request