<template>
  <view class="sy-page">
    <view class="sy-card mine-hero" v-if="store.session">
      <view class="mine-avatar">{{ store.session.avatar }}</view>
      <view>
        <view class="mine-name">{{ store.session.name }}</view>
        <view class="sy-muted">{{ store.session.roleName }} · {{ store.session.desc }}</view>
      </view>
    </view>

    <view class="sy-card">
      <view class="sy-card-title">🌾 关于桑榆心坊</view>
      <view class="about">桑榆心坊 · 农村老人精神关爱赋能服务模型：以"五阶认可"为骨架、以精神贡献积分为闭环机制、以时间银行为运营引擎、以本土工坊与数字工具为抓手，回应农村老人"能参与、被看见、被需要、有价值、被惦念"五种认可体验。</view>
      <view class="sy-muted" style="margin-top: 10rpx;">中国国际大学生创新大赛 · 山东农业工程学院人文学院「邻距离队」· 新文科赛道</view>
    </view>

    <view class="sy-card">
      <view class="sy-card-title">🔗 常用入口</view>
      <view class="menu" @tap="go('/pages/service/hub')">五阶认可服务中心 ›</view>
      <view class="menu" @tap="go('/pages/points/pool')">乡邻积分池与兑换 ›</view>
      <view class="menu" @tap="go('/pages/pair/passport')">城乡银龄搭档护照 ›</view>
      <view class="menu" @tap="go('/pages/volunteer/workflow')">六步运行流程 ›</view>
      <view class="menu" @tap="go('/pages/compliance/index')">知情同意与伦理边界 ›</view>
    </view>

    <view class="sy-card">
      <view class="sy-card-title">⚙️ 演示数据</view>
      <view class="sy-muted">当前数据保存在本浏览器（localStorage）。重置后将恢复初始演示数据。</view>
      <button class="sy-btn-plain" style="margin-top: 16rpx;" @tap="reset">重置演示数据</button>
    </view>

    <button class="sy-btn" @tap="switchRole">切换身份 / 退出登录</button>

    <view class="version">v1.0.0 · 大赛演示原型 · 数据均为虚构化名</view>
  </view>
</template>

<script setup>
import { useAppStore } from '../../stores/app.js'
import { backToLogin } from '../../utils/nav.js'

const store = useAppStore()

function go(url) { uni.navigateTo({ url }) }
function switchRole() { backToLogin() }
function reset() {
  uni.showModal({
    title: '重置演示数据',
    content: '将清空本地修改并恢复初始演示数据，确定？',
    success: (r) => {
      if (r.confirm) {
        store.resetDemo()
        uni.showToast({ title: '已重置', icon: 'none' })
      }
    }
  })
}
</script>

<style scoped>
.mine-hero { display: flex; gap: 24rpx; align-items: center; }
.mine-avatar {
  width: 110rpx; height: 110rpx; border-radius: 50%; background: #f6e8d2;
  font-size: 60rpx; display: flex; align-items: center; justify-content: center;
}
.mine-name { font-size: 34rpx; font-weight: 800; color: #9a4a22; }
.about { font-size: 26rpx; color: #4a3728; line-height: 1.8; }
.menu { padding: 20rpx 8rpx; font-size: 28rpx; color: #c05f2e; border-bottom: 1rpx dashed #ede0cc; }
.version { text-align: center; font-size: 22rpx; color: #bfae99; margin-top: 40rpx; }
</style>
