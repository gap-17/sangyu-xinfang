<template>
  <view class="elder-home">
    <view class="eh-header">
      <view class="eh-hello">{{ greeting }}</view>
      <view class="eh-name">{{ elder ? elder.name + ' 您好！' : '您好！' }}</view>
      <view class="eh-date">{{ todayText }}</view>
    </view>

    <view v-if="nextActivity" class="sy-card eh-today" @tap="go('/pages/service/hub')">
      <view class="eh-today-label">📢 村里的安排</view>
      <view class="elder-big-text sy-bold">{{ nextActivity.title }}</view>
      <view class="elder-big-text sy-primary-text">{{ nextActivity.date }} {{ nextActivity.time }}</view>
      <view class="elder-big-text sy-leaf-text">📍 {{ nextActivity.place }}</view>
    </view>

    <view class="eh-grid">
      <view class="eh-btn eh-btn-red" @tap="go('/pages/elder/passbook')">
        <view class="eh-btn-icon">📕</view>
        <view>我的存折</view>
      </view>
      <view class="eh-btn eh-btn-gold" @tap="go('/pages/elder/stories')">
        <view class="eh-btn-icon">📖</view>
        <view>听故事</view>
      </view>
      <view class="eh-btn eh-btn-green" @tap="go('/pages/elder/class')">
        <view class="eh-btn-icon">📱</view>
        <view>数字课堂</view>
      </view>
      <view class="eh-btn eh-btn-brown" @tap="go('/pages/elder/family')">
        <view class="eh-btn-icon">☎️</view>
        <view>联系家人</view>
      </view>
    </view>

    <view class="eh-bottom">
      <view class="eh-exit" @tap="exit">换个身份登录（小字）</view>
    </view>
  </view>
</template>

<script setup>
import { computed } from 'vue'
import { onShow } from '@dcloudio/uni-app'
import { useAppStore } from '../../stores/app.js'
import { backToLogin } from '../../utils/nav.js'

const store = useAppStore()
const elder = computed(() => store.currentElder)
const nextActivity = computed(() => {
  const list = store.upcomingActivities
  if (!elder.value) return list[0] || null
  const mine = list.find((a) => a.enrolled.includes(elder.value.id))
  return mine || list[0] || null
})
const greeting = computed(() => {
  const h = new Date().getHours()
  if (h < 11) return '早上好'
  if (h < 14) return '中午好'
  if (h < 18) return '下午好'
  return '晚上好'
})
const todayText = new Date().toLocaleDateString('zh-CN', { year: 'numeric', month: 'long', day: 'numeric', weekday: 'long' })

onShow(() => {
  if (!store.isLoggedIn) backToLogin()
})

function go(url) {
  uni.navigateTo({ url })
}
function exit() {
  backToLogin()
}
</script>

<style scoped>
.elder-home {
  min-height: 100vh;
  background: linear-gradient(180deg, #f6e2c0 0%, #faf4e8 30%);
  padding: 0 28rpx 60rpx;
  box-sizing: border-box;
}
.eh-header { padding: 120rpx 16rpx 30rpx; }
.eh-hello { font-size: 44rpx; color: #8a7563; }
.eh-name { font-size: 72rpx; font-weight: 900; color: #9a4a22; margin-top: 8rpx; }
.eh-date { font-size: 34rpx; color: #8a7563; margin-top: 10rpx; }
.eh-today { border: 3rpx solid #e3a72f; }
.eh-today-label { font-size: 36rpx; color: #a07414; font-weight: 700; margin-bottom: 12rpx; }
.eh-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 28rpx;
  margin-top: 36rpx;
}
.eh-btn {
  border-radius: 36rpx;
  padding: 56rpx 20rpx;
  text-align: center;
  font-size: 46rpx;
  font-weight: 800;
  color: #fff8ec;
  box-shadow: 0 8rpx 24rpx rgba(154, 74, 34, 0.18);
}
.eh-btn:active { transform: scale(0.97); }
.eh-btn-icon { font-size: 88rpx; margin-bottom: 20rpx; }
.eh-btn-red { background: linear-gradient(145deg, #d0703c, #a84f24); }
.eh-btn-gold { background: linear-gradient(145deg, #ebb44a, #c98a1d); }
.eh-btn-green { background: linear-gradient(145deg, #8b9c6a, #64744a); }
.eh-btn-brown { background: linear-gradient(145deg, #9c7a5c, #6f543c); }
.eh-bottom { text-align: center; margin-top: 70rpx; }
.eh-exit { font-size: 24rpx; color: #bfae99; text-decoration: underline; }
</style>
