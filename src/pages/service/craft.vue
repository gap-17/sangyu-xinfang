<template>
  <view class="sy-page">
    <view class="sy-card" style="border-left: 12rpx solid #7a8b5c;">
      <view class="sy-card-title">🧶 第三阶 · 乡艺相传 · 代际传授 —— 角色认可（被需要）</view>
      <view class="sy-muted">把种菜、做菜、腌制、棋艺、剪纸从"生存技能"重新命名为"可以教给年轻人的特长"。老人从"被照顾者"转为"传授者"——"我的本事有用、我还被需要"。</view>
    </view>

    <view class="sy-card" v-if="mentor" style="background: linear-gradient(135deg, #fffdf8, #e9edde);">
      <view class="sy-card-title">🌟 本周乡艺导师（社区公示栏同步展示）</view>
      <view class="mentor">
        <view class="mentor-avatar">👨‍🌾</view>
        <view>
          <view class="mentor-name">{{ mentor.name }}</view>
          <view class="sy-muted">{{ mentor.identity }} · 擅长：{{ mentor.skills.join('、') }}</view>
        </view>
      </view>
    </view>

    <view class="sy-card">
      <view class="sy-card-title">📇 乡艺能人名录</view>
      <view v-for="g in artisans" :key="g.id" class="art">
        <view class="sy-row-between">
          <view>
            <view class="art-name">{{ name(g.elderId) }} · {{ g.skill }}</view>
            <view class="sy-muted">微型课程：{{ g.course }}（1-2课时）</view>
            <view class="sy-muted">可用时间：{{ g.available }} · 场地：{{ g.place }}</view>
          </view>
          <button class="sy-btn-plain art-btn" @tap="bookClass(g)">约课</button>
        </view>
      </view>
    </view>

    <view class="sy-card">
      <view class="sy-card-title">🎴 课程卡形式</view>
      <view class="way">· "老人示范 — 青年实操 — 成果带回"三段式</view>
      <view class="way">· 组织城市青少年或高校学生到社区学习</view>
      <view class="way">· 形成图文或短视频课程卡，注明传授老人姓名与技能来源</view>
      <view class="way">· 每次传授计入传授积分</view>
      <view class="sy-divider"></view>
      <view class="sy-muted">研究支持：剪纸等本土艺术形式创作中的专注感与成就感，对缓解孤独、抑郁等负面情绪具有显著调节作用（王孜淇，2025）。项目将剪纸艺术疗愈作为工坊活动包的重要内容。</view>
    </view>

    <view class="sy-card">
      <view class="sy-card-title">🎨 示例课程卡</view>
      <view class="demo-card">
        <view class="demo-title">一垄地的种菜法</view>
        <view class="demo-mentor">导师：李守田（74岁 · 退休村干部 · 种菜40年）</view>
        <view class="demo-step">① 翻土：锄头三指深，土要晒七天</view>
        <view class="demo-step">② 起垄：一垄宽两脚，中间高两边低</view>
        <view class="demo-step">③ 点种：一穴两粒，覆土一指厚</view>
        <view class="demo-step">④ 浇定根水：浇透不浇勤</view>
      </view>
    </view>
  </view>
</template>

<script setup>
import { computed } from 'vue'
import { useAppStore } from '../../stores/app.js'

const store = useAppStore()
const artisans = computed(() => store.data.artisans)
const mentor = computed(() => store.weeklyMentor)

function name(id) { const e = store.elderById(id); return e ? e.name : id }
function bookClass(g) {
  uni.showModal({
    title: '约课',
    content: `已向 ${name(g.elderId)} 老师预约「${g.course}」（${g.available}）。将组织青年学员参加，课后计入传授积分。（演示模拟）`,
    showCancel: false
  })
}
</script>

<style scoped>
.mentor { display: flex; gap: 24rpx; align-items: center; }
.mentor-avatar {
  width: 110rpx; height: 110rpx; border-radius: 50%; background: #dfe5d2;
  font-size: 60rpx; display: flex; align-items: center; justify-content: center;
}
.mentor-name { font-size: 34rpx; font-weight: 800; color: #5d6e42; }
.art { padding: 18rpx 0; border-bottom: 1rpx dashed #ede0cc; }
.art-name { font-size: 28rpx; font-weight: 700; }
.art-btn { padding: 10rpx 30rpx; font-size: 24rpx; margin: 0; line-height: 1.5; }
.way { font-size: 26rpx; color: #4a3728; padding: 8rpx 0; }
.demo-card {
  background: #fffdf8; border: 3rpx dashed #c05f2e; border-radius: 20rpx; padding: 28rpx;
}
.demo-title { font-size: 34rpx; font-weight: 900; color: #9a4a22; }
.demo-mentor { font-size: 24rpx; color: #8a7563; margin: 8rpx 0 16rpx; }
.demo-step { font-size: 27rpx; color: #4a3728; padding: 6rpx 0; }
</style>
