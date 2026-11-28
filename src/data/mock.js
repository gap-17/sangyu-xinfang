/**
 * 桑榆心坊 · 演示数据层
 * 数据为示范村虚构演示数据，人物均为化名。
 * 未来接入真实后端时，仅需替换本文件与 stores/app.js 中的数据源。
 */

export const village = {
  name: '鲁西南 · 桑榆村（示范村）',
  township: '示例镇',
  county: '示例县',
  partner: '村两委 + 乡镇社工站 + 山东农业工程学院人文学院',
  phase: '第一阶段 · 最小可行产品验证期（5组城乡搭档 / 3个月）'
}

/* ---------- 老人档案（分层建档） ---------- */
export const elders = [
  {
    id: 'e1', name: '王秀兰', gender: '女', age: 82, tier: 'old',
    identity: '独居 · 退休小学教师', village: '桑榆村',
    situation: '丧偶独居，子女在济南务工，表达能力好，记忆丰富',
    needs: ['生命回顾与自我认同', '亲情联结与情感归属'],
    skills: ['剪纸', '讲故事', '识字念报'],
    matchedServices: ['oral', 'companion'],
    points: { study: 10, oral: 120, teach: 60, convert: 20, companion: 30 },
    phone: '138****2201', address: '桑榆村东街 12 号',
    children: [{ name: '王建军', relation: '儿子', city: '济南', phone: '155****8801', lastCall: '12天前' }],
    watchLevel: 'attention', color: '#C05F2E', consentSigned: true
  },
  {
    id: 'e2', name: '李守田', gender: '男', age: 74, tier: 'mid',
    identity: '空巢 · 退休村干部', village: '桑榆村',
    situation: '老伴健在，子女在青岛务工，曾任村支书 15 年，组织能力强',
    needs: ['社会价值认可', '劳动价值实现'],
    skills: ['种菜', '象棋', '调解纠纷'],
    matchedServices: ['craft', 'digital'],
    points: { study: 40, oral: 30, teach: 150, convert: 30, companion: 10 },
    phone: '139****2202', address: '桑榆村南街 5 号',
    children: [{ name: '李红', relation: '女儿', city: '青岛', phone: '156****8802', lastCall: '5天前' }],
    watchLevel: 'none', color: '#7A8B5C', consentSigned: true
  },
  {
    id: 'e3', name: '张桂芳', gender: '女', age: 68, tier: 'young',
    identity: '空巢 · 乡艺能人', village: '桑榆村',
    situation: '身体硬朗，活动半径大，腌菜手艺远近闻名，愿意学智能手机',
    needs: ['数字社会参与', '劳动价值实现'],
    skills: ['腌制咸菜', '做家常菜', '蒸花馍'],
    matchedServices: ['digital', 'market'],
    points: { study: 90, oral: 20, teach: 80, convert: 110, companion: 10 },
    phone: '137****2203', address: '桑榆村西街 8 号',
    children: [{ name: '张伟', relation: '儿子', city: '北京', phone: '157****8803', lastCall: '3天前' }],
    watchLevel: 'none', color: '#E3A72F', consentSigned: true
  },
  {
    id: 'e4', name: '赵长福', gender: '男', age: 85, tier: 'old',
    identity: '独居 · 高龄', village: '桑榆村',
    situation: '腿脚不便，听力下降，子女在烟台务工，以入户倾听陪伴为主',
    needs: ['亲情联结与情感归属', '生命回顾与自我认同'],
    skills: ['编柳筐', '讲村庄历史'],
    matchedServices: ['oral', 'companion'],
    points: { study: 0, oral: 60, teach: 10, convert: 0, companion: 80 },
    phone: '136****2204', address: '桑榆村北街 3 号',
    children: [{ name: '赵丽', relation: '女儿', city: '烟台', phone: '158****8804', lastCall: '20天前' }],
    watchLevel: 'attention', color: '#B5493A', consentSigned: true
  },
  {
    id: 'e5', name: '陈玉珍', gender: '女', age: 70, tier: 'mid',
    identity: '空巢 · 巧手能人', village: '桑榆村',
    situation: '擅长缝纫刺绣，社交意愿强，是银龄兴趣社骨干',
    needs: ['社会价值认可', '数字社会参与'],
    skills: ['缝纫', '刺绣', '编中国结'],
    matchedServices: ['craft', 'digital'],
    points: { study: 55, oral: 25, teach: 95, convert: 45, companion: 15 },
    phone: '135****2205', address: '桑榆村东街 21 号',
    children: [{ name: '陈强', relation: '儿子', city: '上海', phone: '159****8805', lastCall: '8天前' }],
    watchLevel: 'none', color: '#8A7563', consentSigned: true
  }
]

