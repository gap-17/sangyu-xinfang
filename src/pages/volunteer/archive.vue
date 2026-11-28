<template>
  <view class="sy-page">
    <view class="sy-notice">
      建档前请完成入户问卷与访谈。简明评估只用于判断服务方式是否合适，不涉及护理等级与收费；建档后须向老人说明服务内容并签署知情同意书。
    </view>

    <view class="sy-card">
      <view class="sy-card-title">📋 新增老人档案</view>
      <view class="sy-label">姓名</view>
      <input class="sy-input" v-model="form.name" placeholder="老人姓名" />
      <view class="sy-label">年龄</view>
      <input class="sy-input" type="number" v-model="form.age" placeholder="如：72" />
      <view class="sy-label">性别</view>
      <view class="seg">
        <text class="seg-item" :class="{ active: form.gender === '男' }" @tap="form.gender = '男'">男</text>
        <text class="seg-item" :class="{ active: form.gender === '女' }" @tap="form.gender = '女'">女</text>
      </view>
      <view class="sy-label">身份情况</view>
      <input class="sy-input" v-model="form.identity" placeholder="如：空巢 · 乡艺能人" />
      <view class="sy-label">基本情况（居住、子女、身体、意愿）</view>
      <textarea class="sy-input" style="height: 160rpx;" v-model="form.situation" placeholder="入户访谈摘要" />
      <view class="sy-label">技能特长（顿号分隔）</view>
      <input class="sy-input" v-model="form.skillsText" placeholder="如：种菜、象棋" />
      <view class="sy-label">联系电话</view>
      <input class="sy-input" v-model="form.phone" placeholder="选填" />
      <view class="sy-label">住址</view>
      <input class="sy-input" v-model="form.address" placeholder="如：桑榆村东街 12 号" />
      <button class="sy-btn" style="margin-top: 32rpx;" @tap="submit">保存档案</button>
    </view>

    <view class="sy-card">
      <view class="sy-card-title">📚 已建档（{{ elders.length }} 人）</view>
      <view v-for="e in elders" :key="e.id" class="row">
        <view>
          <view class="row-name">{{ e.name }} · {{ e.gender }} · {{ e.age }}岁</view>
          <view class="sy-muted">{{ tierName[e.tier] }} · {{ e.identity }}</view>
        </view>
        <view>
          <text class="sy-tag" :class="e.consentSigned ? 'sy-tag-green' : 'sy-tag-red'">
            {{ e.consentSigned ? '已签同意书' : '待签同意书' }}
          </text>
          <text v-if="!e.consentSigned" class="link" @tap="sign(e)">去签署</text>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup>
import { reactive, computed } from 'vue'
import { useAppStore } from '../../stores/app.js'
import { tierName } from '../../utils/nav.js'

const store = useAppStore()
const elders = computed(() => store.data.elders)
const form = reactive({
  name: '', age: '', gender: '女', identity: '', situation: '',
  skillsText: '', phone: '', address: ''
})

function submit() {
  if (!form.name || !form.age) return uni.showToast({ title: '请填写姓名和年龄', icon: 'none' })
  store.addElder({
    name: form.name,
    age: Number(form.age),
    gender: form.gender,
    identity: form.identity,
    situation: form.situation,
    skills: form.skillsText ? form.skillsText.split(/[、,，]/).filter(Boolean) : [],
    phone: form.phone,
    address: form.address
  })
  uni.showToast({ title: '建档成功', icon: 'none' })
  Object.keys(form).forEach((k) => (form[k] = k === 'gender' ? '女' : ''))
}
function sign(e) {
  uni.showModal({
    title: '知情同意',
    content: `已向 ${e.name} 说明服务内容与自愿原则，老人同意签署？（正式版将展示完整知情同意书并留存签字影像）`,
    success: (r) => {
      if (r.confirm) {
        store.signConsent(e.id)
        uni.showToast({ title: '已签署', icon: 'none' })
      }
    }
  })
}
</script>

<style scoped>
.seg { display: flex; gap: 16rpx; }
.seg-item {
  padding: 12rpx 48rpx; border-radius: 999rpx; font-size: 26rpx;
  background: #fffdf8; border: 2rpx solid #ede0cc; color: #8a7563;
}
.seg-item.active { background: #c05f2e; border-color: #c05f2e; color: #fff8ec; }
.row { display: flex; justify-content: space-between; align-items: center; padding: 16rpx 0; border-bottom: 1rpx dashed #ede0cc; }
.row-name { font-size: 28rpx; font-weight: 700; }
.link { color: #c05f2e; font-size: 24rpx; margin-left: 12rpx; }
</style>
