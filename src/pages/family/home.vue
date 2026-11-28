<template>
  <view class="sy-page" v-if="elder">
    <view class="sy-card fam-hero">
      <view class="fam-hero-avatar">👵</view>
      <view class="fam-hero-info">
        <view class="fam-hero-name">{{ elder.name }} · {{ elder.age }}岁</view>
        <view class="sy-muted">{{ elder.identity }} · {{ village.name }}</view>
        <view class="fam-hero-tags">
          <text class="sy-tag sy-tag-gold">总积分 {{ total }}</text>
          <text class="sy-tag" :class="elder.watchLevel === 'attention' ? 'sy-tag-red' : 'sy-tag-green'">
            {{ elder.watchLevel === 'attention' ? '重点关注对象' : '状态平稳' }}
          </text>
        </view>
      </view>
    </view>

    <view class="sy-card">
      <view class="sy-card-title">💌 最近一次通话：{{ elder.children[0] ? elder.children[0].lastCall : '—' }}</view>
      <view class="sy-muted">调研显示，仅 15.85% 的外出子女能在半个月内给家中老人打电话。今天，给{{ elder.name }}打个视频吧。</view>
      <button class="sy-btn" style="margin-top: 20rpx;" @tap="callTip">📹 提醒我今晚视频</button>
    </view>

    <view class="fam-grid">
      <view class="fam-cell" @tap="go('/pages/family/passbook')"><view class="fam-cell-icon">📕</view>代查存折</view>
      <view class="fam-cell" @tap="go('/pages/family/stories')"><view class="fam-cell-icon">📖</view>口述成果</view>
      <view class="fam-cell" @tap="go('/pages/family/calendar')"><view class="fam-cell-icon">📅</view>活动日历</view>
      <view class="fam-cell" @tap="go('/pages/family/companion')"><view class="fam-cell-icon">💛</view>AI陪伴</view>
      <view class="fam-cell" @tap="go('/pages/service/hub')"><view class="fam-cell-icon">🌾</view>五阶服务</view>
      <view class="fam-cell" @tap="go('/pages/pair/passport')"><view class="fam-cell-icon">🤝</view>城乡搭档</view>
      <view class="fam-cell" @tap="go('/pages/compliance/index')"><view class="fam-cell-icon">📜</view>知情同意</view>
      <view class="fam-cell" @tap="go('/pages/mine/index')"><view class="fam-cell-icon">👤</view>我的</view>
    </view>
  </view>
</template>

<script setup>
import { computed } from 'vue'
import { onShow } from '@dcloudio/uni-app'
import { useAppStore, mock } from '../../stores/app.js'
import { backToLogin } from '../../utils/nav.js'

const store = useAppStore()
const elder = computed(() => store.currentElder)
const total = computed(() => (elder.value ? store.totalPoints(elder.value.id) : 0))
const village = mock.village

onShow(() => {
  if (!store.isLoggedIn) backToLogin()
})

function go(url) { uni.navigateTo({ url }) }
function callTip() {
  uni.showToast({ title: '已设置今晚 8 点提醒（演示）', icon: 'none' })
}
</script>

<style scoped>
.fam-hero { display: flex; gap: 28rpx; align-items: center; }
.fam-hero-avatar {
  width: 130rpx; height: 130rpx; border-radius: 50%;
  background: #f6e8d2; font-size: 72rpx;
  display: flex; align-items: center; justify-content: center;
}
.fam-hero-info { flex: 1; }
.fam-hero-name { font-size: 38rpx; font-weight: 800; color: #9a4a22; }
.fam-hero-tags { margin-top: 12rpx; }
.fam-grid {
  display: grid; grid-template-columns: repeat(4, 1fr); gap: 20rpx;
}
.fam-cell {
  background: #fffdf8; border: 1rpx solid #ede0cc; border-radius: 20rpx;
  padding: 28rpx 8rpx; text-align: center; font-size: 24rpx; color: #4a3728;
}
.fam-cell:active { background: #f6e8d2; }
.fam-cell-icon { font-size: 52rpx; margin-bottom: 10rpx; }
</style>
