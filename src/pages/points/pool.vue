<template>
  <view class="sy-page" :class="{ 'elder-page': big }">
    <view class="sy-card" style="text-align: center;">
      <view :class="big ? 'elder-big-title' : 'sy-card-title'" style="justify-content: center;">🏊 乡邻积分池</view>
      <view :class="big ? 'elder-big-text' : 'sy-muted'">全村积分总量：{{ store.villageTotalPoints }} 分</view>
      <view :class="big ? 'elder-big-text' : 'sy-muted'" style="margin-top: 6rpx;">当前账户：{{ elder ? elder.name + ' · ' + total + ' 分' : '未选择老人' }}</view>
    </view>

    <view v-if="!elder" class="sy-card">
      <view class="sy-card-title">选择老人</view>
      <view v-for="e in elders" :key="e.id" class="pick" @tap="pickElder(e.id)">
        <text>{{ e.name }}（{{ total0(e.id) }}分）</text><text class="sy-primary-text">›</text>
      </view>
    </view>

    <view v-for="cat in categories" :key="cat" class="sy-card">
      <view :class="big ? 'elder-big-title' : 'sy-card-title'" style="font-size: 34rpx;">{{ catIcon(cat) }} {{ cat }}</view>
      <view v-for="item in itemsOf(cat)" :key="item.id" class="item">
        <view class="item-main">
          <view :class="big ? 'elder-big-text sy-bold' : 'item-name'">{{ item.icon }} {{ item.name }}</view>
          <view :class="big ? 'elder-big-text' : 'sy-muted'" style="color: #b5493a;">
            {{ item.cost > 0 ? item.cost + ' 分' : '荣誉激励 · 无需积分' }} · 余 {{ item.stock }}
          </view>
        </view>
        <button :class="big ? 'sy-btn elder-big-btn item-btn-big' : 'sy-btn item-btn'" @tap="doExchange(item)">兑换</button>
      </view>
    </view>

    <view class="sy-card">
      <view :class="big ? 'elder-big-text' : 'sy-muted'" style="text-align: center;">
        积分不设现金价值、不可转让、不设排行榜。兑换每月公示一次，接受老人与社区监督。
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref, computed } from 'vue'
import { onLoad } from '@dcloudio/uni-app'
import { useAppStore } from '../../stores/app.js'

const store = useAppStore()
const elderId = ref('')
const big = ref(false)
const categories = ['生活物资', '健康照护', '荣誉公益']

onLoad((q) => {
  elderId.value = q.elderId || ''
  big.value = q.big === '1'
  if (!elderId.value && store.session && store.session.elderId) elderId.value = store.session.elderId
})

const elder = computed(() => (elderId.value ? store.elderById(elderId.value) : null))
const elders = computed(() => store.data.elders)
const total = computed(() => (elderId.value ? store.totalPoints(elderId.value) : 0))
function total0(id) { return store.totalPoints(id) }
function itemsOf(cat) { return store.data.exchangeItems.filter((i) => i.category === cat) }
function catIcon(cat) { return cat === '生活物资' ? '🍚' : cat === '健康照护' ? '🩺' : '🌟' }

function pickElder(id) { elderId.value = id }

function doExchange(item) {
  if (!elder.value) return uni.showToast({ title: '请先选择老人', icon: 'none' })
  uni.showModal({
    title: '确认兑换',
    content: `${elder.value.name} 兑换「${item.name}」${item.cost ? '，消耗 ' + item.cost + ' 积分' : '（荣誉公益类）'}？兑换将记入台账并在月度公示中体现。`,
    success: (r) => {
      if (r.confirm) {
        const res = store.exchange(elder.value.id, item.id)
        uni.showToast({ title: res.msg, icon: 'none' })
      }
    }
  })
}
</script>

<style scoped>
.item { display: flex; justify-content: space-between; align-items: center; padding: 16rpx 0; border-bottom: 1rpx dashed #ede0cc; gap: 16rpx; }
.item-main { flex: 1; }
.item-name { font-size: 28rpx; font-weight: 700; color: #4a3728; }
.item-btn { padding: 12rpx 32rpx; font-size: 24rpx; margin: 0; line-height: 1.5; flex-shrink: 0; }
.item-btn-big { padding: 20rpx 36rpx !important; font-size: 34rpx !important; flex-shrink: 0; margin: 0; }
.pick { display: flex; justify-content: space-between; padding: 18rpx 8rpx; border-bottom: 1rpx dashed #ede0cc; font-size: 28rpx; }
</style>