/* ---------- 演示账号 ---------- */
export const demoUsers = [
  {
    id: 'u-elder', role: 'elder', roleName: '老人端（大字版）', name: '王秀兰',
    desc: '82岁 · 独居 · 退休小学教师', elderId: 'e1', avatar: '👵', color: '#C05F2E'
  },
  {
    id: 'u-family', role: 'family', roleName: '子女端', name: '王建军',
    desc: '王秀兰之子 · 在济南务工', elderId: 'e1', avatar: '🧑', color: '#E3A72F'
  },
  {
    id: 'u-gov', role: 'gov', roleName: '政府 / 村委端', name: '张主任',
    desc: '示例镇民政办 · 基层治理视角', elderId: null, avatar: '🏛️', color: '#7A8B5C'
  },
  {
    id: 'u-vol', role: 'volunteer', roleName: '志愿者端', name: '小徐（大学生志愿者）',
    desc: '需求摸排员 / 数字教练 / 叙事采集者', elderId: null, avatar: '🎓', color: '#B5493A'
  }
]

/* ---------- 五阶举措定义 ---------- */
export const fiveStages = [
  {
    key: 'digital', stage: '第一阶', name: '银龄数字工坊', icon: '📱',
    approval: '社会认可', experience: '能参与', pointType: 'study', pointName: '学习积分',
    question: '我跟得上这个时代吗？',
    desc: '大字课程卡 + 志愿者上门教学，涵盖基础操作、老人模式、医院挂号、移动支付、视频通话、防诈骗六个模块，每班不超过8人。',
    color: '#C05F2E'
  },
  {
    key: 'oral', stage: '第二阶', name: '口述人生 · 生命叙事', icon: '📖',
    approval: '自我认可', experience: '被看见', pointType: 'oral', pointName: '口述积分',
    question: '我是谁？',
    desc: '大学生访谈者半结构化访谈，语音转写整理为"口述成书三件套"（回忆录、影像册、老物件相册），授予"乡忆讲述人"标识。',
    color: '#E3A72F'
  },
  {
    key: 'craft', stage: '第三阶', name: '乡艺相传 · 代际传授', icon: '🧶',
    approval: '角色认可', experience: '被需要', pointType: 'teach', pointName: '传授积分',
    question: '我还能教什么？',
    desc: '建立"乡艺能人"名录，把种菜、腌制、棋艺、剪纸重新命名为"可以教给年轻人的特长"，老人示范—青年实操—成果带回。',
    color: '#7A8B5C'
  },
  {
    key: 'market', stage: '第四阶', name: '乡味电商 · 价值转化', icon: '🧺',
    approval: '价值认可', experience: '有价值', pointType: 'convert', pointName: '转化积分',
    question: '我的劳动还值钱吗？',
    desc: '经授权、经本人确认的故事化农产品与手工作品小规模试销，收入按约定规则回馈老人，不以消费苦难博取同情。',
    color: '#B5493A'
  },
  {
    key: 'companion', stage: '第五阶', name: 'AI温情陪伴', icon: '💛',
    approval: '情感认可', experience: '被惦念', pointType: 'companion', pointName: '陪伴积分',
    question: '还有人惦念我吗？',
    desc: '老照片彩色化修复 + 有主题、有时长限制的陪同对话，知情同意前置，志愿者陪同，情绪不适即暂停并告知家属。',
    color: '#8A7563'
  }
]

