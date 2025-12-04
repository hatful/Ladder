# 工具文档

全面收录 12 个 GFW 绕过工具，覆盖 6 个技术世代。

## 🚀 2024 年推荐工具

这些是当前（2024年）最推荐的工具，经过长期验证，稳定可靠。

### [Xray (Reality)](/tools/xray/)
- **推荐度**: ⭐⭐⭐⭐⭐ (4.9/5)
- **世代**: 第四代
- **中国可用性**: 🟢 高
- **特点**: 无需证书、极致性能、XTLS、Reality 协议
- **适合**: 技术用户、追求性能

::: tip 为什么推荐
Xray 的 Reality 协议是目前最先进的解决方案，通过"窃取"真实网站的 TLS 指纹，实现几乎不可检测的伪装效果。
:::

### [Trojan](/tools/trojan/)
- **推荐度**: ⭐⭐⭐⭐⭐ (4.9/5)
- **世代**: 第四代
- **中国可用性**: 🟢 高
- **特点**: 完美 HTTPS 伪装、配置简单、长期稳定
- **适合**: 所有用户

::: tip 为什么推荐
Trojan 的设计理念是"不可区分性"，流量完全模拟正常的 HTTPS 访问，经过多年验证依然稳定可靠。
:::

### [Hysteria 2](/tools/hysteria/)
- **推荐度**: ⭐⭐⭐⭐⭐ (4.6/5)
- **世代**: 第四代
- **中国可用性**: 🟢 高
- **特点**: QUIC 协议、Brutal 拥塞控制、移动网络优化
- **适合**: 移动用户、弱网环境

::: tip 为什么推荐
专为移动网络和弱网环境设计，在 4G/5G 网络下表现优秀，高丢包环境下依然稳定。
:::

### [NaiveProxy](/tools/naiveproxy/)
- **推荐度**: ⭐⭐⭐⭐ (4.2/5)
- **世代**: 第四代
- **中国可用性**: 🟢 高
- **特点**: Chromium 网络栈、完美 Chrome 流量伪装
- **适合**: 技术用户、追求隐蔽性

::: tip 为什么推荐
基于 Chromium 的网络栈，流量完全像真实的 Chrome 浏览器，理论上最难被识别。
:::

---

## 🛠️ 其他现代工具

### [V2Ray](/tools/v2ray/)
- **推荐度**: ⭐⭐⭐⭐ (4.3/5)
- **世代**: 第四代
- **中国可用性**: 🟡 中等
- **状态**: 维护中
- **说明**: 强大的多协议框架，但建议使用其改进版 Xray

### [WireGuard](/tools/wireguard/)
- **推荐度**: ⭐⭐⭐⭐⭐ (4.8/5) - 海外使用
- **世代**: 第四代
- **中国可用性**: 🔴 低
- **海外使用**: ✅ 优秀
- **说明**: 现代 VPN 的黄金标准，海外使用首选

### [Tor](/tools/tor/)
- **推荐度**: ⭐⭐⭐ (3.8/5) - 匿名性
- **世代**: 第六代
- **中国可用性**: 🔴 低
- **特点**: 极高匿名性、洋葱路由
- **说明**: 需要网桥才能在中国使用，速度慢但匿名性最高

### [Outline](/tools/outline/)
- **推荐度**: ⭐⭐⭐ (3.9/5) - 新手友好
- **世代**: 第四代
- **中国可用性**: 🔴 低
- **特点**: Google 支持、5 分钟部署
- **说明**: 适合新手学习，但基于 Shadowsocks，在中国可用性下降

---

## 📦 客户端工具

### [Clash](/tools/clash/)
- **推荐度**: ⭐⭐⭐⭐ (4.5/5) - 客户端
- **类型**: 客户端管理工具
- **状态**: 原版停止，社区维护
- **说明**: 强大的规则引擎和多协议支持，需配合代理服务器使用

::: warning 注意
Clash 是客户端工具，不是服务端。你需要先有代理服务器（如 Xray、Trojan 等），然后用 Clash 来管理。
:::

---

## 📚 历史参考（不推荐）

这些工具在历史上具有重要意义，但目前不推荐在中国大陆使用。

### [Shadowsocks](/tools/shadowsocks/)
- **推荐度**: ⭐⭐ (3.7/5)
- **世代**: 第三代
- **中国可用性**: 🔴 低
- **状态**: 已淘汰
- **历史意义**: 第三代工具的开创者

::: danger 不推荐
Shadowsocks 已被 GFW 识别，在中国大陆基本失效。仅作历史参考。
:::

### [ShadowsocksR](/tools/shadowsocksr/)
- **推荐度**: ❌ (2.8/5)
- **世代**: 第三代
- **中国可用性**: ❌ 无
- **状态**: 已废弃
- **说明**: 存在安全争议，完全不推荐使用

### [OpenVPN](/tools/openvpn/)
- **推荐度**: ⭐⭐⭐⭐ (4.2/5) - 海外使用
- **世代**: 第二代
- **中国可用性**: ❌ 无
- **海外使用**: ✅ 主流
- **说明**: 传统 VPN，在中国被 DPI 轻易识别

---

## 📊 按世代分类

### 第二代（传统 VPN）
- [OpenVPN](/tools/openvpn/) - 企业级 VPN

### 第三代（混淆代理）
- [Shadowsocks](/tools/shadowsocks/) - 轻量代理（已淘汰）
- [ShadowsocksR](/tools/shadowsocksr/) - SS 分支（已废弃）

### 第四代（现代混淆）
- [Xray](/tools/xray/) - 多协议框架（推荐）
- [Trojan](/tools/trojan/) - HTTPS 伪装（推荐）
- [Hysteria 2](/tools/hysteria/) - QUIC 协议（推荐）
- [NaiveProxy](/tools/naiveproxy/) - Chrome 伪装（推荐）
- [V2Ray](/tools/v2ray/) - 多协议框架
- [WireGuard](/tools/wireguard/) - 现代 VPN
- [Outline](/tools/outline/) - 简化 SS
- [Clash](/tools/clash/) - 客户端

### 第六代（去中心化）
- [Tor](/tools/tor/) - 匿名网络

---

## 🎯 按使用场景选择

### 中国大陆日常翻墙
👉 [Xray Reality](/tools/xray/) | [Trojan](/tools/trojan/)

### 移动网络（4G/5G）
👉 [Hysteria 2](/tools/hysteria/)

### 极致隐蔽
👉 [NaiveProxy](/tools/naiveproxy/) | [Xray Reality](/tools/xray/)

### 海外 VPN
👉 [WireGuard](/tools/wireguard/) | [OpenVPN](/tools/openvpn/)

### 高匿名性
👉 [Tor](/tools/tor/)

### 新手入门
👉 [Outline](/tools/outline/) | [Trojan](/tools/trojan/)

### 客户端管理
👉 [Clash](/tools/clash/)

---

## 📈 更多资源

- [全面对比分析](/comparisons/complete-comparison) - 详细的技术对比表
- [场景推荐](/recommendations/) - 根据你的需求推荐最佳方案
- [可视化数据](/visualizations/) - 性能对比图、雷达图等
- [历史时间线](/timeline/) - GFW 和工具的演进历史

---

::: info 提示
所有推荐基于 2024 年 12 月的数据。GFW 和工具都在不断演进，请定期查看更新。
:::
