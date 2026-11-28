<template>
  <view class="sy-page">
    <view class="sy-notice">
      运行链条：需求摸排与分层建档 → 五阶举措匹配 → 活动执行与积分记录 → 积分沉淀与公示 → 分类兑换与社区肯定 → 效果反馈与再参与。每次服务形成可查记录，既是积分发放依据，也是项目复盘证据。
    </view>

    <view v-for="w in steps" :key="w.step" class="sy-card wf-card" :class="'wf-' + w.status">
      <view class="wf-head">
        <view class="wf-num" :class="'wf-num-' + w.status">{{ w.step }}</view>
        <view class="wf-head-main">
          <view class="wf-name">{{ w.name }}</view>
          <text class="sy-tag" :class="statusClass(w.status)">{{ statusText(w.status) }}</text>
        </view>
      </view>
      <view class="wf-desc">{{ w.desc }}</view>
      <view class="wf-detail">📌 本村进展：{{ w.detail }}</view>
    </view>

    <view class="sy-card">
      <view class="sy-card-title">🧯 每步配套风险链路</view>
      <view class="sy-muted">风险识别 — 预防措施 — 发生处置 — 上报复盘。技术工具开发滞后时坚持"先纸后机"：纸质存折与怀旧盒子（录音笔＋老照片相册＋定时播放器）保证任何条件下可演示、可运行。</view>
    </view>
  </view>
</template>

<script setup>
import { computed } from 'vue'
import { useAppStore } from '../../stores/app.js'

const store = useAppStore()
const steps = computed(() => store.data.workflowSteps)

function statusText(s) { return s === 'done' ? '已完成' : s === 'doing' ? '进行中' : '待开始' }
function statusClass(s) { return s === 'done' ? 'sy-tag-green' : s === 'doing' ? 'sy-tag-gold' : '' }
</script>

<style scoped>
.wf-card { border-left: 10rpx solid #ede0cc; }
.wf-card.wf-done { border-left-color: #7a8b5c; }
.wf-card.wf-doing { border-left-color: #e3a72f; }
.wf-head { display: flex; align-items: center; gap: 20rpx; }
.wf-num {
  width: 72rpx; height: 72rpx; border-radius: 50%;
  display: flex; align-items: center; justify-content: center;
  font-size: 36rpx; font-weight: 900; color: #fff8ec; background: #d9c4a8;
  flex-shrink: 0;
}
.wf-num-done { background: #7a8b5c; }
.wf-num-doing { background: #e3a72f; }
.wf-head-main { flex: 1; }
.wf-name { font-size: 31rpx; font-weight: 800; color: #9a4a22; margin-bottom: 6rpx; }
.wf-desc { margin-top: 16rpx; font-size: 26rpx; color: #4a3728; }
.wf-detail { margin-top: 12rpx; font-size: 24rpx; color: #8a7563; background: #faf4e8; border-radius: 12rpx; padding: 12rpx 16rpx; }
</style>