/* ---------- 数字工坊课程（六模块） ---------- */
export const courses = [
  {
    id: 'c1', module: '基础操作', title: '手机基础：开机、音量、接电话', level: '入门', lessonCount: 2,
    steps: [
      { action: '长按右边这个键', screen: '屏幕亮起来，出现画面' },
      { action: '有电话来时，按住绿色的圆钮往右边拖', screen: '就能听到对方说话了' },
      { action: '想挂电话，点一下红色的圆钮', screen: '电话就挂断了' },
      { action: '声音太小，按手机左边的上键', screen: '声音会变大' }
    ]
  },
  {
    id: 'c2', module: '老人模式设置', title: '把字变大：开启老人模式', level: '入门', lessonCount: 1,
    steps: [
      { action: '找到"设置"，就是一个齿轮样的图标，点它', screen: '出现很多选项' },
      { action: '往下翻，找到"显示"，点一下', screen: '出现字体大小' },
      { action: '点"字体大小"，把圆点往右边拖到头', screen: '字变得很大很大' },
      { action: '点右上角"完成"', screen: '整个手机的字都变大了' }
    ]
  },
  {
    id: 'c3', module: '医院挂号', title: '不用排队：手机上挂号', level: '进阶', lessonCount: 2,
    steps: [
      { action: '打开微信，点下面的"发现"，再点"小程序"', screen: '出现搜索框' },
      { action: '在搜索框里输入"示例县医院"，点它', screen: '出现医院的页面' },
      { action: '点绿色的"预约挂号"按钮', screen: '出现科室列表' },
      { action: '选好看病的日子和时间，点"确认"', screen: '挂号成功，会收到一条消息' }
    ]
  },
  {
    id: 'c4', module: '移动支付', title: '赶集买菜：扫码付钱', level: '进阶', lessonCount: 2,
    steps: [
      { action: '打开微信，点右上角的加号', screen: '出现一个菜单' },
      { action: '点"收付款"', screen: '出现一个方格子（二维码）' },
      { action: '把方格子对准卖菜人的扫码机器', screen: '机器"嘀"一声' },
      { action: '输入要付的钱数，点"确定"', screen: '付好了，对方能收到钱' }
    ]
  },
  {
    id: 'c5', module: '视频通话', title: '看见孙子：视频通话', level: '入门', lessonCount: 1,
    steps: [
      { action: '打开微信，找到儿子的名字，点一下', screen: '出现聊天的窗口' },
      { action: '点右下角的加号', screen: '出现几个选项' },
      { action: '点"视频通话"', screen: '手机开始响铃' },
      { action: '等儿子接了，就能互相看见了', screen: '对着手机说话就行' }
    ]
  },
  {
    id: 'c6', module: '防诈骗常识', title: '守住养老钱：防诈骗六不', level: '必修', lessonCount: 1,
    steps: [
      { action: '不轻信：陌生人说"中奖了"，都是骗人的', screen: '记住：天上不会掉馅饼' },
      { action: '不转账：任何人要你把钱转到"安全账户"，都是骗子', screen: '先给子女或村干部打电话问问' },
      { action: '不点链接：短信里的陌生链接不要点', screen: '点了可能钱就被转走了' },
      { action: '不给验证码：手机收到的验证码，谁要都不给', screen: '验证码就是你的钥匙' }
    ]
  }
]

