<template>
  <view class="sy-page" v-if="elder">
    <view class="sy-notice">
      伦理承诺：AI温情陪伴是补充性陪伴，不替代真实人际关系；全程知情同意、志愿者陪同、有主题有时长；发现老人明显不适、沉迷或现实感混淆，立即暂停并告知家属。
    </view>

    <view class="sy-card">
      <view class="sy-card-title">💛 为{{ elder.name }}预约陪伴服务</view>
      <view class="sy-muted">可选主题：看修复后的老照片 / 听老歌 / 聊聊从前的日子 / 节日视频问候</view>
      <view class="sy-label">日期</view>
      <input class="sy-input" v-model="date" placeholder="如：2026-12-15" />
      <view class="sy-label">主题</view>
      <input class="sy-input" v-model="theme" placeholder="如：听老歌《沂蒙山小调》" />
      <button class="sy-btn" style="margin-top: 24rpx;" @tap="book">提交预约</button>
      <view v-for="(b, i) in bookings" :key="i" class="bk">
        <text>{{ b.date }} · {{ b.theme }}</text>
        <text class="sy-tag sy-tag-gold" style="margin-left: 12rpx;">{{ b.status }}</text>
      </view>
    </view>

    <view class="sy-card">
      <view class="sy-card-title">📋 陪伴记录与情绪反馈（志愿者填写）</view>
      <view v-for="s in sessions" :key="s.id" class="ses">
        <view class="sy-row-between">
          <text class="ses-theme">{{ s.theme }}</text>
          <text class="sy-tag" :class="s.mood.includes('愉快') ? 'sy-tag-green' : 'sy-tag-gold'">{{ s.mood }}</text>
        </view>
        <view class="sy-muted">{{ s.date }} · {{ s.duration }} · 陪同志愿者：{{ s.volunteer }}</view>
        <view class="ses-note">{{ s.note }}</view>
      </view>
      <view v-if="!sessions.length" class="sy-muted">暂无记录。</view>
    </view>

    <view class="sy-card">
      <view class="sy-card-title">🖼 老照片彩色化修复</view>
      <view class="sy-muted">逝者照片修复仅用于老人个人回忆，不公开传播。需老人本人或监护人明确知情同意后，按最小必要范围收集资料。</view>
      <view class="photo-demo">
        <view class="photo-old">黑白原片</view>
        <view class="photo-arrow">→</view>
        <view class="photo-new">彩色修复（示意）</view>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useAppStore } from '../../stores/app.js'

const store = useAppStore()
const elder = computed(() => store.currentElder)
const sessions = computed(() =>
  store.data.companionSessions.filter((s) => s.elderId === (elder.value ? elder.value.id : ''))
)
const bookings = computed(() => store.data.companionBookings)
const date = ref('')
const theme = ref('')

function book() {
  if (!date.value || !theme.value) return uni.showToast({ title: '请填写日期和主题', icon: 'none' })
  store.bookCompanion({ date: date.value, theme: theme.value })
  date.value = ''
  theme.value = ''
  uni.showToast({ title: '预约成功，等待志愿者确认', icon: 'none' })
}
</script>

<style scoped>
.bk { padding: 12rpx 0; font-size: 26rpx; border-bottom: 1rpx dashed #ede0cc; }
.ses { padding: 18rpx 0; border-bottom: 1rpx dashed #ede0cc; }
.ses-theme { font-size: 29rpx; font-weight: 700; }
.ses-note { margin-top: 8rpx; font-size: 26rpx; color: #4a3728; background: #faf4e8; border-radius: 12rpx; padding: 14rpx; }
.photo-demo { display: flex; align-items: center; justify-content: center; gap: 24rpx; margin-top: 20rpx; }
.photo-old, .photo-new {
  width: 220rpx; height: 160rpx; border-radius: 16rpx;
  display: flex; align-items: center; justify-content: center; font-size: 24rpx;
}
.photo-old { background: #d9d4cc; color: #6b6459; }
.photo-arrow { font-size: 40rpx; color: #e3a72f; }
.photo-new { background: linear-gradient(135deg, #f2c98a, #d98e5f); color: #fff8ec; }
</style>
