<template>
  <view class="sy-page elder-page" v-if="work">
    <view class="sy-card">
      <view class="story-type">{{ work.type }}</view>
      <view class="elder-big-title">{{ work.title }}</view>
      <view class="elder-big-text" style="color: #8a7563;">
        讲述人：{{ elder ? elder.name : '' }} · {{ work.date }}
      </view>
      <view class="sy-divider"></view>
      <view class="elder-big-text story-text">{{ work.excerpt }}</view>
    </view>

    <button class="sy-btn elder-big-btn" @tap="speak">🔊 念给我听</button>
    <button class="sy-btn-plain elder-big-btn" style="margin-top: 24rpx;" @tap="stopSpeak">⏹ 不念了</button>

    <view class="sy-notice" style="margin-top: 32rpx; font-size: 28rpx;">
      这是「口述人生 · 生命叙事」的成果，已经老人本人确认并授权展示。
    </view>
  </view>
</template>

<script setup>
import { ref, computed } from 'vue'
import { onLoad } from '@dcloudio/uni-app'
import { useAppStore } from '../../stores/app.js'

const store = useAppStore()
const workId = ref('')
const work = computed(() => store.data.oralWorks.find((w) => w.id === workId.value))
const elder = computed(() => (work.value ? store.elderById(work.value.elderId) : null))

onLoad((q) => { workId.value = q.id })

function speak() {
  // #ifdef H5
  if (window.speechSynthesis && work.value) {
    const u = new SpeechSynthesisUtterance(work.value.excerpt)
    u.lang = 'zh-CN'
    u.rate = 0.8
    window.speechSynthesis.cancel()
    window.speechSynthesis.speak(u)
    return
  }
  // #endif
  uni.showToast({ title: '当前设备不支持朗读', icon: 'none' })
}
function stopSpeak() {
  // #ifdef H5
  if (window.speechSynthesis) window.speechSynthesis.cancel()
  // #endif
  uni.showToast({ title: '已停止', icon: 'none' })
}
</script>

<style scoped>
.story-type {
  display: inline-block;
  background: #f7e9c8;
  color: #a07414;
  font-size: 28rpx;
  padding: 6rpx 24rpx;
  border-radius: 999rpx;
  margin-bottom: 16rpx;
}
.story-text { text-indent: 2em; }
</style>
