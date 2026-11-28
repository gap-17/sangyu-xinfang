<template>
  <view class="sy-page elder-page">
    <view class="sy-notice" style="font-size: 32rpx;">
      想学哪一课，点开就行。学不会也不要紧，志愿者会上门教。
    </view>
    <view v-for="c in courses" :key="c.id" class="sy-card course-card" @tap="open(c.id)">
      <view class="row1">
        <view class="course-module">{{ c.module }}</view>
        <view class="course-level">{{ c.level }}</view>
      </view>
      <view class="elder-big-title" style="font-size: 44rpx;">{{ c.title }}</view>
      <view class="elder-big-text sy-primary-text">共 {{ c.lessonCount }} 课 · 点我学 ›</view>
    </view>
  </view>
</template>

<script setup>
import { computed } from 'vue'
import { mock } from '../../stores/app.js'

const courses = computed(() => mock.courses)

function open(id) {
  uni.navigateTo({ url: '/pages/elder/class-detail?id=' + id })
}
</script>

<style scoped>
.course-card:active { transform: scale(0.98); }
.row1 { display: flex; justify-content: space-between; margin-bottom: 12rpx; }
.course-module {
  background: #e9edde;
  color: #5d6e42;
  font-size: 28rpx;
  padding: 6rpx 24rpx;
  border-radius: 999rpx;
}
.course-level {
  background: #f6e8d2;
  color: #9a4a22;
  font-size: 28rpx;
  padding: 6rpx 24rpx;
  border-radius: 999rpx;
}
</style>