/* ---------- 活动 ---------- */
export const activities = [
  { id: 'a1', title: '数字工坊小班课：视频通话', stage: 'digital', date: '2026-12-02', time: '上午 9:30', place: '村委活动室', capacity: 8, enrolled: ['e1', 'e3', 'e5'], status: 'upcoming' },
  { id: 'a2', title: '口述访谈：王秀兰的教书岁月', stage: 'oral', date: '2026-12-03', time: '下午 2:30', place: '王秀兰家中', capacity: 3, enrolled: ['e1'], status: 'upcoming' },
  { id: 'a3', title: '乡艺课堂：一垄地的种菜法', stage: 'craft', date: '2026-12-05', time: '上午 10:00', place: '村东菜园', capacity: 10, enrolled: ['e2'], status: 'upcoming' },
  { id: 'a4', title: '银龄兴趣社：剪纸与聊天会', stage: 'craft', date: '2026-12-06', time: '下午 3:00', place: '幸福院', capacity: 15, enrolled: ['e1', 'e5'], status: 'upcoming' },
  { id: 'a5', title: '乡味试销直播：桂芳腌菜', stage: 'market', date: '2026-12-08', time: '晚上 7:30', place: '村委直播间', capacity: 5, enrolled: ['e3'], status: 'upcoming' },
  { id: 'a6', title: 'AI陪伴：老照片里的故事', stage: 'companion', date: '2026-12-10', time: '下午 2:00', place: '赵长福家中', capacity: 2, enrolled: ['e4'], status: 'upcoming' },
  { id: 'a7', title: '数字工坊小班课：移动支付', stage: 'digital', date: '2026-11-20', time: '上午 9:30', place: '村委活动室', capacity: 8, enrolled: ['e2', 'e3', 'e5'], status: 'done' },
  { id: 'a8', title: '口述访谈：李守田的村庄记忆', stage: 'oral', date: '2026-11-22', time: '下午 2:30', place: '村委活动室', capacity: 3, enrolled: ['e2'], status: 'done' },
  { id: 'a9', title: '乡艺课堂：奶奶的花馍', stage: 'craft', date: '2026-11-25', time: '上午 10:00', place: '幸福院厨房', capacity: 10, enrolled: ['e3', 'e5'], status: 'done' }
]

/* ---------- 积分流水（一人一账、笔笔可溯） ---------- */
export const pointRecords = [
  { id: 'p1', elderId: 'e1', type: 'oral', amount: 60, title: '口述访谈：我的教书岁月（第一次）', date: '2026-11-10', recorder: '志愿者 小徐' },
  { id: 'p2', elderId: 'e1', type: 'oral', amount: 60, title: '口述访谈：童年与老物件', date: '2026-11-24', recorder: '志愿者 小徐' },
  { id: 'p3', elderId: 'e1', type: 'teach', amount: 30, title: '乡艺课堂：教孩子们剪窗花', date: '2026-11-15', recorder: '志愿者 小李' },
  { id: 'p4', elderId: 'e1', type: 'teach', amount: 30, title: '银龄兴趣社：剪纸示范', date: '2026-11-26', recorder: '志愿者 小李' },
  { id: 'p5', elderId: 'e1', type: 'study', amount: 10, title: '数字工坊：学会接视频电话', date: '2026-11-18', recorder: '数字伙伴 台账' },
  { id: 'p6', elderId: 'e1', type: 'companion', amount: 30, title: 'AI陪伴：和"老伴的照片"说说家常', date: '2026-11-27', recorder: '志愿者陪同记录' },
  { id: 'p7', elderId: 'e1', type: 'convert', amount: 20, title: '剪纸作品试销分红', date: '2026-11-28', recorder: '乡味电商台账' },
  { id: 'p8', elderId: 'e2', type: 'teach', amount: 90, title: '乡艺课堂：一垄地的种菜法（3次）', date: '2026-11-08', recorder: '志愿者 小徐' },
  { id: 'p9', elderId: 'e2', type: 'teach', amount: 60, title: '象棋教学：残局入门（2次）', date: '2026-11-21', recorder: '志愿者 小徐' },
  { id: 'p10', elderId: 'e2', type: 'study', amount: 40, title: '数字工坊：挂号与支付课程结业', date: '2026-11-20', recorder: '数字伙伴 台账' },
  { id: 'p11', elderId: 'e3', type: 'convert', amount: 110, title: '腌菜试销：三批订单收益回馈', date: '2026-11-25', recorder: '乡味电商台账' },
  { id: 'p12', elderId: 'e3', type: 'study', amount: 90, title: '数字工坊六模块全部结业', date: '2026-11-22', recorder: '数字伙伴 台账' },
  { id: 'p13', elderId: 'e4', type: 'companion', amount: 80, title: 'AI陪伴：听老歌、看修复照片（4次）', date: '2026-11-26', recorder: '志愿者陪同记录' },
  { id: 'p14', elderId: 'e4', type: 'oral', amount: 60, title: '口述访谈：村庄的老柳树', date: '2026-11-12', recorder: '志愿者 小徐' },
  { id: 'p15', elderId: 'e5', type: 'teach', amount: 95, title: '缝纫与香囊制作教学（3次）', date: '2026-11-19', recorder: '志愿者 小李' },
  { id: 'p16', elderId: 'e5', type: 'study', amount: 55, title: '数字工坊：老人模式与防诈课结业', date: '2026-11-16', recorder: '数字伙伴 台账' }
]

