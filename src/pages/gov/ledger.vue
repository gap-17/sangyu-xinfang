<template>
  <view class="sy-page">
    <view class="sy-notice">
      台账承接民发〔2017〕193号"定期探访 + 信息台账"制度，由入户问卷与访谈形成，动态更新。简明评估只用于判断服务方式是否合适，不涉及护理等级与收费，不做医疗判断。
    </view>

    <view class="filter-row">
      <text class="filter" :class="{ active: filter === 'all' }" @tap="filter = 'all'">全部</text>
      <text class="filter" :class="{ active: filter === 'young' }" @tap="filter = 'young'">60-69岁</text>
      <text class="filter" :class="{ active: filter === 'mid' }" @tap="filter = 'mid'">70-79岁</text>
      <text class="filter" :class="{ active: filter === 'old' }" @tap="filter = 'old'">80岁+</text>
    </view>

    <view v-for="e in list" :key="e.id" class="sy-card">
      <view class="sy-row-between">
        <view class="led-name">{{ e.name }} · {{ e.gender }} · {{ e.age }}岁</view>
        <text class="sy-tag" :class="e.watchLevel === 'attention' ? 'sy-tag-red' : 'sy-tag-green'">
          {{ e.watchLevel === 'attention' ? '重点关注' : '平稳' }}
        </text>
      </view>
      <view class="sy-muted">{{ tierName[e.tier] }} · {{ e.identity }}</view>
      <view class="led-row"><text class="led-label">情况</text>{{ e.situation }}</view>
      <view class="led-row"><text class="led-label">需求</text>
        <text v-for="(n, i) in e.needs" :key="i" class="sy-tag">{{ n }}</text>
      </view>
      <view class="led-row"><text class="led-label">技能</text>
        <text v-for="(s, i) in e.skills" :key="i" class="sy-tag sy-tag-green">{{ s }}</text>
      </view>
      <view class="led-row"><text class="led-label">匹配举措</text>
        <text v-for="(m, i) in e.matchedServices" :key="i" class="sy-tag sy-tag-gold">{{ stageName(m) }}</text>
      </view>
      <view class="led-row"><text class="led-label">知情同意</text>
        <text :class="e.consentSigned ? 'sy-leaf-text' : 'sy-persimmon-text'">{{ e.consentSigned ? '已签署' : '待签署' }}</text>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useAppStore, mock } from '../../stores/app.js'
import { tierName } from '../../utils/nav.js'

const store = useAppStore()
const filter = ref('all')
const list = computed(() =>
  filter.value === 'all' ? store.data.elders : store.data.elders.filter((e) => e.tier === filter.value)
)
function stageName(key) {
  const s = mock.fiveStages.find((x) => x.key === key)
  return s ? s.name : key
}
</script>

<style scoped>
.filter-row { display: flex; gap: 16rpx; margin-bottom: 24rpx; }
.filter {
  padding: 12rpx 32rpx; border-radius: 999rpx; font-size: 26rpx;
  background: #fffdf8; border: 2rpx solid #ede0cc; color: #8a7563;
}
.filter.active { background: #c05f2e; border-color: #c05f2e; color: #fff8ec; }
.led-name { font-size: 32rpx; font-weight: 800; color: #9a4a22; }
.led-row { margin-top: 12rpx; font-size: 25rpx; color: #4a3728; line-height: 1.8; }
.led-label {
  display: inline-block; font-size: 22rpx; color: #8a7563;
  background: #f3ead9; border-radius: 8rpx; padding: 2rpx 14rpx; margin-right: 12rpx;
}
</style>
