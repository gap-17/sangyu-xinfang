<template>
  <view class="sy-page">
    <view class="sy-card vol-hero">
      <view class="vol-hero-title">🎓 志愿者工作台</view>
      <view class="sy-muted">大学生志愿者是"连接者"：需求摸排员 / 数字教练 / 叙事采集者 / 运营协助者</view>
      <view class="vol-progress">
        <view class="sy-muted">六步运行流程进度</view>
        <view class="sy-bar-track" style="margin-top: 10rpx;">
          <view class="sy-bar-fill" :style="{ width: progress + '%' }"></view>
        </view>
        <view class="sy-muted" style="margin-top: 8rpx;">{{ doneSteps }}/6 步完成或进行中 · 当前：活动执行与积分记录</view>
      </view>
    </view>

    <view class="vol-grid">
      <view class="vol-cell" @tap="go('/pages/volunteer/workflow')"><view class="vol-cell-icon">🪜</view>六步流程</view>
      <view class="vol-cell" @tap="go('/pages/volunteer/archive')"><view class="vol-cell-icon">📋</view>老人建档</view>
      <view class="vol-cell" @tap="go('/pages/volunteer/checkin')"><view class="vol-cell-icon">✅</view>签到记功</view>
      <view class="vol-cell" @tap="go('/pages/volunteer/visit')"><view class="vol-cell-icon">🚪</view>探访记录</view>
      <view class="vol-cell" @tap="go('/pages/service/hub')"><view class="vol-cell-icon">🌾</view>五阶服务</view>
      <view class="vol-cell" @tap="go('/pages/gov/ledger')"><view class="vol-cell-icon">📚</view>需求台账</view>
      <view class="vol-cell" @tap="go('/pages/compliance/index')"><view class="vol-cell-icon">📜</view>合规须知</view>
      <view class="vol-cell" @tap="go('/pages/mine/index')"><view class="vol-cell-icon">👤</view>我的</view>
    </view>

    <view class="sy-card">
      <view class="sy-card-title">📅 待执行活动（点击可签到记功）</view>
      <view v-for="a in upcoming" :key="a.id" class="act" @tap="go('/pages/volunteer/checkin')">
        <view class="act-main">
          <view class="act-title">{{ a.title }}</view>
          <view class="sy-muted">{{ a.date }} {{ a.time }} · {{ a.place }} · 报名{{ a.enrolled.length }}人</view>
        </view>
        <view class="sy-tag sy-tag-gold">{{ stageName(a.stage) }}</view>
      </view>
    </view>

    <view class="sy-card">
      <view class="sy-card-title">🔔 今日提醒</view>
      <view class="tip-item">· 赵长福（85岁·独居）本周探访还未完成，请关注腿疼变化</view>
      <view class="tip-item">· 王秀兰第二次口述访谈定于 12月3日，请提前检查录音设备与授权书</view>
      <view class="tip-item">· 11月积分公示已到期，请同步更新村委公示栏照片留痕</view>
    </view>
  </view>
</template>

<script setup>
import { computed } from 'vue'
import { onShow } from '@dcloudio/uni-app'
import { useAppStore, mock } from '../../stores/app.js'
import { backToLogin } from '../../utils/nav.js'

const store = useAppStore()
const upcoming = computed(() => store.upcomingActivities)
const doneSteps = computed(() => store.data.workflowSteps.filter((w) => w.status !== 'todo').length)
const progress = computed(() => Math.round((doneSteps.value / 6) * 100))

onShow(() => { if (!store.isLoggedIn) backToLogin() })

function go(url) { uni.navigateTo({ url }) }
function stageName(key) {
  const s = mock.fiveStages.find((x) => x.key === key)
  return s ? s.name.slice(0, 4) : key
}
</script>

<style scoped>
.vol-hero { background: linear-gradient(135deg, #fffdf8, #e9edde); }
.vol-hero-title { font-size: 38rpx; font-weight: 800; color: #5d6e42; }
.vol-progress { margin-top: 20rpx; }
.vol-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 20rpx; margin-bottom: 24rpx; }
.vol-cell {
  background: #fffdf8; border: 1rpx solid #ede0cc; border-radius: 20rpx;
  padding: 28rpx 8rpx; text-align: center; font-size: 24rpx; color: #4a3728;
}
.vol-cell:active { background: #f6e8d2; }
.vol-cell-icon { font-size: 52rpx; margin-bottom: 10rpx; }
.act { display: flex; justify-content: space-between; align-items: center; padding: 18rpx 0; border-bottom: 1rpx dashed #ede0cc; }
.act-main { flex: 1; margin-right: 16rpx; }
.act-title { font-size: 28rpx; font-weight: 700; }
.tip-item { font-size: 26rpx; color: #4a3728; padding: 10rpx 0; }
</style>