/* ---------- 兑换清单（三类回馈） ---------- */
export const exchangeItems = [
  { id: 'x1', name: '大米 5kg', cost: 60, category: '生活物资', icon: '🍚', stock: 20 },
  { id: 'x2', name: '食用油 1L', cost: 50, category: '生活物资', icon: '🫒', stock: 15 },
  { id: 'x3', name: '棉手套围巾套装', cost: 40, category: '生活物资', icon: '🧤', stock: 25 },
  { id: 'x4', name: '镇卫生院体检一次', cost: 120, category: '健康照护', icon: '🩺', stock: 10 },
  { id: 'x5', name: '上门理发服务', cost: 30, category: '健康照护', icon: '💇', stock: 30 },
  { id: 'x6', name: '血压监测月卡', cost: 45, category: '健康照护', icon: '🩻', stock: 20 },
  { id: 'x7', name: '星级老人评选', cost: 0, category: '荣誉公益', icon: '🌟', stock: 99 },
  { id: 'x8', name: '社区表彰 · 乡艺导师证书', cost: 0, category: '荣誉公益', icon: '📜', stock: 99 },
  { id: 'x9', name: '以老人名义向村小学捐赠图书', cost: 80, category: '荣誉公益', icon: '📚', stock: 99 }
]

export const exchangeRecords = [
  { id: 'r1', elderId: 'e2', itemId: 'x1', date: '2026-11-15', cost: 60 },
  { id: 'r2', elderId: 'e3', itemId: 'x5', date: '2026-11-20', cost: 30 },
  { id: 'r3', elderId: 'e1', itemId: 'x8', date: '2026-11-26', cost: 0 }
]

/* ---------- 口述成果（三件套） ---------- */
export const oralWorks = [
  {
    id: 'w1', elderId: 'e1', type: '回忆录', title: '《一支粉笔四十年》', date: '2026-11-24', authorized: true,
    excerpt: '我是1964年开始在村小学教书的。那时候教室是庙里改的，三十几个孩子，挤在两条长板凳上。我教语文，也教算术，冬天生炉子，烟筒呼呼地响。有个孩子叫拴住，家里穷交不起书费，我用自己的工资给他垫上，他后来考上了地区师范，回村也当了老师……'
  },
  {
    id: 'w2', elderId: 'e1', type: '老物件相册', title: '《母亲的顶针》', date: '2026-11-24', authorized: true,
    excerpt: '这个顶针是我娘传给我的，铜的，磨得发亮。我戴着它给全家纳了几十年的鞋底。现在眼睛花了，纳不动了，但每次摸到它，就像娘还坐在我旁边……'
  },
  {
    id: 'w3', elderId: 'e2', type: '回忆录', title: '《当了十五年村支书的日子》', date: '2026-11-22', authorized: true,
    excerpt: '1998年发大水，全村人上堤守了七天七夜。我拿着喇叭挨家喊人，嗓子喊哑了。后来修第一条水泥路，村里没钱，我带头把家里准备盖房的砖捐了。路通那天，全村放了一挂鞭……'
  },
  {
    id: 'w4', elderId: 'e4', type: '影像册', title: '《老柳树下的村庄》', date: '2026-11-12', authorized: true,
    excerpt: '村口那棵老柳树比我岁数都大。小时候我们在树下摔元宝、逮知了。如今树还在，树下乘凉的人少了。我想把这些讲出来，让孩子们知道，这个村子是有来历的……'
  }
]

