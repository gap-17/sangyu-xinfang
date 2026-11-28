<template>
  <view class="sy-page">
    <view class="sy-card" style="background: linear-gradient(135deg, #fffdf8, #f4ddd8);">
      <view class="sy-card-title" style="color: #b5493a;">📜 知情同意与伦理边界</view>
      <view class="sy-muted">项目坚持真实、稳健与合规：不虚报上线、不夸大成效、不虚构数据。以下条款适用于全部五阶服务。</view>
    </view>

    <view class="sy-card">
      <view class="sy-card-title">✅ 知情同意要点</view>
      <view v-for="(c, i) in texts.consentKeyPoints" :key="i" class="li">· {{ c }}</view>
    </view>

    <view class="sy-card">
      <view class="sy-card-title">🚧 伦理与合规边界</view>
      <view v-for="(c, i) in texts.ethicsBoundaries" :key="i" class="li red">· {{ c }}</view>
    </view>

    <view class="sy-card">
      <view class="sy-card-title">📄 授权同意书模板（纸质签署，平台留存影像）</view>
      <view class="template">{{ texts.consentTemplate }}</view>
      <view class="sy-muted" style="margin-top: 12rpx;">正式运行中，口述记录、影像拍摄、公开展示、产品故事使用、AI陪伴服务分别单独勾选授权；老人可随时撤回并要求删除相关资料。</view>
    </view>

    <view class="sy-card">
      <view class="sy-card-title">🔒 数据保护</view>
      <view class="li">· 核心档案始终本地保存，AI陪伴数据限定最小必要范围</view>
      <view class="li">· 服务终止后按约定删除相关资料</view>
      <view class="li">· 个人隐私与肖像权分类管理，公开传播前取得单独、明确授权</view>
      <view class="li">· 本演示平台所有数据仅存于您本地浏览器，不上传服务器</view>
    </view>
  </view>
</template>

<script setup>
import { mock } from '../../stores/app.js'
const texts = mock.complianceTexts
</script>

<style scoped>
.li { font-size: 26rpx; color: #4a3728; padding: 8rpx 0; }
.li.red { color: #8c3a2e; }
.template {
  font-size: 25rpx; color: #4a3728; line-height: 1.9;
  background: #faf4e8; border: 2rpx dashed #d9c4a8; border-radius: 12rpx; padding: 20rpx;
}
</style>
