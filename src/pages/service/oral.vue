<template>
  <view class="sy-page">
    <view class="sy-card" style="border-left: 12rpx solid #e3a72f;">
      <view class="sy-card-title">📖 第二阶 · 口述人生 · 生命叙事 —— 自我认可（被看见）</view>
      <view class="sy-muted">优先面向80岁以上高龄老人、退休村干部及有特殊职业经历的老人。让老人的人生经验被郑重记录与公开展示——"我的故事值得被记住"。</view>
    </view>

    <view class="sy-card">
      <view class="sy-card-title">🎙 访谈流程（半结构化 · 每次≤1小时）</view>
      <view class="step" v-for="(s, i) in flow" :key="i">
        <view class="step-dot">{{ i + 1 }}</view>
        <view class="step-text">{{ s }}</view>
      </view>
      <button class="sy-btn" style="margin-top: 24rpx;" @tap="book">为老人登记访谈意向</button>
    </view>

    <view class="sy-card">
      <view class="sy-card-title">📚 口述成书三件套 · 成果展厅</view>
      <view v-for="w in works" :key="w.id" class="work">
        <view class="sy-row-between">
          <text class="w-title">《{{ w.title.replace(/[《》]/g, '') }}》</text>
          <text class="sy-tag sy-tag-gold">{{ w.type }}</text>
        </view>
        <view class="sy-muted">讲述人：{{ name(w.elderId) }} · {{ w.date }} · 已本人确认并授权</view>
        <view class="w-excerpt">{{ w.excerpt.slice(0, 60) }}……</view>
      </view>
      <view class="sy-muted" style="margin-top: 12rpx;">整理流程：语音转写 → 秘书学专业同学整理初稿 → 老人逐段确认 → 授权后生成回忆录/短剧脚本/有声书 → 社区展示，授予"乡忆讲述人"标识。</view>
    </view>

    <view class="sy-card">
      <view class="sy-card-title">🏅 乡忆讲述人</view>
      <view v-for="e in narrators" :key="e.id" class="narrator">
        <text>🎖 {{ e.name }}</text>
        <text class="sy-tag sy-tag-gold" style="margin-left: 12rpx;">口述积分 {{ e.points.oral }}</text>
      </view>
    </view>

    <view class="sy-notice">
      AI边界：AI仅用于转写、整理、老照片修复与短剧生成，不虚构老人未讲述的内容；逝者照片修复仅用于个人回忆，不公开传播。对表达能力有限或认知功能下降的老人，采用陪伴式倾听、家属补充线索降低门槛。
    </view>
  </view>
</template>

<script setup>
import { computed } from 'vue'
import { useAppStore } from '../../stores/app.js'

const store = useAppStore()
const works = computed(() => store.data.oralWorks)
const narrators = computed(() => store.data.elders.filter((e) => e.points.oral > 0))

const flow = [
  '自愿报名并签署授权同意书（口述、影像、展示分别单独授权）',
  '受训大学生访谈者围绕童年、务农经历、家庭变迁、乡村变化访谈',
  '语音转写为文字，秘书学专业同学整理回忆录初稿',
  '初稿交老人逐段确认，不改老人自己的话',
  '经授权生成短剧脚本、有声书或图文回忆录，社区展示'
]

function name(id) { const e = store.elderById(id); return e ? e.name : id }
function book() {
  uni.showModal({
    title: '登记访谈意向',
    content: '已登记。志愿者将入户确认老人意愿与身体状态，签署授权同意书后排期。（演示模拟）',
    showCancel: false
  })
}
</script>

<style scoped>
.step { display: flex; gap: 18rpx; align-items: flex-start; padding: 10rpx 0; }
.step-dot {
  width: 48rpx; height: 48rpx; border-radius: 50%; background: #e3a72f; color: #fff;
  display: flex; align-items: center; justify-content: center; font-size: 26rpx; font-weight: 800; flex-shrink: 0;
}
.step-text { flex: 1; font-size: 26rpx; color: #4a3728; padding-top: 6rpx; }
.work { padding: 16rpx 0; border-bottom: 1rpx dashed #ede0cc; }
.w-title { font-size: 29rpx; font-weight: 800; color: #9a4a22; }
.w-excerpt { margin-top: 8rpx; font-size: 25rpx; color: #8a7563; }
.narrator { padding: 12rpx 0; font-size: 27rpx; border-bottom: 1rpx dashed #ede0cc; }
</style>
