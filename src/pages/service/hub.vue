<template>
  <view class="sy-page">
    <view class="sy-card hub-hero">
      <view class="hub-title">五阶认可服务模型</view>
      <view class="sy-muted">以"认可"为组织原则：给予解决缺口，认可回应价值。五项举措的排列不是心理层次的高低，而是参与条件的先后依赖——前一项的产出，恰好是后一项得以启动的前提。</view>
    </view>

    <view v-for="s in stages" :key="s.key" class="sy-card stage-card" :style="{ borderLeftColor: s.color }" @tap="open(s.key)">
      <view class="stage-head">
        <view class="stage-icon">{{ s.icon }}</view>
        <view class="stage-head-main">
          <view class="stage-name" :style="{ color: s.color }">{{ s.stage }} · {{ s.name }}</view>
          <view class="stage-tags">
            <text class="sy-tag" :style="{ background: s.color + '1a', color: s.color }">{{ s.approval }}（{{ s.experience }}）</text>
            <text class="sy-tag sy-tag-gold">{{ s.pointName }}</text>
          </view>
        </view>
      </view>
      <view class="stage-question">“{{ s.question }}”</view>
      <view class="stage-desc">{{ s.desc }}</view>
      <view class="stage-link" :style="{ color: s.color }">进入本阶服务 ›</view>
    </view>

    <view class="sy-card">
      <view class="sy-card-title">🔁 积分闭环（串联五阶的动力装置）</view>
      <view class="loop">参与 → 认可（记入积分）→ 兑换与社区肯定 → 再参与</view>
      <view class="sy-muted">精神贡献无形、不可储存、难以比较；积分机制把一次讲述、一次传授转化为可记录、可累积、可回馈的凭证。</view>
      <button class="sy-btn" style="margin-top: 20rpx;" @tap="go('/pages/points/pool')">查看乡邻积分池与兑换</button>
      <button class="sy-btn-plain" style="margin-top: 20rpx;" @tap="go('/pages/pair/passport')">城乡银龄搭档 · 一块田</button>
    </view>
  </view>
</template>

<script setup>
import { mock } from '../../stores/app.js'

const stages = mock.fiveStages

function open(key) {
  uni.navigateTo({ url: '/pages/service/' + key })
}
function go(url) {
  uni.navigateTo({ url })
}
</script>

<style scoped>
.hub-hero { background: linear-gradient(135deg, #fffdf8, #f7e9c8); }
.hub-title { font-size: 40rpx; font-weight: 900; color: #9a4a22; margin-bottom: 10rpx; }
.stage-card { border-left: 12rpx solid #c05f2e; }
.stage-card:active { transform: scale(0.99); }
.stage-head { display: flex; gap: 20rpx; align-items: center; }
.stage-icon { font-size: 64rpx; }
.stage-head-main { flex: 1; }
.stage-name { font-size: 32rpx; font-weight: 800; }
.stage-tags { margin-top: 8rpx; }
.stage-question { margin-top: 16rpx; font-size: 28rpx; color: #8a7563; font-style: italic; }
.stage-desc { margin-top: 10rpx; font-size: 26rpx; color: #4a3728; }
.stage-link { margin-top: 14rpx; font-size: 26rpx; font-weight: 700; text-align: right; }
.loop {
  text-align: center; font-size: 30rpx; font-weight: 800; color: #c05f2e;
  background: #faf4e8; border-radius: 16rpx; padding: 20rpx; margin: 12rpx 0;
}
</style>
