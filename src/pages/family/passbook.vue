<template>
  <view class="sy-page" v-if="elder">
    <view class="sy-card">
      <view class="sy-row-between">
        <view class="sy-card-title" style="margin: 0;">📕 {{ elder.name }}的时光存折</view>
        <view class="pb-total">{{ total }} 分</view>
      </view>
      <view class="sy-muted" style="margin-top: 8rpx;">一人一账 · 笔笔可溯 · 每月在村委公示栏公示</view>
      <view class="pb-types">
        <view v-for="(m, k) in pointTypeMeta" :key="k" class="pb-type">
          <view class="pb-type-num" :style="{ color: m.color }">{{ elder.points[k] || 0 }}</view>
          <view class="pb-type-name">{{ m.icon }} {{ m.name }}</view>
        </view>
      </view>
    </view>

    <view class="sy-card">
      <view class="sy-card-title">🕐 时长转让（时间银行）</view>
      <view class="sy-muted">把您自己的志愿服务时长存入时间银行，转让用于父母的陪伴服务——存入=价值被记录，转让=价值被传递。</view>
      <view class="sy-label">转让时长（小时）</view>
      <input class="sy-input" type="number" v-model="hours" placeholder="如：2" />
      <view class="sy-label">留言（选填）</view>
      <input class="sy-input" v-model="note" placeholder="想对爸妈说的话" />
      <button class="sy-btn" style="margin-top: 24rpx;" @tap="doTransfer">确认转让</button>
      <view v-if="transfers.length" style="margin-top: 20rpx;">
        <view v-for="(t, i) in transfers" :key="i" class="sy-row-between" style="padding: 10rpx 0; border-bottom: 1rpx dashed #ede0cc;">
          <text>{{ t.date }} · 转让 {{ t.hours }} 小时</text>
          <text class="sy-muted">{{ t.note }}</text>
        </view>
      </view>
    </view>

    <view class="sy-card">
      <view class="sy-card-title">🧾 积分明细</view>
      <view v-for="r in records" :key="r.id" class="rec">
        <view class="rec-main">
          <view class="rec-title">{{ r.title }}</view>
          <view class="sy-muted">{{ r.date }} · 记录人：{{ r.recorder }}</view>
        </view>
        <view class="rec-amount">+{{ r.amount }}</view>
      </view>
    </view>

    <view class="sy-card">
      <view class="sy-card-title">🎁 代父母兑换</view>
      <button class="sy-btn-plain" @tap="goExchange">打开兑换清单</button>
    </view>
  </view>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useAppStore } from '../../stores/app.js'
import { pointTypeMeta } from '../../utils/nav.js'

const store = useAppStore()
const elder = computed(() => store.currentElder)
const total = computed(() => (elder.value ? store.totalPoints(elder.value.id) : 0))
const records = computed(() => (elder.value ? store.recordsOf(elder.value.id) : []))
const transfers = computed(() => store.data.transfers)
const hours = ref('')
const note = ref('')

function doTransfer() {
  const h = Number(hours.value)
  if (!h || h <= 0) return uni.showToast({ title: '请输入时长', icon: 'none' })
  store.transferTime({ hours: h, note: note.value })
  hours.value = ''
  note.value = ''
  uni.showToast({ title: '转让成功，已记入时间银行', icon: 'none' })
}
function goExchange() {
  uni.navigateTo({ url: '/pages/points/pool?elderId=' + elder.value.id })
}
</script>

<style scoped>
.pb-total { font-size: 48rpx; font-weight: 900; color: #c05f2e; }
.pb-types { display: flex; margin-top: 24rpx; }
.pb-type { flex: 1; text-align: center; }
.pb-type-num { font-size: 40rpx; font-weight: 800; }
.pb-type-name { font-size: 22rpx; color: #8a7563; margin-top: 4rpx; }
.rec { display: flex; justify-content: space-between; align-items: center; padding: 16rpx 0; border-bottom: 1rpx dashed #ede0cc; }
.rec-main { flex: 1; }
.rec-title { font-size: 28rpx; color: #4a3728; }
.rec-amount { font-size: 32rpx; font-weight: 800; color: #b5493a; }
</style>
