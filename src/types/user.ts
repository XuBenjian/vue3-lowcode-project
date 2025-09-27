export interface UserInfo {
  id: string
  username: string
  nickname: string
  avatar: string
  email: string
  phone: string
  role: string
  permissions: string[]
  createTime: string
  updateTime: string
}

export interface LoginForm {
  username: string
  password: string
  captcha?: string
}

export interface LoginResponse {
  token: string
  userInfo: UserInfo
}
