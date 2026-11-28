<template>
  <view class="sy-page elder-page" v-if="elder">
    <view class="sy-card" style="text-align: center;">
      <view class="elder-big-title">想谁了，就点谁</view>
      <view class="elder-big-text" style="color: #8a7563;">点了以后，手机会帮您拨过去</view>
    </view>

    <view v-for="(c, i) in elder.children" :key="i" class="sy-card family-card">
      <view class="fam-avatar">🧑</view>
      <view class="fam-info">
        <view class="elder-big-title" style="font-size: 46rpx;">{{ c.name }}</view>
        <view class="elder-big-text" style="color: #8a7563;">{{ c.relation }} · 在{{ c.city }}</view>
        <view class="elder-big-text" style="color: #b5493a;">上次通话：{{ c.lastCall }}</view>
      </view>
    </view>

    <button class="sy-btn elder-big-btn elder-huge-btn" @tap="call('phone')">
      ☎️ 打电话给 {{ firstName }}
    </button>
    <button class="sy-btn elder-big-btn elder-huge-btn" style="margin-top: 28rpx; background: linear-gradient(135deg, #8b9c6a, #64744a);" @tap="call('video')">
      📹 视频看看 {{ firstName }}
    </button>

    <view class="sy-card" style="margin-top: 40rpx;">
      <view class="elder-big-title" style="font-size: 40rpx;">💛 还有人惦记您</view>
      <view class="elder-big-text">志愿者每周都会来看您。</view>
      <view class="elder-big-text">村里每月有活动，都给您留着位子。</view>
    </view>

    <button class="sy-btn-plain elder-big-btn" style="margin-top: 28rpx;" @tap="sos">🆘 找志愿者帮忙</button>
  </view>
</template>

<script setup>
import { computed } from 'vue'
import { useAppStore } from '../../stores/app.js'

const store = useAppStore()
const elder = computed(() => store.currentElder)
const firstName = computed(() =>
  elder.value && elder.value.children.length ? elder.value.children[0].name : '家人'
)

function call(type) {
  const name = firstName.value
  uni.showModal({
    title: type === 'phone' ? '打电话' : '视频通话',
    content: `正在呼叫 ${name}……（演示模拟，正式版将直接调起拨号/微信视频）`,
    showCancel: false,
    confirmText: '好的'
  })
}
function sos() {
  uni.showModal({
    title: '找志愿者',
    content: '已通知包联志愿者小徐，她会尽快给您回电话。（演示模拟）',
    showCancel: false,
    confirmText: '好的'
  })
}
</script>

<style scoped>
.family-card { display: flex; gap: 28rpx; align-items: center; }
.fam-avatar {
  width: 120rpx; height: 120rpx;
  border-radius: 50%;
  background: #f6e8d2;
  font-size: 64rpx;
  display: flex; align-items: center; justify-content: center;
  flex-shrink: 0;
}
.fam-info { flex: 1; }
</style>