/* ---------- 乡艺能人名录 ---------- */
export const artisans = [
  { id: 'g1', elderId: 'e2', skill: '种菜', course: '一垄地的种菜法', available: '每周五上午', place: '村东菜园', weeklyMentor: true },
  { id: 'g2', elderId: 'e3', skill: '腌制 / 家常菜', course: '奶奶的腌菜与花馍', available: '每周三下午', place: '幸福院厨房', weeklyMentor: false },
  { id: 'g3', elderId: 'e1', skill: '剪纸', course: '一张红纸剪窗花', available: '每周六下午', place: '幸福院', weeklyMentor: false },
  { id: 'g4', elderId: 'e5', skill: '缝纫 / 中国结', course: '香囊与中国结', available: '每周四下午', place: '村委活动室', weeklyMentor: false },
  { id: 'g5', elderId: 'e2', skill: '象棋', course: '残局入门', available: '每周日下午', place: '老槐树下', weeklyMentor: false }
]

/* ---------- 乡味电商（故事化产品） ---------- */
export const products = [
  {
    id: 'm1', elderId: 'e3', title: '桂芳手腌萝卜干 500g', price: 18, unit: '坛', sales: 86, icon: '🥒',
    story: '张桂芳腌了三十年咸菜。"盐要分三次下，第一次杀水，第二次入味，第三次封坛。急不得。" 她的腌菜坛子是婆婆传下来的，老坛腌出的味道，超市里买不到。'
  },
  {
    id: 'm2', elderId: 'e3', title: '手工花馍（福袋装）', price: 25, unit: '袋', sales: 54, icon: '🥟',
    story: '过年蒸花馍是鲁西南的老规矩。张桂芳捏的刺猬、枣山、鱼，都是小时候跟着母亲学的样式，"面要发到位，火候要稳，馍才有精气神。"'
  },
  {
    id: 'm3', elderId: 'e1', title: '秀兰剪纸 · 窗花四张', price: 30, unit: '套', sales: 42, icon: '✂️',
    story: '王秀兰教了四十年书，退休后跟着老母亲学剪纸。"剪纸和教书一个理，心要静，手要稳。" 每套窗花都附一张她亲笔写的祝福卡。'
  },
  {
    id: 'm4', elderId: 'e5', title: '玉珍香囊（艾草）', price: 22, unit: '个', sales: 67, icon: '🧵',
    story: '陈玉珍缝的香囊用的是端午前收的艾草，"针脚要密，香味才留得住。" 每个香囊绣一个不同的花样，卖出的收益按约定回馈给她和兴趣社。'
  }
]

export const productOrders = [
  { id: 'o1', productId: 'm1', buyer: '高校社群团购', qty: 30, date: '2026-11-18', amount: 540, status: '已发货' },
  { id: 'o2', productId: 'm3', buyer: '文化馆文创合作', qty: 12, date: '2026-11-25', amount: 360, status: '已发货' },
  { id: 'o3', productId: 'm2', buyer: '助农平台试销', qty: 20, date: '2026-11-27', amount: 500, status: '备货中' }
]

/* ---------- AI温情陪伴记录 ---------- */
export const companionSessions = [
  { id: 's1', elderId: 'e4', date: '2026-11-26', theme: '听老歌《沂蒙山小调》', duration: '20分钟', mood: '平静愉快', volunteer: '小徐', note: '老人跟着哼唱，情绪平稳。结束后主动讲述年轻时赶集的事。按约定时长结束，无沉迷迹象。' },
  { id: 's2', elderId: 'e1', date: '2026-11-27', theme: '看修复后的老照片', duration: '15分钟', mood: '感动落泪后平静', volunteer: '小李', note: '看到与丈夫的结婚照彩色修复版时落泪，志愿者陪伴安抚，老人表示"心里暖"。已按流程记录并继续观察。' },
  { id: 's3', elderId: 'e4', date: '2026-11-19', theme: '聊聊老柳树的往事', duration: '20分钟', mood: '愉快', volunteer: '小徐', note: '对话围绕村庄历史展开，老人表达意愿强。知情同意书在有效期内。' }
]

