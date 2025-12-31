import {request} from '@/utils/request'
// 获取文章列表

export const getArticleList = (params) =>  {
  return request({
    url: '/mp/articles',
    method: 'get',
    params
  }) 
}