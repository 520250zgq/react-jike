import { createSlice } from '@reduxjs/toolkit'
import { request } from '@/utils/index'
import { getToken, setToken, clearToken } from '@/utils/Local'
import { clear } from '@testing-library/user-event/dist/clear'
 
const userStore = createSlice({
  name: 'user',
  // 数据状态
  initialState: {
    token: getToken() || '',
    userInfo: {}
  },
  // 同步修改方法
  reducers: {
    setUserToken (state, action) {
      state.token = action.payload
      // 保存token存入本地
      setToken(state.token)
    },

    setUserInfo (state, action) {
      state.userInfo = action.payload
    },

    clearUserInfo (state) {
      state.userInfo = {}
      clearToken()
    }
  }
})

// 解构出actionCreater
const { setUserToken, setUserInfo, clearUserInfo } = userStore.actions

// 获取reducer函数
const userReducer = userStore.reducer

// 异步方法封装
const fetchLogin = (logTokenForm) => {
  return async (dispatch) => {
    const res = await request.post('/authorizations', logTokenForm)
    dispatch(setUserToken(res.data.token))
  }
}

const fetchUserInfo = () => {
  return async (dispatch) => {
    const res = await request.get('/user/profile')
    dispatch(setUserInfo(res.data))
  }
}

export { fetchLogin, fetchUserInfo, clearUserInfo }

export default userReducer