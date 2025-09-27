import { mockRequest } from '@/utils/request'
import type { UserInfo, LoginForm, LoginResponse } from '@/types/user'

// 登录接口
export const loginApi = (data: LoginForm): Promise<LoginResponse> => {
  return mockRequest({
    url: '/api/user/login',
    method: 'post',
    data
  })
}

// 获取用户信息
export const getUserInfoApi = (): Promise<UserInfo> => {
  return mockRequest({
    url: '/api/user/info',
    method: 'get'
  })
}

// 登出接口
export const logoutApi = (): Promise<void> => {
  return mockRequest({
    url: '/api/user/logout',
    method: 'post'
  })
}
