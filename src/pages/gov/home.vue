<template>
  <view class="sy-page">
    <view class="sy-card gov-hero">
      <view>
        <view class="gov-hero-title">🏛 桑榆村 · 精神关爱服务看板</view>
        <view class="sy-muted">{{ village.name }} · {{ village.phase }}</view>
      </view>
    </view>

    <view class="stat-grid">
      <view class="stat-card"><view class="stat-num">{{ stats.coverage.elderCount }}</view><view class="stat-name">建档老人</view></view>
      <view class="stat-card"><view class="stat-num">{{ stats.coverage.volunteers }}</view><view class="stat-name">在册志愿者</view></view>
      <view class="stat-card"><view class="stat-num">{{ stats.coverage.pairs }}</view><view class="stat-name">城乡搭档组</view></view>
      <view class="stat-card"><view class="stat-num">{{ store.villageTotalPoints }}</view><view class="stat-name">积分池总量</view></view>
      <view class="stat-card"><view class="stat-num">{{ stats.participation.activitiesMonth }}</view><view class="stat-name">本月活动场次</view></view>
      <view class="stat-card"><view class="stat-num">{{ stats.participation.rate }}%</view><view class="stat-name">老人参与率</view></view>
    </view>

    <view class="sy-card">
      <view class="sy-card-title">📊 需求底数：五维需求强度（预研 N=92）</view>
      <view v-for="(d, i) in stats.needDims" :key="i" class="dim-row">
        <view class="dim-name">{{ d.name }}</view>
        <view class="sy-bar-track"><view class="sy-bar-fill" :style="{ width: d.pct + '%' }"></view></view>
        <view class="dim-pct">{{ d.pct }}%</view>
      </view>
      <view class="sy-muted" style="margin-top: 12rpx;">数据来源：项目组调研报告（AI辅助小样本预研），入户摸排后动态更新。</view>
    </view>

    <view class="sy-card">
      <view class="sy-card-title">🧭 治理支持三类服务</view>
      <view class="gov-link" @tap="go('/pages/gov/ledger')">① 需求底数 —— 分层需求台账 ›</view>
      <view class="gov-link" @tap="go('/pages/volunteer/workflow')">② 执行臂 —— 六步运行流程留痕 ›</view>
      <view class="gov-link" @tap="go('/pages/gov/feedback')">③ 效果反馈 —— 参与率/满意度评估 ›</view>
      <view class="gov-link" @tap="go('/pages/gov/points')">④ 积分公示 —— 乡邻积分池月度公示 ›</view>
      <view class="gov-link" @tap="go('/pages/gov/watchlist')">⑤ 关注名单 —— 探访关爱跟进 ›</view>
    </view>

    <view class="sy-card">
      <view class="sy-card-title">📜 政策衔接</view>
      <view v-for="(p, i) in stats.policyLinks" :key="i" class="policy-item">· {{ p }}</view>
    </view>

    <view class="sy-card">
      <view class="sy-card-title">👤 我的</view>
      <button class="sy-btn-plain" @tap="go('/pages/mine/index')">账号信息与切换身份</button>
    </view>
  </view>
</template>

<script setup>
import { onShow } from '@dcloudio/uni-app'
import { useAppStore, mock } from '../../stores/app.js'
import { backToLogin } from '../../utils/nav.js'

const store = useAppStore()
const village = mock.village
const stats = mock.govStats

onShow(() => { if (!store.isLoggedIn) backToLogin() })
function go(url) { uni.navigateTo({ url }) }
</script>

<style scoped>
.gov-hero { background: linear-gradient(135deg, #fffdf8, #f6e8d2); }
.gov-hero-title { font-size: 36rpx; font-weight: 800; color: #9a4a22; }
.stat-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20rpx; margin-bottom: 24rpx; }
.stat-card { background: #fffdf8; border: 1rpx solid #ede0cc; border-radius: 20rpx; text-align: center; padding: 26rpx 10rpx; }
.stat-num { font-size: 44rpx; font-weight: 900; color: #c05f2e; }
.stat-name { font-size: 22rpx; color: #8a7563; margin-top: 6rpx; }
.dim-row { display: flex; align-items: center; gap: 16rpx; padding: 10rpx 0; }
.dim-name { width: 280rpx; font-size: 24rpx; color: #4a3728; }
.dim-pct { width: 80rpx; text-align: right; font-size: 24rpx; color: #9a4a22; font-weight: 700; }
.gov-link { padding: 20rpx 8rpx; font-size: 28rpx; color: #c05f2e; border-bottom: 1rpx dashed #ede0cc; }
.policy-item { font-size: 24rpx; color: #8a7563; padding: 8rpx 0; }
</style>
