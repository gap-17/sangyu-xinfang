<template>
  <view class="sy-page">
    <view class="sy-card" style="border-left: 12rpx solid #b5493a;">
      <view class="sy-card-title">🧺 第四阶 · 乡味电商 · 价值转化 —— 价值认可（有价值）</view>
      <view class="sy-muted">在技艺传授基础上，从乡艺能人中筛选可产品化的手工制品、特色农产品，进行规格化与故事化包装。故事来自口述环节记录的真实经历，不作虚构。销售收入按约定规则回馈老人。</view>
    </view>

    <view class="sy-card" v-for="p in products" :key="p.id">
      <view class="prod-head">
        <view class="prod-icon">{{ p.icon }}</view>
        <view class="prod-head-main">
          <view class="prod-title">{{ p.title }}</view>
          <view class="sy-muted">手艺人：{{ name(p.elderId) }} · 已售 {{ p.sales }}{{ p.unit }}</view>
        </view>
        <view class="prod-price">¥{{ p.price }}<text class="prod-unit">/{{ p.unit }}</text></view>
      </view>
      <view class="prod-story">{{ p.story }}</view>
      <view class="sy-row-between" style="margin-top: 16rpx;">
        <text class="sy-tag sy-tag-green">经本人确认授权</text>
        <button class="sy-btn prod-btn" @tap="buy(p)">支持一下</button>
      </view>
    </view>

    <view class="sy-card">
      <view class="sy-card-title">📦 试销订单（小规模试点）</view>
      <view v-for="o in orders" :key="o.id" class="order">
        <view class="sy-row-between">
          <text>{{ prodTitle(o.productId) }} × {{ o.qty }}</text>
          <text class="sy-persimmon-text sy-bold">¥{{ o.amount }}</text>
        </view>
        <view class="sy-muted">{{ o.date }} · {{ o.buyer }} · {{ o.status }}</view>
      </view>
    </view>

    <view class="sy-notice">
      合规底线：坚持小规模试点，注重食品与产品质量安全，不碰需要复杂资质的品类；明确收入分成与知识产权归属；所有对外文案须经老人本人确认；不以积分替代劳动报酬，不以消费老人苦难形象博取同情。渠道：高校社群、社区团购、助农平台、文化馆文创合作。
    </view>
  </view>
</template>

<script setup>
import { computed } from 'vue'
import { useAppStore } from '../../stores/app.js'

const store = useAppStore()
const products = computed(() => store.data.products)
const orders = computed(() => store.data.productOrders)

function name(id) { const e = store.elderById(id); return e ? e.name : id }
function prodTitle(id) { const p = store.data.products.find((x) => x.id === id); return p ? p.title : id }

function buy(p) {
  uni.showModal({
    title: '支持一下',
    content: `确认下单「${p.title}」×1（¥${p.price}）？收益将按约定规则回馈 ${name(p.elderId)}，并记入转化积分。`,
    success: (r) => {
      if (r.confirm) {
        store.placeOrder(p.id, 1)
        uni.showToast({ title: '下单成功，感谢支持！（演示）', icon: 'none' })
      }
    }
  })
}
</script>

<style scoped>
.prod-head { display: flex; gap: 20rpx; align-items: center; }
.prod-icon {
  width: 110rpx; height: 110rpx; border-radius: 24rpx; background: #f6e8d2;
  font-size: 60rpx; display: flex; align-items: center; justify-content: center; flex-shrink: 0;
}
.prod-head-main { flex: 1; }
.prod-title { font-size: 30rpx; font-weight: 800; color: #4a3728; }
.prod-price { font-size: 36rpx; font-weight: 900; color: #b5493a; }
.prod-unit { font-size: 22rpx; color: #8a7563; font-weight: 400; }
.prod-story {
  margin-top: 16rpx; font-size: 25rpx; color: #8a7563; line-height: 1.8;
  background: #faf4e8; border-radius: 12rpx; padding: 16rpx;
}
.prod-btn { padding: 12rpx 40rpx; font-size: 26rpx; margin: 0; line-height: 1.5; }
.order { padding: 14rpx 0; border-bottom: 1rpx dashed #ede0cc; }
</style>
