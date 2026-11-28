import { useAppStore } from '../stores/app.js'

export const roleHome = {
  elder: '/pages/elder/home',
  family: '/pages/family/home',
  gov: '/pages/gov/home',
  volunteer: '/pages/volunteer/home'
}

export function gotoRoleHome(role, redirect = true) {
  const url = roleHome[role] || '/pages/login/index'
  if (redirect) {
    uni.reLaunch({ url })
  } else {
    uni.navigateTo({ url })
  }
}

export function backToLogin() {
  const store = useAppStore()
  store.logout()
  uni.reLaunch({ url: '/pages/login/index' })
}

export const pointTypeMeta = {
  study: { name: '学习积分', icon: '📱', color: '#C05F2E' },
  oral: { name: '口述积分', icon: '📖', color: '#E3A72F' },
  teach: { name: '传授积分', icon: '🧶', color: '#7A8B5C' },
  convert: { name: '转化积分', icon: '🧺', color: '#B5493A' },
  companion: { name: '陪伴积分', icon: '💛', color: '#8A7563' }
}

export const tierName = { young: '年轻老人（60-69岁）', mid: '中龄老人（70-79岁）', old: '高龄老人（80岁+）' }

export function today() {
  return new Date().toISOString().slice(0, 10)
}
