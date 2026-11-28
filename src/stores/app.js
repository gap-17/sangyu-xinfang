import { defineStore } from 'pinia'
import * as mock from '../data/mock.js'

const STORE_KEY = 'syxf_store_v1'
const SESSION_KEY = 'syxf_session_v1'

function initialState() {
  return {
    elders: JSON.parse(JSON.stringify(mock.elders)),
    pointRecords: [...mock.pointRecords],
    activities: JSON.parse(JSON.stringify(mock.activities)),
    exchangeItems: JSON.parse(JSON.stringify(mock.exchangeItems)),
    exchangeRecords: [...mock.exchangeRecords],
    oralWorks: [...mock.oralWorks],
    artisans: [...mock.artisans],
    products: JSON.parse(JSON.stringify(mock.products)),
    productOrders: [...mock.productOrders],
    companionSessions: [...mock.companionSessions],
    visitRecords: [...mock.visitRecords],
    pairs: JSON.parse(JSON.stringify(mock.pairs)),
    workflowSteps: JSON.parse(JSON.stringify(mock.workflowSteps)),
    enrollments: [],   // 子女代报名记录 {activityId, elderId, byFamily, date}
    transfers: [],     // 时长转让记录 {fromName, toElderId, hours, date, note}
    companionBookings: [] // 陪伴预约 {elderId, date, theme, by, status}
  }
}

