<template>
  <view class="sy-page">
    <view class="sy-card">
      <view class="sy-card-title">🚪 新增探访记录</view>
      <view class="sy-label">探访对象</view>
      <picker :range="elderNames" @change="onElder">
        <view class="sy-input picker">{{ elderNames[elderIdx] || '请选择' }}</view>
      </picker>
      <view class="sy-label">老人状态</view>
      <view class="seg">
        <text v-for="m in moods" :key="m" class="seg-item" :class="{ active: form.mood === m }" @tap="form.mood = m">{{ m }}</text>
      </view>
      <view class="sy-label">探访摘要（身体状况、生活情况、情绪表现）</view>
      <textarea class="sy-input" style="height: 150rpx;" v-model="form.summary" placeholder="如：血压正常，米面充足，情绪平稳……" />
      <view class="sy-label">后续跟进</view>
      <input class="sy-input" v-model="form.followUp" placeholder="如：下周继续探访，关注腿疼变化" />
      <button class="sy-btn" style="margin-top: 28rpx;" @tap="submit">保存记录</button>
      <view class="sy-muted" style="margin-top: 16rpx;">如发现明显孤独或情绪风险：只形成关注名单交村委会跟进，不做医疗判断；涉及医疗一律提示遵医嘱并走转诊流程。</view>
    </view>

    <view class="sy-card">
      <view class="sy-card-title">🕐 探访台账（{{ visits.length }} 条）</view>
      <view v-for="v in visits" :key="v.id" class="visit">
        <view class="sy-row-between">
          <text class="v-name">{{ name(v.elderId) }} · {{ v.date }}</text>
          <text class="sy-tag" :class="v.mood === '愉快' || v.mood === '积极' ? 'sy-tag-green' : 'sy-tag-gold'">{{ v.mood }}</text>
        </view>
        <view class="v-body">{{ v.summary }}</view>
        <view class="sy-muted" v-if="v.followUp">跟进：{{ v.followUp }}</view>
        <view class="sy-muted">记录人：{{ v.volunteer }}</view>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref, reactive, computed } from 'vue'
import { useAppStore } from '../../stores/app.js'

const store = useAppStore()
const elders = computed(() => store.data.elders)
const elderNames = computed(() => elders.value.map((e) => `${e.name}（${e.age}岁）`))
const visits = computed(() => store.data.visitRecords)
const elderIdx = ref(0)
const moods = ['平静', '愉快', '积极', '低落']
const form = reactive({ mood: '平静', summary: '', followUp: '' })

function name(id) { const e = store.elderById(id); return e ? e.name : id }
function onElder(e) { elderIdx.value = Number(e.detail.value) }

function submit() {
  const elder = elders.value[elderIdx.value]
  if (!elder || !form.summary) return uni.showToast({ title: '请选择对象并填写摘要', icon: 'none' })
  store.addVisit({ elderId: elder.id, summary: form.summary, mood: form.mood, followUp: form.followUp })
  form.summary = ''
  form.followUp = ''
  uni.showToast({ title: '已记入探访台账', icon: 'none' })
}
</script>

<style scoped>
.seg { display: flex; gap: 12rpx; flex-wrap: wrap; }
.seg-item {
  padding: 10rpx 30rpx; border-radius: 999rpx; font-size: 25rpx;
  background: #fffdf8; border: 2rpx solid #ede0cc; color: #8a7563;
}
.seg-item.active { background: #c05f2e; border-color: #c05f2e; color: #fff8ec; }
.picker { color: #4a3728; }
.visit { padding: 18rpx 0; border-bottom: 1rpx dashed #ede0cc; }
.v-name { font-size: 28rpx; font-weight: 700; color: #9a4a22; }
.v-body { font-size: 26rpx; color: #4a3728; margin: 8rpx 0; }
</style>
