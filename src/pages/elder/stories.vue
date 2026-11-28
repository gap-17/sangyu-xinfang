<template>
  <view class="sy-page elder-page">
    <view class="sy-notice" style="font-size: 32rpx;">
      点开就能听、能看，都是村里老人们自己的故事
    </view>
    <view v-for="w in works" :key="w.id" class="sy-card story-card" @tap="open(w.id)">
      <view class="story-type">{{ w.type }}</view>
      <view class="elder-big-title" style="font-size: 46rpx;">{{ w.title }}</view>
      <view class="elder-big-text" style="color: #8a7563;">讲述人：{{ elderName(w.elderId) }} · {{ w.date }}</view>
      <view class="elder-big-text sy-primary-text" style="margin-top: 12rpx;">点我看故事 ›</view>
    </view>
  </view>
</template>

<script setup>
import { computed } from 'vue'
import { useAppStore } from '../../stores/app.js'

const store = useAppStore()
const works = computed(() => store.data.oralWorks)

function elderName(id) {
  const e = store.elderById(id)
  return e ? e.name : ''
}
function open(id) {
  uni.navigateTo({ url: '/pages/elder/story-detail?id=' + id })
}
</script>

<style scoped>
.story-card:active { transform: scale(0.98); }
.story-type {
  display: inline-block;
  background: #f7e9c8;
  color: #a07414;
  font-size: 28rpx;
  padding: 6rpx 24rpx;
  border-radius: 999rpx;
  margin-bottom: 16rpx;
}
</style>
