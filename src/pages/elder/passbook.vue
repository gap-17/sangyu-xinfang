<template>
  <view class="sy-page elder-page" v-if="elder">
    <view class="sy-card" style="text-align: center; border: 3rpx solid #e3a72f;">
      <view class="elder-big-text" style="color: #8a7563;">我的时光存折 · 总积分</view>
      <view class="eh-total">{{ total }}</view>
      <view class="elder-big-text sy-leaf-text">这些都是您挣来的荣誉！</view>
    </view>

    <view class="sy-card">
      <view class="elder-big-title" style="font-size: 42rpx;">我的五种积分</view>
      <view v-for="(m, k) in pointTypeMeta" :key="k" class="pt-row">
        <view class="elder-big-text">{{ m.icon }} {{ m.name }}</view>
        <view class="elder-big-text sy-bold sy-primary-text">{{ elder.points[k] || 0 }} 分</view>
      </view>
    </view>

    <view class="sy-card">
      <view class="elder-big-title" style="font-size: 42rpx;">最近记录</view>
      <view v-for="r in records.slice(0, 6)" :key="r.id" class="rec-item">
        <view class="elder-big-text">{{ r.title }}</view>
        <view class="elder-big-text sy-persimmon-text sy-bold">+{{ r.amount }} 分 · {{ r.date }}</view>
        <view class="sy-divider"></view>
      </view>
      <view class="elder-big-text" style="color: #8a7563; text-align: center; margin-top: 20rpx;">
        积分可以在村里换东西，问志愿者就行
      </view>
    </view>

    <button class="sy-btn elder-big-btn" @tap="goExchange">我要换东西</button>
    <button class="sy-btn-plain elder-big-btn" style="margin-top: 24rpx;" @tap="speakTotal">🔊 念给我听</button>
  </view>
</template>

<script setup>
import { computed } from 'vue'
import { useAppStore } from '../../stores/app.js'
import { pointTypeMeta } from '../../utils/nav.js'

const store = useAppStore()
const elder = computed(() => store.currentElder)
const total = computed(() => (elder.value ? store.totalPoints(elder.value.id) : 0))
const records = computed(() => (elder.value ? store.recordsOf(elder.value.id) : []))

function goExchange() {
  uni.navigateTo({ url: '/pages/points/pool?elderId=' + elder.value.id + '&big=1' })
}
function speakTotal() {
  // #ifdef H5
  if (window.speechSynthesis) {
    const u = new SpeechSynthesisUtterance(`${elder.value.name}，您的时光存折里一共有 ${total.value} 分。`)
    u.lang = 'zh-CN'
    u.rate = 0.8
    window.speechSynthesis.cancel()
    window.speechSynthesis.speak(u)
    return
  }
  // #endif
  uni.showToast({ title: `您一共有 ${total.value} 分`, icon: 'none' })
}
</script>

<style scoped>
.eh-total {
  font-size: 120rpx;
  font-weight: 900;
  color: #c05f2e;
  line-height: 1.3;
}
.pt-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16rpx 0;
  border-bottom: 1rpx dashed #ede0cc;
}
.rec-item { padding: 10rpx 0; }
</style>
