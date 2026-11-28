<template>
  <view class="sy-page">
    <view class="sy-card" style="border-left: 12rpx solid #8a7563;">
      <view class="sy-card-title">💛 第五阶 · AI温情陪伴 —— 情感认可（被惦念）</view>
      <view class="sy-muted">针对子女长期在外、独居或表达能力受限的老人。产品形态：老照片彩色化修复影像 + 有主题、有时长的陪同对话服务。回应"还有人惦念我"。</view>
    </view>

    <view class="sy-notice">
      定位声明：补充性陪伴，置于信任建立之后审慎推进；不替代真实人际关系，不得宣称"亲人真的回来了"，不用于诱导消费；对认知障碍或情绪脆弱老人慎用或不用。
    </view>

    <view class="sy-card">
      <view class="sy-card-title">🛡 服务前置条件</view>
      <view class="cond" v-for="(c, i) in conditions" :key="i">{{ c }}</view>
    </view>

    <view class="sy-card">
      <view class="sy-card-title">💬 陪伴对话演示</view>
      <view class="chat">
        <view v-for="(m, i) in chatLog" :key="i" class="msg" :class="m.from === 'elder' ? 'msg-left' : 'msg-right'">
          <view class="msg-who">{{ m.from === 'elder' ? '👵 老人' : '💛 AI陪伴（志愿者在旁）' }}</view>
          <view class="msg-bubble">{{ m.text }}</view>
        </view>
      </view>
      <view class="sy-row" style="gap: 16rpx; margin-top: 20rpx;">
        <input class="sy-input sy-flex1" v-model="input" placeholder="输入想说的话…（演示）" @confirm="send" />
        <button class="sy-btn chat-btn" @tap="send">发送</button>
      </view>
      <view class="sy-muted" style="margin-top: 12rpx;">演示为脚本化应答；正式版对话形象经本人/监护人知情同意后生成，每次对话有明确主题与时长限制。</view>
    </view>

    <view class="sy-card">
      <view class="sy-card-title">📋 陪伴记录与情绪反馈</view>
      <view v-for="s in sessions" :key="s.id" class="ses">
        <view class="sy-row-between">
          <text class="sy-bold">{{ name(s.elderId) }} · {{ s.date }}</text>
          <text class="sy-tag" :class="s.mood.includes('愉快') ? 'sy-tag-green' : 'sy-tag-gold'">{{ s.mood }}</text>
        </view>
        <view class="sy-muted">{{ s.theme }} · {{ s.duration }} · 志愿者：{{ s.volunteer }}</view>
        <view class="ses-note">{{ s.note }}</view>
      </view>
      <view class="sy-muted" style="margin-top: 8rpx;">发现明显不适、沉迷或现实感混淆 → 立即暂停使用并告知家属；数据仅用于本项服务，服务终止后按约定删除。</view>
    </view>
  </view>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useAppStore } from '../../stores/app.js'

const store = useAppStore()
const sessions = computed(() => store.data.companionSessions)
const input = ref('')
const chatLog = ref([
  { from: 'ai', text: '秀兰姐，今天想聊点什么？上回您说到在村小教书的事，我还想听。' },
  { from: 'elder', text: '好啊，那我说说拴住考师范那年的事……' },
  { from: 'ai', text: '您慢慢说，我记着呢。那年冬天冷不冷？' }
])

const conditions = [
  '☑ 本人或监护人明确知情同意（单独签署）',
  '☑ 收集照片、语音等资料限定最小必要范围',
  '☑ 志愿者全程陪同，有明确主题与时长限制',
  '☑ 对老人情绪反应做记录与反馈',
  '☑ AI生成内容一律人工核实'
]

function name(id) { const e = store.elderById(id); return e ? e.name : id }

function send() {
  if (!input.value.trim()) return
  chatLog.value.push({ from: 'elder', text: input.value })
  const reply = '我听清了。这话让我想起您上回讲的老柳树——您接着说，我陪着您。（脚本化演示应答）'
  setTimeout(() => chatLog.value.push({ from: 'ai', text: reply }), 500)
  input.value = ''
}
</script>

<style scoped>
.cond { font-size: 26rpx; color: #4a3728; padding: 8rpx 0; }
.chat { background: #faf4e8; border-radius: 16rpx; padding: 20rpx; }
.msg { margin-bottom: 20rpx; }
.msg-left { text-align: left; }
.msg-right { text-align: right; }
.msg-who { font-size: 22rpx; color: #8a7563; margin-bottom: 6rpx; }
.msg-bubble {
  display: inline-block; max-width: 80%; text-align: left;
  background: #fffdf8; border: 1rpx solid #ede0cc; border-radius: 16rpx;
  padding: 16rpx 20rpx; font-size: 26rpx; color: #4a3728;
}
.msg-right .msg-bubble { background: #f7e9c8; border-color: #eed9a8; }
.chat-btn { padding: 14rpx 36rpx; font-size: 26rpx; margin: 0; line-height: 1.4; flex-shrink: 0; }
.ses { padding: 16rpx 0; border-bottom: 1rpx dashed #ede0cc; }
.ses-note { margin-top: 8rpx; font-size: 25rpx; color: #4a3728; background: #faf4e8; border-radius: 12rpx; padding: 12rpx; }
</style>
