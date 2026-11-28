<template>
  <view class="sy-page">
    <view class="sy-notice">
      以下成果均经老人本人逐段确认并单独授权展示。您可以把父母的故事分享给家人，让下一代知道"我是谁、从哪里来"。
    </view>

    <view v-for="w in works" :key="w.id" class="sy-card">
      <view class="row1">
        <text class="sy-tag sy-tag-gold">{{ w.type }}</text>
        <text class="sy-tag sy-tag-green">已授权</text>
      </view>
      <view class="work-title">{{ w.title }}</view>
      <view class="sy-muted">讲述人：{{ elderName(w.elderId) }} · {{ w.date }}</view>
      <view class="work-excerpt" :class="{ expanded: expanded.includes(w.id) }">{{ w.excerpt }}</view>
      <view class="work-actions">
        <text class="link" @tap="toggle(w.id)">{{ expanded.includes(w.id) ? '收起' : '展开全文' }}</text>
        <text class="link" @tap="share(w)">📤 分享给家人</text>
      </view>
    </view>

    <view v-if="!works.length" class="sy-card">
      <view class="sy-muted" style="text-align: center;">暂无口述成果，志愿者完成访谈并整理后将在此展示。</view>
    </view>

    <view class="sy-card">
      <view class="sy-card-title">🎙 为父母预约一次口述访谈</view>
      <view class="sy-muted">大学生访谈者上门半结构化访谈（每次1小时内），需老人自愿并签署授权同意书。</view>
      <button class="sy-btn" style="margin-top: 20rpx;" @tap="book">预约访谈</button>
    </view>
  </view>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useAppStore } from '../../stores/app.js'

const store = useAppStore()
const expanded = ref([])
const works = computed(() => {
  const elder = store.currentElder
  if (!elder) return store.data.oralWorks
  const mine = store.data.oralWorks.filter((w) => w.elderId === elder.id)
  return mine.length ? mine : store.data.oralWorks
})

function elderName(id) {
  const e = store.elderById(id)
  return e ? e.name : ''
}
function toggle(id) {
  const i = expanded.value.indexOf(id)
  if (i >= 0) expanded.value.splice(i, 1)
  else expanded.value.push(id)
}
function share(w) {
  uni.showToast({ title: `《${w.title}》分享链接已复制（演示）`, icon: 'none' })
}
function book() {
  uni.showModal({
    title: '预约口述访谈',
    content: '已提交预约，志愿者将与老人确认意愿并签署授权同意书后安排时间。（演示模拟）',
    showCancel: false
  })
}
</script>

<style scoped>
.row1 { margin-bottom: 12rpx; }
.work-title { font-size: 34rpx; font-weight: 800; color: #9a4a22; margin-bottom: 6rpx; }
.work-excerpt {
  margin-top: 16rpx; font-size: 27rpx; color: #4a3728; line-height: 1.8; text-indent: 2em;
  max-height: 160rpx; overflow: hidden; position: relative;
}
.work-excerpt.expanded { max-height: none; }
.work-actions { display: flex; justify-content: space-between; margin-top: 16rpx; }
.link { color: #c05f2e; font-size: 26rpx; }
</style>
