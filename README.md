# 桑榆心坊 · 农村老人精神关爱赋能服务网络（Web 原型）

> 中国国际大学生创新大赛 · 山东农业工程学院人文学院「邻距离队」
> 以"五阶认可"为骨架、精神贡献积分为闭环、时间银行为运营引擎的农村老人精神关爱赋能服务模型数字化原型。

## 在线体验

部署于 GitHub Pages（构建后自动发布），打开链接后选择身份一键体验：

- 👵 **老人端**（大字版）：我的存折 / 听故事 / 数字课堂 / 联系家人
- 🧑 **子女端**：代查代操作时光存折、时长转让、代报名、口述成果、AI陪伴预约
- 🏛 **政府/村委端**：需求底数台账、积分池月度公示、关注名单、效果反馈看板
- 🎓 **志愿者端**：六步运行流程、老人建档、活动签到记功、探访台账

完整流程：五阶服务中心（数字工坊→口述人生→乡艺相传→乡味电商→AI温情陪伴）、乡邻积分池与三类兑换、城乡银龄搭档护照、知情同意与伦理边界。

## 技术栈

uni-app + Vue3 + Vite + Pinia。一套代码可编译 H5 / 微信小程序 / App，为后续小程序与 App 开发提供雏形。演示数据存于浏览器 localStorage，不上传服务器。

## 本地开发

```bash
npm install --legacy-peer-deps
npm run dev:h5      # 本地开发
npm run build:h5    # 构建 H5（产物 dist/build/h5）
npm run dev:mp-weixin   # 微信小程序（用微信开发者工具打开 dist/dev/mp-weixin）
```

## 目录结构

```
src/
  data/mock.js        # 演示数据（人物均为虚构化名）
  stores/app.js       # Pinia store + localStorage 持久化
  pages/login         # 登录选身份
  pages/elder         # 老人端（大字模式）
  pages/family        # 子女端
  pages/gov           # 政府/村委端
  pages/volunteer     # 志愿者端
  pages/service       # 五阶服务中心
  pages/points        # 乡邻积分池与兑换
  pages/pair          # 城乡银龄搭档护照
  pages/compliance    # 知情同意与伦理边界
docs/                 # 设计文档
```

## 合规声明

本平台为大赛演示原型，人物与数据均为虚构化名；公益积分不提现、不交易、不设排行榜；AI 生成内容一律人工核实；不开展诊断性结论。详见应用内「知情同意与伦理边界」。
