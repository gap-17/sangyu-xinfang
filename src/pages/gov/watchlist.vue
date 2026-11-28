<template>
  <view class="sy-page">
    <view class="sy-notice">
      伦理边界：本项目不开展诊断性结论。对筛查出明显孤独或情绪风险的老人，仅形成关注名单交村委会跟进探访，不替代专业医疗与心理服务；涉及医疗判断一律提示遵医嘱并走转诊流程。
    </view>

    <view class="sy-card">
      <view class="sy-card-title">👀 当前关注名单（{{ list.length }} 人）</view>
      <view v-for="e in list" :key="e.id" class="watch-item">
        <view class="sy-row-between">
          <view class="w-name">{{ e.name }} · {{ e.age }}岁</view>
          <text class="sy-tag sy-tag-red">建议每周探访</text>
        </view>
        <view class="sy-muted">{{ e.identity }} · {{ e.situation }}</view>
        <view class="w-row">
          <text class="sy-tag sy-tag-gold" v-if="e.children && e.children[0] && isLong(e.children[0].lastCall)">子女通话间隔较长</text>
          <text class="sy-tag sy-tag-green">已匹配：{{ services(e) }}</text>
        </view>
        <view class="w-row">
          <button class="sy-btn-plain w-btn" @tap="assignVisit(e)">安排志愿者探访</button>
        </view>
      </view>
    </view>

    <view class="sy-card">
      <view class="sy-card-title">🕐 最近探访跟进</view>
      <view v-for="v in visits.slice(0, 5)" :key="v.id" class="visit">
        <view class="sy-row-between">
          <text class="sy-bold">{{ name(v.elderId) }} · {{ v.date }}</text>
          <text class="sy-tag" :class="v.mood === '愉快' || v.mood === '积极' ? 'sy-tag-green' : 'sy-tag-gold'">{{ v.mood }}</text>
        </view>
        <view class="sy-muted">{{ v.volunteer }}：{{ v.summary }}</view>
      </view>
    </view>
  </view>
</template>

<script setup>
import { computed } from 'vue'
import { useAppStore, mock } from '../../stores/app.js'

const store = useAppStore()
const list = computed(() => store.watchList)
const visits = computed(() => store.data.visitRecords)

function name(id) { const e = store.elderById(id); return e ? e.name : id }
function services(e) {
  return e.matchedServices.map((k) => {
    const s = mock.fiveStages.find((x) => x.key === k)
    return s ? s.name : k
  }).join('、')
}
function isLong(lastCall) {
  const n = parseInt(lastCall)
  return !isNaN(n) && n >= 14
}
function assignVisit(e) {
  uni.showModal({
    title: '安排探访',
    content: `已通知包联志愿者本周内探访 ${e.name}，探访记录将回传台账。（演示模拟）`,
    showCancel: false
  })
}
</script>

<style scoped>
.watch-item { padding: 20rpx 0; border-bottom: 1rpx dashed #ede0cc; }
.w-name { font-size: 30rpx; font-weight: 800; color: #9a4a22; }
.w-row { margin-top: 12rpx; }
.w-btn { display: inline-block; padding: 12rpx 36rpx; font-size: 24rpx; margin: 0; line-height: 1.5; }
.visit { padding: 16rpx 0; border-bottom: 1rpx dashed #ede0cc; }
</style>
