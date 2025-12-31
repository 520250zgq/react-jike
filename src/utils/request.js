import axios from 'axios'
import { getToken } from '@/utils/Local'
import { clearToken } from '@/utils/Local'
import router from '@/router'


const request = axios.create({
  baseURL: 'http://geek.itheima.net/v1_0',
  timeout: 5000
})

// 添加请求拦截器
request.interceptors.request.use((config)=> {
   const token = getToken()
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  }, (error)=> {
    return Promise.reject(error)
})

// 添加响应拦截器
request.interceptors.response.use((response)=> {
    return response.data
  }, (error)=> {
    // 避免直接处理可能包含循环引用的错误对象
    if (error.response && error.response.status === 401) {
      clearToken()
      router.navigate('/login')
      window.location.reload()
    }
    
    // 返回简化后的错误信息，避免循环引用
    return Promise.reject(new Error(error.message || '请求失败'))
})

export { request }