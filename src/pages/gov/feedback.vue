<template>
  <view class="sy-page">
    <view class="sy-card">
      <view class="sy-card-title">📈 过程指标（政府购买服务评估依据）</view>
      <view class="fb-row">
        <view class="fb-name">老人参与率</view>
        <view class="sy-bar-track"><view class="sy-bar-fill" :style="{ width: stats.participation.rate + '%' }"></view></view>
        <view class="fb-num">{{ stats.participation.rate }}%</view>
      </view>
      <view class="fb-row">
        <view class="fb-name">满意度访谈</view>
        <view class="sy-bar-track"><view class="sy-bar-fill" :style="{ width: stats.participation.satisfaction + '%' }"></view></view>
        <view class="fb-num">{{ stats.participation.satisfaction }}%</view>
      </view>
      <view class="fb-row">
        <view class="fb-name">月活动场次</view>
        <view class="sy-bar-track"><view class="sy-bar-fill" :style="{ width: '60%' }"></view></view>
        <view class="fb-num">{{ stats.participation.activitiesMonth }} 场</view>
      </view>
      <view class="fb-row">
        <view class="fb-name">积分存量（全村）</view>
        <view class="sy-bar-track"><view class="sy-bar-fill" :style="{ width: '78%' }"></view></view>
        <view class="fb-num">{{ store.villageTotalPoints }}</view>
      </view>
      <view class="sy-muted" style="margin-top: 12rpx;">口径说明：参与率=当月参加活动老人/建档老人；满意度=访谈抽样；数据为演示样例，正式运行以过程台账为准。</view>
    </view>

    <view class="sy-card">
      <view class="sy-card-title">🌾 五阶举措执行进度</view>
      <view v-for="s in mock.fiveStages" :key="s.key" class="stage-row">
        <view class="stage-name" :style="{ color: s.color }">{{ s.icon }} {{ s.name }}</view>
        <view class="stage-stat">
          活动 {{ countByStage(s.key) }} 场 · 积分 {{ store.pointTypeTotals[s.pointType] }}
        </view>
      </view>
    </view>

    <view class="sy-card">
      <view class="sy-card-title">🪜 三阶段推进（当前：第一阶段）</view>
      <view class="phase done">① 最小可行产品验证期（约3个月）：5组城乡搭档、跑通积分记录公示兑换 —— 进行中</view>
      <view class="phase">② 整村复制期（约9个月）：乡艺能人名录、数字伙伴台账、银龄兴趣社常态化、乡味试销</view>
      <view class="phase">③ 跨村联动与推广期（约12个月+）：县域积分互认、对接民政购买服务与公益创投</view>
      <view class="sy-muted" style="margin-top: 12rpx;">每阶段设可考核验收节点，未达标即回到需求台账重新校准，不以宣传声量替代实际成效。</view>
    </view>

    <view class="sy-card">
      <view class="sy-card-title">📝 效果反馈与迭代记录</view>
      <view class="fb-item">11月复盘：数字工坊结业率 60%，建议增加"视频通话"复训一场；口述访谈老人接受度高，12月扩展至 2 位新高龄老人。</view>
      <view class="fb-item">10月复盘：乡艺课堂报名踊跃但场地受限，已与幸福院协调每周六下午场地。</view>
    </view>
  </view>
</template>

<script setup>
import { useAppStore, mock } from '../../stores/app.js'

const store = useAppStore()
const stats = mock.govStats

function countByStage(key) {
  return store.data.activities.filter((a) => a.stage === key).length
}
</script>

<style scoped>
.fb-row { display: flex; align-items: center; gap: 16rpx; padding: 12rpx 0; }
.fb-name { width: 200rpx; font-size: 25rpx; color: #4a3728; }
.fb-num { width: 110rpx; text-align: right; font-size: 25rpx; font-weight: 800; color: #9a4a22; }
.stage-row { display: flex; justify-content: space-between; padding: 14rpx 0; border-bottom: 1rpx dashed #ede0cc; }
.stage-name { font-size: 27rpx; font-weight: 700; }
.stage-stat { font-size: 24rpx; color: #8a7563; }
.phase { font-size: 26rpx; color: #4a3728; padding: 12rpx 0; border-bottom: 1rpx dashed #ede0cc; }
.phase.done { color: #7a8b5c; font-weight: 700; }
.fb-item { font-size: 26rpx; color: #4a3728; padding: 12rpx 0; border-bottom: 1rpx dashed #ede0cc; }
</style>