/* ---------- 探访记录 ---------- */
export const visitRecords = [
  { id: 'v1', elderId: 'e4', date: '2026-11-26', volunteer: '小徐', summary: '例行探访：测量血压正常，米面充足。老人提到最近腿疼减轻。', mood: '平静', followUp: '下周继续探访，关注腿疼变化，如加重提示就医。' },
  { id: 'v2', elderId: 'e1', date: '2026-11-24', volunteer: '小李', summary: '口述访谈后回访：老人情绪好，主动询问下次访谈时间。', mood: '愉快', followUp: '安排12月3日第二次访谈。' },
  { id: 'v3', elderId: 'e2', date: '2026-11-21', volunteer: '小徐', summary: '乡艺课程准备：确认菜园场地与工具，老人已备好菜种。', mood: '积极', followUp: '12月5日课程物料清单交村委。' }
]

/* ---------- 城乡银龄搭档（一块田 · 两位老人 · 共同的四季） ---------- */
export const pairs = [
  {
    id: 'pr1', ruralElderId: 'e2',
    urbanElder: { name: '刘振华', age: 68, city: '济南', background: '退休工程师，向往田园' },
    field: '一块田 · 15㎡（村东菜园 3 号垄）', startDate: '2026-09-15',
    seasons: [
      { season: '秋 · 播种与收获', date: '2026-10-12', activity: '种菠菜、收萝卜，刘振华第一次下地', note: '李守田教得认真，刘振华说"比画图纸还专注"' },
      { season: '秋 · 城乡同行', date: '2026-11-02', activity: '刘振华陪李守田去县城医院复查，教他用手机挂号', note: '双向时间银行各记 2 小时' },
      { season: '冬 · 银龄兴趣社', date: '2026-11-23', activity: '两人一起参加象棋社，刘振华连输三局大笑', note: '固定搭档关系初步建立' }
    ],
    timeBank: { ruralSaved: 12, urbanSaved: 8 }
  },
  {
    id: 'pr2', ruralElderId: 'e3',
    urbanElder: { name: '孙美玲', age: 65, city: '青岛', background: '退休护士，喜欢做饭' },
    field: '一块田 · 12㎡（村东菜园 5 号垄）', startDate: '2026-10-08',
    seasons: [
      { season: '秋 · 腌菜互学', date: '2026-10-28', activity: '张桂芳教腌萝卜，孙美玲教低盐配方', note: '两种手艺合出一坛"低盐老坛腌菜"' },
      { season: '冬 · 试销直播', date: '2026-11-25', activity: '孙美玲帮忙直播卖腌菜，两小时卖出 30 坛', note: '转化积分已记入张桂芳账户' }
    ],
    timeBank: { ruralSaved: 6, urbanSaved: 9 }
  }
]

/* ---------- 六步运行流程 ---------- */
export const workflowSteps = [
  { step: 1, name: '合作点位确认', desc: '选定村两委组织健全、人文氛围浓厚的村庄，核实活动场地与基础安全条件。', status: 'done', detail: '桑榆村已确认：村委活动室、幸福院、村东菜园三处场地。' },
  { step: 2, name: '需求访谈与分层建档', desc: '入户问卷与访谈，建立动态更新的分层需求台账；服务前做简明评估，只判断服务方式是否合适，不涉及护理等级与收费。', status: 'done', detail: '已建档 5 人（示范），其中 80 岁以上 2 人、退休村干部 1 人、乡艺能人 3 人。' },
  { step: 3, name: '方案匹配与知情同意', desc: '依据分层结果确定优先举措，签署授权与隐私同意文件。', status: 'done', detail: '5 人均已签署知情同意书；口述与影像授权单独签署。' },
  { step: 4, name: '活动执行与积分记录', desc: '按标准流程开展工坊、课程与陪伴服务，逐笔记录参与人、时间、内容与异常情况。', status: 'doing', detail: '本月已执行活动 9 场，积分逐笔录入，笔笔可溯。' },
  { step: 5, name: '分类兑换与公示', desc: '按约定规则兑换回馈，社区公示栏与台账同步更新，每月公示一次。', status: 'doing', detail: '11 月公示已完成，兑换 3 笔。' },
  { step: 6, name: '效果反馈与迭代', desc: '通过参与率、积分存量与增量、满意度访谈评估成效，调整下一轮服务顺序。', status: 'todo', detail: '计划 12 月底完成第一轮满意度访谈。' }
]

