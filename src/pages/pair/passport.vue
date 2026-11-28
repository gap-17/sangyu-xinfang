<template>
  <view class="sy-page">
    <view class="sy-card pair-hero">
      <view class="pair-title">🤝 城乡银龄搭档 · 一块田 · 两位老人 · 共同的四季</view>
      <view class="sy-muted">固定搭档 / 四季共耕 / 城市同行 / 银龄兴趣社 / 双向时间银行。首轮以 5 组城乡搭档、3 个月最小可行产品验证。</view>
    </view>

    <view v-for="p in pairs" :key="p.id" class="sy-card">
      <view class="sy-row-between">
        <view class="pair-names">
          {{ name(p.ruralElderId) }}（{{ villageShort }}） ⇄ {{ p.urbanElder.name }}（{{ p.urbanElder.city }}）
        </view>
        <text class="sy-tag sy-tag-green">搭档中</text>
      </view>
      <view class="sy-muted">{{ p.urbanElder.background }} · 自 {{ p.startDate }}</view>
      <view class="field">🌱 {{ p.field }}</view>

      <view class="seasons">
        <view v-for="(s, i) in p.seasons" :key="i" class="season">
          <view class="season-head">
            <text class="season-name">{{ s.season }}</text>
            <text class="sy-muted">{{ s.date }}</text>
          </view>
          <view class="season-act">{{ s.activity }}</view>
          <view class="season-note">📝 {{ s.note }}</view>
        </view>
      </view>

      <view class="tb">
        <view class="tb-item">
          <view class="tb-num">{{ p.timeBank.ruralSaved }}</view>
          <view class="tb-name">{{ name(p.ruralElderId) }} 存入（小时）</view>
        </view>
        <view class="tb-item">
          <view class="tb-num">{{ p.timeBank.urbanSaved }}</view>
          <view class="tb-name">{{ p.urbanElder.name }} 存入（小时）</view>
        </view>
      </view>

      <view class="sy-label">＋ 记一笔四季手账</view>
      <view class="sy-row" style="gap: 16rpx;">
        <input class="sy-input sy-flex1" v-model="noteInput[p.id]" placeholder="写下这次一起做了什么…" />
        <button class="sy-btn-plain note-btn" @tap="addRecord(p)">记入</button>
      </view>
    </view>

    <view class="sy-card">
      <view class="sy-card-title">🛂 搭档护照说明</view>
      <view class="sy-muted">城乡银龄搭档护照、田园成长手账与活动照片，把分散活动沉淀为可携带、可展示的共同记忆。双向时间银行：存入=价值被记录，转让=价值被传递，兑换=价值被兑现。时间银行只记录自愿互助服务，不替代工资。</view>
    </view>
  </view>
</template>

<script setup>
import { ref, computed, reactive } from 'vue'
import { useAppStore } from '../../stores/app.js'

const store = useAppStore()
const pairs = computed(() => store.data.pairs)
const villageShort = '桑榆村'
const noteInput = reactive({})

function name(id) { const e = store.elderById(id); return e ? e.name : id }

function addRecord(p) {
  const text = (noteInput[p.id] || '').trim()
  if (!text) return uni.showToast({ title: '请先写一句手账', icon: 'none' })
  p.timeBank.ruralSaved += 2
  p.timeBank.urbanSaved += 2
  store.addSeasonRecord(p.id, {
    season: '冬 · 日常互助', date: new Date().toISOString().slice(0, 10),
    activity: text, note: '双向时间银行各记 2 小时'
  })
  noteInput[p.id] = ''
  uni.showToast({ title: '已记入手账', icon: 'none' })
}
</script>

<style scoped>
.pair-hero { background: linear-gradient(135deg, #fffdf8, #e9edde); }
.pair-title { font-size: 33rpx; font-weight: 800; color: #5d6e42; margin-bottom: 8rpx; }
.pair-names { font-size: 29rpx; font-weight: 800; color: #9a4a22; flex: 1; }
.field {
  margin-top: 14rpx; background: #f0f3e6; border-radius: 12rpx; padding: 14rpx 18rpx;
  font-size: 26rpx; color: #5d6e42;
}
.seasons { margin-top: 18rpx; }
.season { border-left: 6rpx solid #e3a72f; padding: 8rpx 0 8rpx 18rpx; margin-bottom: 16rpx; }
.season-head { display: flex; justify-content: space-between; }
.season-name { font-size: 26rpx; font-weight: 800; color: #a07414; }
.season-act { font-size: 27rpx; color: #4a3728; margin-top: 4rpx; }
.season-note { font-size: 23rpx; color: #8a7563; margin-top: 4rpx; }
.tb { display: flex; margin-top: 10rpx; }
.tb-item { flex: 1; text-align: center; background: #faf4e8; border-radius: 16rpx; padding: 18rpx; margin: 0 8rpx; }
.tb-num { font-size: 44rpx; font-weight: 900; color: #c05f2e; }
.tb-name { font-size: 22rpx; color: #8a7563; }
.note-btn { padding: 12rpx 32rpx; font-size: 26rpx; margin: 0; line-height: 1.5; flex-shrink: 0; }
</style>