export const useAppStore = defineStore('app', {
  state: () => ({
    session: null, // 当前登录演示账号
    data: initialState()
  }),

  getters: {
    isLoggedIn: (s) => !!s.session,
    role: (s) => (s.session ? s.session.role : null),

    elderById: (s) => (id) => s.data.elders.find((e) => e.id === id),

    // 当前登录账号绑定的老人（老人端/子女端）
    currentElder(s) {
      if (!s.session || !s.session.elderId) return null
      return s.data.elders.find((e) => e.id === s.session.elderId) || null
    },

    pointsOf: (s) => (elderId) => {
      const e = s.data.elders.find((x) => x.id === elderId)
      return e ? e.points : null
    },

    totalPoints: (s) => (elderId) => {
      const e = s.data.elders.find((x) => x.id === elderId)
      if (!e) return 0
      return Object.values(e.points).reduce((a, b) => a + b, 0)
    },

    recordsOf: (s) => (elderId) =>
      s.data.pointRecords
        .filter((r) => r.elderId === elderId)
        .sort((a, b) => (a.date < b.date ? 1 : -1)),

    upcomingActivities: (s) =>
      s.data.activities.filter((a) => a.status === 'upcoming').sort((a, b) => (a.date > b.date ? 1 : -1)),

    doneActivities: (s) => s.data.activities.filter((a) => a.status === 'done'),

    villageTotalPoints: (s) =>
      s.data.elders.reduce((sum, e) => sum + Object.values(e.points).reduce((a, b) => a + b, 0), 0),

    pointTypeTotals: (s) => {
      const t = { study: 0, oral: 0, teach: 0, convert: 0, companion: 0 }
      s.data.elders.forEach((e) => Object.keys(t).forEach((k) => (t[k] += e.points[k] || 0)))
      return t
    },

    weeklyMentor: (s) => {
      const g = s.data.artisans.find((a) => a.weeklyMentor)
      return g ? s.data.elders.find((e) => e.id === g.elderId) : null
    },

    watchList: (s) => s.data.elders.filter((e) => e.watchLevel === 'attention')
  },

  actions: {
    /* ---- 会话 ---- */
    login(user) {
      this.session = { ...user, loginAt: new Date().toISOString() }
      uni.setStorageSync(SESSION_KEY, this.session)
    },
    logout() {
      this.session = null
      uni.removeStorageSync(SESSION_KEY)
    },
    restoreSession() {
      const s = uni.getStorageSync(SESSION_KEY)
      if (s && s.id) this.session = s
    },
    hydrate() {
      const raw = uni.getStorageSync(STORE_KEY)
      if (raw && raw.elders) this.data = raw
    },
    persist() {
      uni.setStorageSync(STORE_KEY, this.data)
    },
    resetDemo() {
      this.data = initialState()
      this.persist()
    },

    /* ---- 老人建档（志愿者） ---- */
    addElder(form) {
      const id = 'e' + (this.data.elders.length + 1) + '-' + Date.now()
      const tier = form.age >= 80 ? 'old' : form.age >= 70 ? 'mid' : 'young'
      this.data.elders.push({
        id, tier, village: '桑榆村',
        points: { study: 0, oral: 0, teach: 0, convert: 0, companion: 0 },
        watchLevel: 'none', color: '#C05F2E', consentSigned: false,
        children: [], skills: [], needs: [], matchedServices: [],
        situation: form.situation || '', identity: form.identity || '',
        ...form
      })
      this.persist()
      return id
    },

    /* ---- 积分录入 ---- */
    addPointRecord({ elderId, type, amount, title, recorder }) {
      const e = this.data.elders.find((x) => x.id === elderId)
      if (!e) return false
      e.points[type] = (e.points[type] || 0) + amount
      this.data.pointRecords.unshift({
        id: 'p' + Date.now(), elderId, type, amount, title,
        date: new Date().toISOString().slice(0, 10),
        recorder: recorder || (this.session ? this.session.name : '系统')
      })
      this.persist()
      return true
    },

    /* ---- 活动报名（子女代操作 / 志愿者） ---- */
    enrollActivity(activityId, elderId, byFamily = false) {
      const a = this.data.activities.find((x) => x.id === activityId)
      if (!a || a.enrolled.includes(elderId)) return false
      a.enrolled.push(elderId)
      this.data.enrollments.unshift({
        activityId, elderId, byFamily,
        date: new Date().toISOString().slice(0, 10)
      })
      this.persist()
      return true
    },

    /* ---- 积分兑换 ---- */
    exchange(elderId, itemId) {
      const item = this.data.exchangeItems.find((x) => x.id === itemId)
      const e = this.data.elders.find((x) => x.id === elderId)
      if (!item || !e) return { ok: false, msg: '项目不存在' }
      const total = Object.values(e.points).reduce((a, b) => a + b, 0)
      if (item.category !== '荣誉公益' && total < item.cost) return { ok: false, msg: '积分不足' }
      if (item.stock <= 0) return { ok: false, msg: '本月该回馈已兑完' }
      if (item.cost > 0) {
        // 从余额最高的积分类型中扣减（演示规则：荣誉公益类免费）
        let remain = item.cost
        const types = Object.keys(e.points).sort((a, b) => e.points[b] - e.points[a])
        for (const t of types) {
          const take = Math.min(e.points[t], remain)
          e.points[t] -= take
          remain -= take
          if (remain <= 0) break
        }
      }
      item.stock -= 1
      this.data.exchangeRecords.unshift({
        id: 'r' + Date.now(), elderId, itemId,
        date: new Date().toISOString().slice(0, 10), cost: item.cost
      })
      this.persist()
      return { ok: true, msg: `兑换成功：${item.name}` }
    },

    /* ---- 探访记录（志愿者） ---- */
    addVisit({ elderId, summary, mood, followUp }) {
      this.data.visitRecords.unshift({
        id: 'v' + Date.now(), elderId, summary, mood, followUp: followUp || '',
        date: new Date().toISOString().slice(0, 10),
        volunteer: this.session ? this.session.name.replace(/（.*/, '') : '志愿者'
      })
      this.persist()
    },

    /* ---- 活动签到 → 自动积分 ---- */
    checkinActivity(activityId) {
      const a = this.data.activities.find((x) => x.id === activityId)
      if (!a) return 0
      const stage = mock.fiveStages.find((s) => s.key === a.stage)
      let n = 0
      a.enrolled.forEach((eid) => {
        this.addPointRecord({
          elderId: eid, type: stage.pointType, amount: 20,
          title: `参与活动：${a.title}`
        })
        n++
      })
      a.status = 'done'
      this.persist()
      return n
    },

    /* ---- 子女：时长转让（时间银行） ---- */
    transferTime({ hours, note }) {
      if (!this.session || !this.session.elderId) return
      this.data.transfers.unshift({
        fromName: this.session.name, toElderId: this.session.elderId, hours,
        note: note || '', date: new Date().toISOString().slice(0, 10)
      })
      this.persist()
    },

    /* ---- 子女：陪伴预约 ---- */
    bookCompanion({ date, theme }) {
      if (!this.session || !this.session.elderId) return
      this.data.companionBookings.unshift({
        elderId: this.session.elderId, date, theme,
        by: this.session.name, status: '待志愿者确认'
      })
      this.persist()
    },

    /* ---- 知情同意标记 ---- */
    signConsent(elderId) {
      const e = this.data.elders.find((x) => x.id === elderId)
      if (e) { e.consentSigned = true; this.persist() }
    },

    /* ---- 乡味电商：模拟下单 ---- */
    placeOrder(productId, qty) {
      const p = this.data.products.find((x) => x.id === productId)
      if (!p) return false
      p.sales += qty
      this.data.productOrders.unshift({
        id: 'o' + Date.now(), productId, buyer: '线上顾客（演示）', qty,
        date: new Date().toISOString().slice(0, 10), amount: p.price * qty, status: '备货中'
      })
      // 转化积分回馈老人
      this.addPointRecord({
        elderId: p.elderId, type: 'convert', amount: qty * 2,
        title: `乡味试销：${p.title} ×${qty} 收益回馈`, recorder: '乡味电商台账'
      })
      return true
    },

    /* ---- 城乡搭档：新增四季记录 ---- */
    addSeasonRecord(pairId, record) {
      const p = this.data.pairs.find((x) => x.id === pairId)
      if (p) { p.seasons.push(record); this.persist() }
    }
  }
})

export { mock }
