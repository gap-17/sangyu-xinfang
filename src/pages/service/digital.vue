<template>
  <view class="sy-page">
    <view class="sy-card" style="border-left: 12rpx solid #c05f2e;">
      <view class="sy-card-title">📱 第一阶 · 银龄数字工坊 —— 社会认可（能参与）</view>
      <view class="sy-muted">核心人群：60-69岁年轻老人。产品形态：纸质大字课程卡 + 志愿者上门教学；AI仅用于生成大字讲义、语音提示与答疑辅助，现场教学以志愿者为主。</view>
    </view>

    <view class="sy-card">
      <view class="sy-card-title">📚 六模块课程包</view>
      <view class="sy-muted">每项技能拆成"按哪里、点什么、出现什么画面"的具体步骤，配图文卡片与大字版讲义。</view>
      <view v-for="c in courses" :key="c.id" class="course">
        <view class="sy-row-between">
          <view>
            <view class="course-title">{{ c.title }}</view>
            <view class="sy-muted">{{ c.module }} · {{ c.level }} · {{ c.lessonCount }}课时 · {{ c.steps.length }}个步骤</view>
          </view>
          <text class="sy-tag sy-tag-green">小班≤8人</text>
        </view>
      </view>
    </view>

    <view class="sy-card">
      <view class="sy-card-title">🤝 数字伙伴台账（学习进度）</view>
      <view v-for="e in learners" :key="e.id" class="partner">
        <view class="sy-row-between">
          <text class="p-name">{{ e.name }}（{{ e.age }}岁）</text>
          <text class="sy-tag sy-tag-gold">学习积分 {{ e.points.study }}</text>
        </view>
        <view class="sy-bar-track" style="margin-top: 10rpx;">
          <view class="sy-bar-fill" :style="{ width: progress(e) + '%' }"></view>
        </view>
        <view class="sy-muted" style="margin-top: 6rpx;">课程进度 {{ progress(e) }}% · {{ progressNote(e) }}</view>
      </view>
    </view>

    <view class="sy-card">
      <view class="sy-card-title">🛠 服务方式</view>
      <view class="way">· 社区小班教学：每班不超过8人，逐人指导</view>
      <view class="way">· 上门一对一：为行动不便老人提供</view>
      <view class="way">· 购机点位合作：新机购买现场协助调试老人模式</view>
      <view class="way">· 活动安排避开农忙时段，考虑方言与读写状况</view>
    </view>
  </view>
</template>

<script setup>
import { computed } from 'vue'
import { useAppStore, mock } from '../../stores/app.js'

const store = useAppStore()
const courses = mock.courses
const learners = computed(() =>
  store.data.elders.filter((e) => e.matchedServices.includes('digital') || e.points.study > 0)
)

function progress(e) {
  return Math.min(100, Math.round((e.points.study / 90) * 100))
}
function progressNote(e) {
  const p = progress(e)
  if (p >= 100) return '六模块全部结业 ✅'
  if (p >= 60) return '已掌握：视频通话、老人模式'
  if (p > 0) return '已掌握：基础操作'
  return '尚未开课'
}
</script>

<style scoped>
.course { padding: 16rpx 0; border-bottom: 1rpx dashed #ede0cc; }
.course-title { font-size: 28rpx; font-weight: 700; color: #4a3728; }
.partner { padding: 16rpx 0; border-bottom: 1rpx dashed #ede0cc; }
.p-name { font-size: 27rpx; font-weight: 700; }
.way { font-size: 26rpx; color: #4a3728; padding: 8rpx 0; }
</style>
