# Clash

> **项目状态**: ⚠️ 原版已停止 | **推荐度**: ⭐⭐⭐⭐（客户端）| **类型**: 客户端工具

## 快速概览

Clash 是一个强大的基于规则的代理客户端，支持多种代理协议和灵活的规则配置。虽然原版已停止维护，但社区分叉版本（如 Clash Meta）仍在活跃发展。

⚠️ **重要**: Clash 是**客户端工具**，不是服务端。你需要先有代理服务器（Shadowsocks、VMess、Trojan 等），然后用 Clash 来管理和使用这些代理。

### 核心特性

- 🎯 **规则引擎**: 强大的分流规则
- 🔀 **多协议支持**: SS、VMess、Trojan、Snell 等
- 🌐 **策略组**: 自动选择、负载均衡、故障转移
- 📊 **流量统计**: 实时查看各节点流量
- 🎨 **图形界面**: 友好的 UI

---

## Clash 系列

### 1. Clash (原版) ❌

- **作者**: Dreamacro
- **状态**: 已删库，停止维护（2023）
- **最后版本**: v1.18.0
- **不推荐**: 使用社区分叉版本

### 2. Clash Meta (推荐) ✅

- **特点**:
  - 性能更好
  - 支持更多协议
  - 持续更新
- **GitHub**: https://github.com/MetaCubeX/Clash.Meta

### 3. Clash for Windows

- **平台**: Windows, macOS, Linux
- **特点**:
  - 图形界面
  - 配置简单
  - 功能丰富
- **状态**: 原版停止，社区版本继续

### 4. ClashX / ClashX Pro (macOS)

- **特点**: macOS 原生客户端
- **状态**: ClashX 开源，ClashX Pro 闭源

---

## 核心功能

### 1. 规则分流

```yaml
rules:
  # 直连
  - DOMAIN-SUFFIX,cn,DIRECT
  - GEOIP,CN,DIRECT

  # 代理
  - DOMAIN-SUFFIX,google.com,Proxy
  - DOMAIN-KEYWORD,youtube,Proxy

  # 拦截广告
  - DOMAIN-SUFFIX,ad.com,REJECT

  # 默认
  - MATCH,Proxy
```

### 2. 策略组

```yaml
proxy-groups:
  # 手动选择
  - name: Proxy
    type: select
    proxies:
      - Auto
      - Server1
      - Server2

  # 自动选择（延迟最低）
  - name: Auto
    type: url-test
    url: http://www.gstatic.com/generate_204
    interval: 300

  # 负载均衡
  - name: Balance
    type: load-balance
    url: http://www.gstatic.com/generate_204

  # 故障转移
  - name: Fallback
    type: fallback
    url: http://www.gstatic.com/generate_204
```

### 3. 配置示例

```yaml
port: 7890              # HTTP 代理端口
socks-port: 7891        # SOCKS5 代理端口
mixed-port: 7892        # 混合端口
allow-lan: true         # 允许局域网连接
mode: rule              # 规则模式
log-level: info

# 代理服务器
proxies:
  - name: "SS-Server"
    type: ss
    server: server.com
    port: 8388
    cipher: chacha20-ietf-poly1305
    password: "password"

  - name: "VMess-Server"
    type: vmess
    server: server.com
    port: 443
    uuid: xxxx-xxxx-xxxx-xxxx
    alterId: 0
    cipher: auto

  - name: "Trojan-Server"
    type: trojan
    server: server.com
    port: 443
    password: "password"
```

---

## 使用场景

### 1. 多节点管理

```
你有多个代理服务器:
  - 美国节点（流媒体）
  - 日本节点（游戏）
  - 香港节点（日常）

Clash 可以:
  ✅ 统一管理
  ✅ 自动选择最快节点
  ✅ 为不同网站指定不同节点
```

### 2. 智能分流

```
国内网站 → 直连
国外网站 → 代理
广告域名 → 拦截

自动完成，无需手动切换
```

### 3. 节点测速

```
实时测试所有节点延迟
自动选择最快节点
节点失效自动切换
```

---

## Clash vs 其他客户端

| 客户端 | 规则 | 协议支持 | 易用性 | 推荐度 |
|--------|------|----------|--------|--------|
| **Clash** | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐ | ⭐⭐⭐⭐ | ⭐⭐⭐⭐ |
| v2rayN | ⭐⭐⭐ | ⭐⭐⭐⭐⭐ | ⭐⭐⭐ | ⭐⭐⭐⭐ |
| Qv2ray | ⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ | ⭐⭐⭐ | ⭐⭐⭐ |
| SagerNet | ⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐ | ⭐⭐⭐⭐ |

---

## 配置来源

### 1. 机场订阅

```
大多数机场提供 Clash 订阅链接:
  - 一键导入
  - 自动更新
  - 包含所有节点和规则
```

### 2. 自建服务器

```yaml
# 手动添加自建节点
proxies:
  - name: "My-Xray"
    type: trojan  # 或其他类型
    server: your-server.com
    port: 443
    password: "your-password"
```

### 3. 规则集

```
GitHub 上有很多规则集:
  - ACL4SSR
  - DivineEngine
  - Loyalsoldier
```

---

## 平台客户端

### Windows/macOS/Linux

- **Clash for Windows** (CFW)
  - 功能最强
  - 界面友好
  - 推荐使用

### macOS

- **ClashX**
  - 原生应用
  - 菜单栏图标
  - 简洁高效

- **ClashX Pro**
  - 增强版（闭源）
  - 更多功能

### Android

- **Clash for Android**
  - 原版（已停止）
- **Clash Meta for Android** (推荐)
  - 社区版本
  - 持续更新

### iOS

- **Stash** (付费)
  - Clash 规则引擎
  - App Store 可购买
  - ~$4.99

---

## 常见问题

**Q: Clash 能翻墙吗？**
A: 不能。Clash 只是客户端，需要先有代理服务器。

**Q: 原版 Clash 还能用吗？**
A: 能用，但不推荐。建议使用 Clash Meta。

**Q: 如何获取订阅链接？**
A:
- 机场购买
- 自建服务器手动配置

**Q: Clash 安全吗？**
A:
- 原版开源，相对安全
- Clash for Windows 部分闭源，有争议
- 建议使用开源版本

**Q: 为什么作者删库？**
A:
- 2023 年，作者删除 GitHub 仓库
- 具体原因未公开
- 社区接手维护

---

## 替代方案

如果不想用 Clash：

| 需求 | 推荐工具 |
|------|----------|
| Windows | v2rayN, Qv2ray |
| macOS | V2RayXS, Qv2ray |
| Linux | v2rayA, Qv2ray |
| Android | v2rayNG, SagerNet |
| iOS | Shadowrocket, Quantumult X |

---

## 参考资源

- **Clash Meta**: https://github.com/MetaCubeX/Clash.Meta
- **配置文档**: https://clash.wiki/
- **规则集**: https://github.com/Loyalsoldier/clash-rules

---

## 总结

Clash 是 **客户端领域的优秀工具**：

**优势**:
- ✅ 强大的规则引擎
- ✅ 多协议支持
- ✅ 图形界面友好
- ✅ 社区资源丰富

**注意**:
- ⚠️ 原版已停止，使用社区版本
- ⚠️ 仅是客户端，不是服务端
- ⚠️ 部分版本闭源

**推荐**:
- 多节点管理 → Clash
- 简单使用 → v2rayN
- 技术用户 → Qv2ray

---

**评价**: Clash 是规则代理客户端的标杆，虽然原版已停止，但社区版本仍然是最佳选择之一。
