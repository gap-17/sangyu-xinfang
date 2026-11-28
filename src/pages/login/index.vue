<template>
  <view class="login-page">
    <view class="hero">
      <view class="hero-sun">🌾</view>
      <view class="hero-title">桑榆心坊</view>
      <view class="hero-sub">农村老人精神关爱赋能服务网络</view>
      <view class="hero-slogan">能参与 · 被看见 · 被需要 · 有价值 · 被惦念</view>
    </view>

    <view class="role-tip">请选择体验身份（演示账号，一键进入）</view>

    <view class="role-list">
      <view
        v-for="u in users"
        :key="u.id"
        class="role-card"
        :style="{ borderLeftColor: u.color }"
        @tap="doLogin(u)"
      >
        <view class="role-avatar" :style="{ background: u.color + '22' }">{{ u.avatar }}</view>
        <view class="role-info">
          <view class="role-name">{{ u.roleName }}</view>
          <view class="role-person">{{ u.name }} · {{ u.desc }}</view>
        </view>
        <view class="role-arrow">›</view>
      </view>
    </view>

    <view class="login-footer">
      <view>中国国际大学生创新大赛 · 山东农业工程学院人文学院「邻距离队」</view>
      <view class="login-note">本平台为大赛演示原型，人物与数据均为虚构化名；公益积分不提现、不交易、不设排行榜。</view>
    </view>
  </view>
</template>

<script setup>
import { ref } from 'vue'
import { onLoad } from '@dcloudio/uni-app'
import { useAppStore, mock } from '../../stores/app.js'
import { gotoRoleHome } from '../../utils/nav.js'

const store = useAppStore()
const users = ref(mock.demoUsers)

onLoad(() => {
  if (store.isLoggedIn) {
    gotoRoleHome(store.role)
  }
})

function doLogin(u) {
  store.login(u)
  uni.showToast({ title: `欢迎，${u.name}`, icon: 'none' })
  setTimeout(() => gotoRoleHome(u.role), 400)
}
</script>

<style scoped>
.login-page {
  min-height: 100vh;
  background: linear-gradient(175deg, #f7e3c3 0%, #faf4e8 42%);
  padding: 0 40rpx 60rpx;
  box-sizing: border-box;
}
.hero { text-align: center; padding: 140rpx 0 60rpx; }
.hero-sun { font-size: 96rpx; }
.hero-title {
  font-size: 84rpx;
  font-weight: 900;
  color: #9a4a22;
  letter-spacing: 12rpx;
  margin-top: 12rpx;
}
.hero-sub { font-size: 30rpx; color: #8a7563; margin-top: 12rpx; letter-spacing: 2rpx; }
.hero-slogan {
  display: inline-block;
  margin-top: 28rpx;
  background: #fffdf8;
  border: 2rpx solid #e3a72f;
  color: #a07414;
  font-size: 24rpx;
  padding: 10rpx 28rpx;
  border-radius: 999rpx;
}
.role-tip { font-size: 26rpx; color: #8a7563; margin: 30rpx 8rpx 16rpx; }
.role-list { display: flex; flex-direction: column; gap: 24rpx; }
.role-card {
  background: #fffdf8;
  border-radius: 24rpx;
  border-left: 12rpx solid #c05f2e;
  box-shadow: 0 6rpx 20rpx rgba(154, 74, 34, 0.08);
  display: flex;
  align-items: center;
  padding: 30rpx 28rpx;
  gap: 24rpx;
}
.role-card:active { transform: scale(0.98); }
.role-avatar {
  width: 96rpx; height: 96rpx;
  border-radius: 50%;
  display: flex; align-items: center; justify-content: center;
  font-size: 52rpx;
  flex-shrink: 0;
}
.role-info { flex: 1; }
.role-name { font-size: 34rpx; font-weight: 700; color: #4a3728; }
.role-person { font-size: 24rpx; color: #8a7563; margin-top: 6rpx; }
.role-arrow { font-size: 56rpx; color: #d9c4a8; }
.login-footer { text-align: center; margin-top: 70rpx; font-size: 22rpx; color: #a8917a; }
.login-note { margin-top: 12rpx; font-size: 20rpx; color: #bfae99; line-height: 1.6; }
</style>
