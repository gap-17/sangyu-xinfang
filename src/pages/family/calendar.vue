<template>
  <view class="sy-page" v-if="elder">
    <view class="sy-card">
      <view class="sy-card-title">📅 近期活动（可代报名）</view>
      <view v-for="a in upcoming" :key="a.id" class="act">
        <view class="act-main">
          <view class="act-title">{{ a.title }}</view>
          <view class="sy-muted">{{ a.date }} {{ a.time }} · {{ a.place }}</view>
          <view class="sy-muted">已报名 {{ a.enrolled.length }}/{{ a.capacity }} 人</view>
        </view>
        <view class="act-side">
          <text v-if="a.enrolled.includes(elder.id)" class="sy-tag sy-tag-green">已报名</text>
          <button v-else class="sy-btn-plain act-btn" @tap="enroll(a)">代报名</button>
        </view>
      </view>
    </view>

    <view class="sy-card">
      <view class="sy-card-title">🏮 节日陪伴预约</view>
      <view class="sy-muted">逢年过节，为父母预约一次志愿者上门陪伴（贴春联、包饺子、拍全家福视频）。</view>
      <view class="sy-label">日期</view>
      <input class="sy-input" v-model="visitDate" placeholder="如：2027-01-28（除夕）" />
      <view class="sy-label">想安排的活动</view>
      <input class="sy-input" v-model="visitTheme" placeholder="如：一起包饺子、拍视频给我看" />
      <button class="sy-btn" style="margin-top: 24rpx;" @tap="bookVisit">提交预约</button>
      <view v-for="(b, i) in bookings" :key="i" class="bk">
        <text>{{ b.date }} · {{ b.theme }}</text>
        <text class="sy-tag sy-tag-gold" style="margin-left: 12rpx;">{{ b.status }}</text>
      </view>
    </view>

    <view class="sy-card">
      <view class="sy-card-title">✅ 已完成的活动</view>
      <view v-for="a in done" :key="a.id" class="act-done">
        <text>{{ a.date }} {{ a.title }}</text>
        <text class="sy-tag sy-tag-green" v-if="a.enrolled.includes(elder.id)">父母参与</text>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useAppStore } from '../../stores/app.js'

const store = useAppStore()
const elder = computed(() => store.currentElder)
const upcoming = computed(() => store.upcomingActivities)
const done = computed(() => store.doneActivities)
const bookings = computed(() => store.data.companionBookings)
const visitDate = ref('')
const visitTheme = ref('')

function enroll(a) {
  if (store.enrollActivity(a.id, elder.value.id, true)) {
    uni.showToast({ title: '报名成功，志愿者会提前提醒老人', icon: 'none' })
  }
}
function bookVisit() {
  if (!visitDate.value || !visitTheme.value) return uni.showToast({ title: '请填写日期和活动', icon: 'none' })
  store.bookCompanion({ date: visitDate.value, theme: visitTheme.value })
  visitDate.value = ''
  visitTheme.value = ''
  uni.showToast({ title: '预约成功', icon: 'none' })
}
</script>

<style scoped>
.act { display: flex; justify-content: space-between; align-items: center; padding: 18rpx 0; border-bottom: 1rpx dashed #ede0cc; }
.act-main { flex: 1; }
.act-title { font-size: 29rpx; font-weight: 700; color: #4a3728; }
.act-btn { padding: 10rpx 28rpx; font-size: 24rpx; border-radius: 999rpx; margin: 0; line-height: 1.5; }
.act-done { display: flex; justify-content: space-between; align-items: center; padding: 14rpx 0; font-size: 26rpx; border-bottom: 1rpx dashed #ede0cc; }
.bk { padding: 12rpx 0; font-size: 26rpx; border-bottom: 1rpx dashed #ede0cc; }
</style>