/* ---------- 月度公示数据 ---------- */
export const monthlyNotice = {
  month: '2026年11月',
  publishDate: '2026-11-30',
  publishPlace: '村委公示栏 + 本平台同步',
  summary: { totalPoints: 1096, totalActivities: 9, participants: 5, exchanges: 3 },
  rules: [
    '参与即记录、贡献分等级，不同贡献都被看见',
    '一人一账、笔笔可溯，每月公示一次，接受老人与社区监督',
    '积分不设现金价值、不可转让、不设排行榜',
    '可兑换：生活物资 / 健康照护服务 / 荣誉公益激励 三类回馈'
  ]
}

/* ---------- 治理统计（政府端看板） ---------- */
export const govStats = {
  coverage: { elderCount: 5, villages: 1, volunteers: 6, pairs: 2 },
  needDims: [
    { name: '生命回顾与自我认同', pct: 82 },
    { name: '亲情联结与情感归属', pct: 78 },
    { name: '社会价值认可', pct: 71 },
    { name: '数字社会参与', pct: 64 },
    { name: '劳动价值实现', pct: 58 }
  ],
  participation: { rate: 86, activitiesMonth: 9, satisfaction: 92 },
  policyLinks: [
    '2026年中央一号文件：干部包联、志愿服务、乡村公益性岗位探访关爱',
    '民发〔2017〕193号：留守老年人定期探访与信息台账制度',
    '《"十四五"国家老龄事业发展和养老服务体系规划》：精神关爱与心理疏导'
  ]
}

/* ---------- 合规文本 ---------- */
export const complianceTexts = {
  consentKeyPoints: [
    '自愿参与：老人可随时暂停或退出，不受任何影响',
    '单独授权：口述记录、影像拍摄、公开展示、产品故事使用，分别单独签署授权',
    '可跳过可中止：涉及逝者影像与情绪敏感话题时，遵循"自愿、可跳过、可中止"原则',
    '数据最小化：AI陪伴仅收集最小必要资料，服务终止后按约定删除',
    '人工核实：AI生成内容一律经人工核实，不虚构老人未讲述的内容',
    '不做医疗判断：不涉及护理等级与诊断结论，涉及医疗一律提示遵医嘱并走转诊流程'
  ],
  ethicsBoundaries: [
    '公益积分非现金等价：不提现、不交易、不承诺无条件跨地区兑付',
    '不以积分替代工资：生产劳动、商业授课与活动执行按协议支付报酬',
    '逝者影像仅用于个人回忆，不公开传播',
    '不宣称"亲人真的回来了"，AI陪伴不替代真实人际关系',
    '不以消费老人苦难形象博取同情',
    '弱化排名，不设排行榜，防止老人被异化为"积分劳动力"'
  ],
  consentTemplate: '本人（老人姓名：____）已充分了解"桑榆心坊"服务的性质、内容与流程，自愿参与本项目相关活动。本人对以下事项分别作出授权（勾选）：□ 口述访谈与文字整理 □ 回忆录/影像册制作 □ 社区公开展示 □ 产品故事化包装使用 □ AI温情陪伴服务。本人知晓可随时撤回上述授权并要求删除相关资料。签署人：____ 见证人（志愿者/家属）：____ 日期：____'
}

/* ---------- 老人端快捷语 ---------- */
export const elderGreetings = [
  '您今天真精神！',
  '村里人都惦记着您。',
  '慢慢来，不着急。'
]
