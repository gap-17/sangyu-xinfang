<template>
  <view class="sy-page elder-page" v-if="course">
    <view class="sy-card" style="text-align: center;">
      <view class="course-module">{{ course.module }}</view>
      <view class="elder-big-title" style="margin-top: 16rpx;">{{ course.title }}</view>
    </view>

    <view v-for="(s, i) in course.steps" :key="i" class="sy-card step-card">
      <view class="step-num">{{ i + 1 }}</view>
      <view class="step-body">
        <view class="elder-big-text sy-bold">{{ s.action }}</view>
        <view class="elder-big-text" style="color: #7a8b5c;">👀 {{ s.screen }}</view>
      </view>
    </view>

    <button class="sy-btn elder-big-btn" @tap="speakAll">🔊 全部念给我听</button>
    <button class="sy-btn-plain elder-big-btn" style="margin-top: 24rpx;" @tap="done">✅ 我学会了</button>
    <view class="sy-notice" style="margin-top: 32rpx; font-size: 28rpx;">
      点「我学会了」后，志愿者核实通过会为您记 学习积分。
    </view>
  </view>
</template>

<script setup>
import { ref, computed } from 'vue'
import { onLoad } from '@dcloudio/uni-app'
import { useAppStore, mock } from '../../stores/app.js'

const store = useAppStore()
const courseId = ref('')
const course = computed(() => mock.courses.find((c) => c.id === courseId.value))

onLoad((q) => { courseId.value = q.id })

function speakAll() {
  // #ifdef H5
  if (window.speechSynthesis && course.value) {
    const text = course.value.steps.map((s, i) => `第${i + 1}步，${s.action}。${s.screen}。`).join('')
    const u = new SpeechSynthesisUtterance(text)
    u.lang = 'zh-CN'
    u.rate = 0.75
    window.speechSynthesis.cancel()
    window.speechSynthesis.speak(u)
    return
  }
  // #endif
  uni.showToast({ title: '当前设备不支持朗读', icon: 'none' })
}

function done() {
  const elder = store.currentElder
  if (elder) {
    store.addPointRecord({
      elderId: elder.id, type: 'study', amount: 5,
      title: `数字课堂自学：${course.value.title}`
    })
  }
  uni.showToast({ title: '真棒！已记录，等志愿者核实', icon: 'none' })
  setTimeout(() => uni.navigateBack(), 1200)
}
</script>

<style scoped>
.course-module {
  display: inline-block;
  background: #e9edde;
  color: #5d6e42;
  font-size: 28rpx;
  padding: 6rpx 24rpx;
  border-radius: 999rpx;
}
.step-card { display: flex; gap: 24rpx; align-items: flex-start; }
.step-num {
  width: 88rpx; height: 88rpx;
  border-radius: 50%;
  background: linear-gradient(145deg, #d0703c, #a84f24);
  color: #fff8ec;
  font-size: 48rpx;
  font-weight: 900;
  display: flex; align-items: center; justify-content: center;
  flex-shrink: 0;
}
.step-body { flex: 1; }
</style>
