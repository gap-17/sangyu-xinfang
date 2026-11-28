<template>
  <view class="sy-page">
    <view class="sy-card" style="text-align: center; background: linear-gradient(135deg, #fffdf8, #f7e9c8);">
      <view class="notice-month">{{ notice.month }} 乡邻积分池公示</view>
      <view class="sy-muted">公示日期：{{ notice.publishDate }} · {{ notice.publishPlace }}</view>
      <view class="notice-stats">
        <view class="ns"><view class="ns-num">{{ store.villageTotalPoints }}</view><view class="ns-name">积分总量</view></view>
        <view class="ns"><view class="ns-num">{{ notice.summary.totalActivities }}</view><view class="ns-name">活动场次</view></view>
        <view class="ns"><view class="ns-num">{{ notice.summary.participants }}</view><view class="ns-name">参与老人</view></view>
        <view class="ns"><view class="ns-num">{{ notice.summary.exchanges }}</view><view class="ns-name">兑换笔数</view></view>
      </view>
    </view>

    <view class="sy-card">
      <view class="sy-card-title">🏅 各户积分（一人一账 · 不设排行榜）</view>
      <view v-for="e in elders" :key="e.id" class="elder-row">
        <view class="er-name">{{ e.name }}</view>
        <view class="er-bar">
          <view class="sy-bar-track"><view class="sy-bar-fill" :style="{ width: pct(e) + '%', background: e.color }"></view></view>
        </view>
        <view class="er-num">{{ total(e.id) }}</view>
      </view>
      <view class="sy-muted" style="margin-top: 12rpx;">展示仅为公示核对，积分弱化排名、不设现金价值、不可转让。</view>
    </view>

    <view class="sy-card">
      <view class="sy-card-title">🧾 五类积分构成</view>
      <view v-for="(m, k) in pointTypeMeta" :key="k" class="elder-row">
        <view class="er-name">{{ m.icon }} {{ m.name }}</view>
        <view class="er-bar">
          <view class="sy-bar-track"><view class="sy-bar-fill" :style="{ width: typePct(k) + '%', background: m.color }"></view></view>
        </view>
        <view class="er-num">{{ typeTotals[k] }}</view>
      </view>
    </view>

    <view class="sy-card">
      <view class="sy-card-title">📐 积分规则（公示版）</view>
      <view v-for="(r, i) in notice.rules" :key="i" class="rule-item">{{ i + 1 }}. {{ r }}</view>
    </view>

    <view class="sy-card">
      <view class="sy-card-title">🕐 本月兑换记录</view>
      <view v-for="r in store.data.exchangeRecords" :key="r.id" class="ex-row">
        <text>{{ r.date }} · {{ name(r.elderId) }} 兑换 {{ itemName(r.itemId) }}</text>
        <text class="sy-persimmon-text" v-if="r.cost">-{{ r.cost }}分</text>
        <text class="sy-tag sy-tag-gold" v-else>荣誉</text>
      </view>
    </view>
  </view>
</template>

<script setup>
import { computed } from 'vue'
import { useAppStore, mock } from '../../stores/app.js'
import { pointTypeMeta } from '../../utils/nav.js'

const store = useAppStore()
const notice = mock.monthlyNotice
const elders = computed(() => store.data.elders)
const typeTotals = computed(() => store.pointTypeTotals)
const maxTotal = computed(() => Math.max(...elders.value.map((e) => store.totalPoints(e.id)), 1))

function total(id) { return store.totalPoints(id) }
function pct(e) { return Math.round((store.totalPoints(e.id) / maxTotal.value) * 100) }
function typePct(k) {
  const max = Math.max(...Object.values(typeTotals.value), 1)
  return Math.round((typeTotals.value[k] / max) * 100)
}
function name(id) { const e = store.elderById(id); return e ? e.name : id }
function itemName(id) { const it = store.data.exchangeItems.find((x) => x.id === id); return it ? it.name : id }
</script>

<style scoped>
.notice-month { font-size: 40rpx; font-weight: 900; color: #9a4a22; padding: 10rpx 0; }
.notice-stats { display: flex; margin-top: 24rpx; }
.ns { flex: 1; }
.ns-num { font-size: 40rpx; font-weight: 900; color: #c05f2e; }
.ns-name { font-size: 22rpx; color: #8a7563; }
.elder-row { display: flex; align-items: center; gap: 16rpx; padding: 10rpx 0; }
.er-name { width: 220rpx; font-size: 26rpx; color: #4a3728; }
.er-bar { flex: 1; }
.er-num { width: 80rpx; text-align: right; font-size: 26rpx; font-weight: 800; color: #9a4a22; }
.rule-item { font-size: 26rpx; color: #4a3728; padding: 8rpx 0; }
.ex-row { display: flex; justify-content: space-between; padding: 12rpx 0; border-bottom: 1rpx dashed #ede0cc; font-size: 25rpx; }
</style>
