<script>
import { useAppStore } from './stores/app.js'

export default {
  onLaunch: function () {
    const store = useAppStore()
    store.hydrate()
    store.restoreSession()
  }
}
</script>

<style>
/* 全局基础样式 · 暖色调乡土风 */
page {
  background-color: #faf4e8;
  color: #4a3728;
  font-family: 'PingFang SC', 'Microsoft YaHei', sans-serif;
  font-size: 28rpx;
  line-height: 1.6;
}

.sy-page {
  min-height: 100vh;
  background: #faf4e8;
  padding: 24rpx 24rpx 60rpx;
  box-sizing: border-box;
}

.sy-card {
  background: #fffdf8;
  border: 1rpx solid #ede0cc;
  border-radius: 24rpx;
  padding: 28rpx;
  margin-bottom: 24rpx;
  box-shadow: 0 4rpx 16rpx rgba(154, 74, 34, 0.06);
}

.sy-card-title {
  font-size: 32rpx;
  font-weight: 700;
  color: #9a4a22;
  margin-bottom: 16rpx;
  display: flex;
  align-items: center;
  gap: 12rpx;
}

.sy-btn {
  background: linear-gradient(135deg, #c05f2e, #9a4a22);
  color: #fff8ec;
  border-radius: 999rpx;
  text-align: center;
  padding: 22rpx 0;
  font-size: 30rpx;
  font-weight: 600;
  border: none;
  line-height: 1.4;
}
.sy-btn::after { border: none; }

.sy-btn-plain {
  background: #fffdf8;
  color: #c05f2e;
  border: 2rpx solid #c05f2e;
  border-radius: 999rpx;
  text-align: center;
  padding: 20rpx 0;
  font-size: 30rpx;
  font-weight: 600;
  line-height: 1.4;
}
.sy-btn-plain::after { border: none; }

.sy-tag {
  display: inline-block;
  font-size: 22rpx;
  padding: 4rpx 18rpx;
  border-radius: 999rpx;
  background: #f6e8d2;
  color: #9a4a22;
  margin-right: 12rpx;
}
.sy-tag-green { background: #e9edde; color: #5d6e42; }
.sy-tag-red { background: #f4ddd8; color: #b5493a; }
.sy-tag-gold { background: #f7e9c8; color: #a07414; }

.sy-muted { color: #8a7563; font-size: 24rpx; }
.sy-gold { color: #e3a72f; }
.sy-primary-text { color: #c05f2e; }
.sy-leaf-text { color: #7a8b5c; }
.sy-persimmon-text { color: #b5493a; }
.sy-bold { font-weight: 700; }

.sy-divider {
  height: 1rpx;
  background: #ede0cc;
  margin: 20rpx 0;
}

.sy-row { display: flex; align-items: center; }
.sy-row-between { display: flex; align-items: center; justify-content: space-between; }
.sy-flex1 { flex: 1; }

/* 老人端大字模式 */
.elder-page { padding: 32rpx 28rpx 80rpx; }
.elder-page .sy-card { border-radius: 32rpx; padding: 40rpx 32rpx; }
.elder-big-title {
  font-size: 52rpx;
  font-weight: 800;
  color: #9a4a22;
  line-height: 1.4;
}
.elder-big-text {
  font-size: 40rpx;
  line-height: 1.8;
  color: #4a3728;
}
.elder-big-btn {
  font-size: 44rpx !important;
  font-weight: 700;
  padding: 36rpx 0 !important;
  border-radius: 36rpx !important;
}
.elder-huge-btn {
  font-size: 52rpx !important;
  padding: 48rpx 0 !important;
}

/* 简易条形图 */
.sy-bar-track {
  background: #f3e9d6;
  border-radius: 999rpx;
  height: 24rpx;
  overflow: hidden;
  flex: 1;
}
.sy-bar-fill {
  height: 100%;
  border-radius: 999rpx;
  background: linear-gradient(90deg, #e3a72f, #c05f2e);
}

/* 表单 */
.sy-input {
  background: #fffdf8;
  border: 2rpx solid #ede0cc;
  border-radius: 16rpx;
  padding: 18rpx 24rpx;
  font-size: 28rpx;
  color: #4a3728;
  width: 100%;
  box-sizing: border-box;
}
.sy-label {
  font-size: 26rpx;
  color: #8a7563;
  margin: 20rpx 0 8rpx;
}

.sy-notice {
  background: #f7e9c8;
  border-left: 8rpx solid #e3a72f;
  border-radius: 12rpx;
  padding: 20rpx 24rpx;
  font-size: 24rpx;
  color: #6d5416;
  margin-bottom: 24rpx;
}
</style>
