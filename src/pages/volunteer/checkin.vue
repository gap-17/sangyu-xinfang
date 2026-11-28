<template>
  <view class="sy-page">
    <view class="sy-card">
      <view class="sy-card-title">✅ 活动签到（一键为报名老人记功）</view>
      <view class="sy-muted">签到即按活动所属举措自动记入对应积分（每场 20 分/人），逐笔留痕：参与人、时间、内容。</view>
      <view v-for="a in upcoming" :key="a.id" class="act">
        <view class="act-main">
          <view class="act-title">{{ a.title }}</view>
          <view class="sy-muted">{{ a.date }} {{ a.time }} · {{ a.place }}</view>
          <view class="sy-muted">报名：{{ a.enrolled.map(name).join('、') || '暂无' }}</view>
        </view>
        <button class="sy-btn act-btn" @tap="checkin(a)">签到记功</button>
      </view>
      <view v-if="!upcoming.length" class="sy-muted">暂无待执行活动。</view>
    </view>

    <view class="sy-card">
      <view class="sy-card-title">✍️ 手动积分录入（口述/传授等按贡献分等级）</view>
      <view class="sy-label">老人</view>
      <picker :range="elderNames" @change="onElder">
        <view class="sy-input picker">{{ elderNames[elderIdx] || '请选择' }}</view>
      </picker>
      <view class="sy-label">积分类型</view>
      <view class="seg-wrap">
        <text v-for="(m, k) in pointTypeMeta" :key="k" class="seg-item" :class="{ active: form.type === k }" @tap="form.type = k">
          {{ m.icon }} {{ m.name }}
        </text>
      </view>
      <view class="sy-label">分值</view>
      <input class="sy-input" type="number" v-model="form.amount" placeholder="如：30" />
      <view class="sy-label">事由</view>
      <input class="sy-input" v-model="form.title" placeholder="如：乡艺课堂：教孩子们编柳筐" />
      <button class="sy-btn" style="margin-top: 28rpx;" @tap="submit">录入积分</button>
    </view>

    <view class="sy-card">
      <view class="sy-card-title">🧾 最近录入</view>
      <view v-for="r in recent" :key="r.id" class="rec">
        <view class="rec-main">
          <view>{{ name(r.elderId) }} · {{ r.title }}</view>
          <view class="sy-muted">{{ r.date }} · {{ r.recorder }}</view>
        </view>
        <view class="rec-amount">+{{ r.amount }}</view>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref, reactive, computed } from 'vue'
import { useAppStore } from '../../stores/app.js'
import { pointTypeMeta } from '../../utils/nav.js'

const store = useAppStore()
const upcoming = computed(() => store.upcomingActivities)
const elders = computed(() => store.data.elders)
const elderNames = computed(() => elders.value.map((e) => `${e.name}（${e.age}岁）`))
const recent = computed(() => [...store.data.pointRecords].sort((a, b) => (a.date < b.date ? 1 : -1)).slice(0, 8))
const elderIdx = ref(0)
const form = reactive({ type: 'teach', amount: '', title: '' })

function name(id) { const e = store.elderById(id); return e ? e.name : id }
function onElder(e) { elderIdx.value = Number(e.detail.value) }

function checkin(a) {
  uni.showModal({
    title: '签到确认',
    content: `确认「${a.title}」已完成，并为 ${a.enrolled.length} 位报名老人各记 20 分${pointTypeMeta[stagePoint(a.stage)] ? '（' + pointTypeMeta[stagePoint(a.stage)].name + '）' : ''}？`,
    success: (r) => {
      if (r.confirm) {
        const n = store.checkinActivity(a.id)
        uni.showToast({ title: `已为 ${n} 位老人记功`, icon: 'none' })
      }
    }
  })
}
function stagePoint(stage) {
  const map = { digital: 'study', oral: 'oral', craft: 'teach', market: 'convert', companion: 'companion' }
  return map[stage]
}
function submit() {
  const elder = elders.value[elderIdx.value]
  const amount = Number(form.amount)
  if (!elder || !amount || !form.title) return uni.showToast({ title: '请填写完整', icon: 'none' })
  store.addPointRecord({ elderId: elder.id, type: form.type, amount, title: form.title })
  form.amount = ''
  form.title = ''
  uni.showToast({ title: '录入成功，笔笔可溯', icon: 'none' })
}
</script>

<style scoped>
.act { display: flex; justify-content: space-between; align-items: center; padding: 18rpx 0; border-bottom: 1rpx dashed #ede0cc; gap: 16rpx; }
.act-main { flex: 1; }
.act-title { font-size: 28rpx; font-weight: 700; }
.act-btn { padding: 14rpx 24rpx; font-size: 24rpx; margin: 0; flex-shrink: 0; line-height: 1.4; }
.seg-wrap { display: flex; flex-wrap: wrap; gap: 12rpx; }
.seg-item {
  padding: 10rpx 22rpx; border-radius: 999rpx; font-size: 23rpx;
  background: #fffdf8; border: 2rpx solid #ede0cc; color: #8a7563;
}
.seg-item.active { background: #c05f2e; border-color: #c05f2e; color: #fff8ec; }
.picker { color: #4a3728; }
.rec { display: flex; justify-content: space-between; padding: 14rpx 0; border-bottom: 1rpx dashed #ede0cc; font-size: 26rpx; }
.rec-main { flex: 1; }
.rec-amount { font-weight: 800; color: #b5493a; }
</style>
