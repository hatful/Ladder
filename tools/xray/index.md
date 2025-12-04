# Xray

> **项目状态**: ✅ 活跃开发中 | **推荐度**: ⭐⭐⭐⭐⭐ | **世代**: 第四代

## 快速概览

Xray 是 V2Ray 的超集增强版，由 Project X 团队开发维护。它不仅完全兼容 V2Ray 的所有功能，还引入了革命性的 XTLS 技术和 Reality 协议，在性能和隐蔽性方面实现了质的飞跃。

### 核心特性

- 🚀 **XTLS 技术**: 通过流量拼接减少双重加密开销，性能提升 2-3 倍
- 🎭 **Reality 协议**: 无需证书即可伪装成真实网站，几乎不可检测
- 🔧 **多协议支持**: VLESS、VMess、Trojan、Shadowsocks 等
- 🌐 **灵活路由**: 强大的流量路由和分流功能
- ⚡ **高性能**: 内存占用低，并发处理能力强

### 关键指标

| 指标 | 评分 | 说明 |
|------|------|------|
| **性能** | ⭐⭐⭐⭐⭐ | XTLS 带来极致性能 |
| **安全性** | ⭐⭐⭐⭐⭐ | 现代加密算法 + TLS 1.3 |
| **稳定性** | ⭐⭐⭐⭐⭐ | 经过大量实战检验 |
| **隐蔽性** | ⭐⭐⭐⭐⭐ | Reality 协议几乎不可识别 |
| **易用性** | ⭐⭐⭐ | 配置较复杂，需要技术基础 |
| **文档** | ⭐⭐⭐⭐ | 官方文档详细但需要一定理解能力 |
| **社区** | ⭐⭐⭐⭐⭐ | 活跃的开发和用户社区 |

### 推荐配置

**🥇 首选方案**: VLESS + Reality
- 无需证书
- 几乎不可检测
- 性能优秀
- 配置相对简单

**🥈 备选方案**: VLESS + XTLS + Vision
- 需要域名和证书
- 性能最优
- 更成熟稳定

**🥉 CDN 方案**: VLESS + WebSocket + TLS + CDN
- 隐藏真实 IP
- 适合高风险环境
- 速度取决于 CDN 质量

---

## 与 V2Ray 的关系

Xray 是 V2Ray 的分支（fork），由原 V2Ray 核心开发者 RPRX 创建。主要区别：

- ✅ **完全兼容**: 所有 V2Ray 配置都可以直接用于 Xray
- 🚀 **性能增强**: 引入 XTLS 技术，性能显著提升
- 🆕 **新协议**: VLESS、Reality 等创新协议
- 📈 **更活跃**: 开发更积极，新特性更新更快
- 🔒 **更安全**: 修复了 V2Ray 的一些安全问题

**建议**: 新用户直接选择 Xray，无需考虑 V2Ray。

---

## 技术亮点

### XTLS 技术

传统代理的性能瓶颈在于**双重加密**：

```
HTTPS 流量:
原始数据 -> TLS加密 -> 代理协议再次加密 -> 传输

性能损耗:
- CPU 双重加密开销
- 延迟增加
- 吞吐量下降
```

XTLS 的解决方案：

```
识别内层已加密流量 -> 跳过外层加密 -> 直接拼接传输

性能提升:
✅ CPU 占用降低 50%+
✅ 延迟减少 30%+
✅ 吞吐量提升 2-3 倍
```

### Reality 协议

Reality 是 2023 年最重大的突破，解决了传统伪装的核心问题：

**传统 TLS 伪装的问题**:
- 需要域名和证书（成本和暴露风险）
- 服务器指纹可能暴露
- 主动探测可能识别

**Reality 的创新**:
```
1. 窃取真实网站的 TLS 握手
2. 客户端与服务端通过共享密钥验证
3. 探测者看到的是真实网站（如 www.microsoft.com）
4. 服务器无需证书，无法被探测
```

**优势**:
- ✅ 无需域名和证书
- ✅ 几乎不可能被识别
- ✅ 抗主动探测能力极强
- ✅ 配置比 TLS 方案更简单

---

## 快速开始

### 服务端一键安装

```bash
# 使用官方脚本
bash <(curl -L https://github.com/XTLS/Xray-install/raw/main/install-release.sh)

# 或使用 Reality 一键配置脚本
bash <(curl -Ls https://raw.githubusercontent.com/XrayTools/reality-ezpz/main/reality-ezpz.sh)
```

### 基础 Reality 配置

详细配置请参阅 [configuration.md](configuration.md)

### 客户端连接

1. **下载客户端** (参考 [客户端推荐](#客户端推荐))
2. **导入配置**: 扫描二维码或复制链接
3. **启动代理**: 选择全局或 PAC 模式
4. **测试连接**: 访问 https://www.google.com

---

## 版本历史

- **v1.8.7** (2024-11): 最新稳定版
- **v1.8.0** (2023-09): Reality 协议正式版
- **v1.5.0** (2022-09): VLESS Vision 流控
- **v1.4.0** (2021-12): XTLS 性能优化
- **v1.0.0** (2020-11): 首个正式版本

详细历史请查看 [history.md](history.md)

---

## 相关资源

- 📖 [技术原理详解](technical.md)
- ⚙️ [配置指南](configuration.md)
- 🚀 [部署教程](deployment.md)
- ✅ [最佳实践](best-practices.md)
- 🔧 [故障排查](troubleshooting.md)
- 📊 [性能测试](benchmarks/)

---

## 社区与支持

- **官方网站**: https://xtls.github.io/
- **GitHub**: https://github.com/XTLS/Xray-core
- **Telegram**: https://t.me/projectXray
- **文档**: https://xtls.github.io/config/

---

## 许可证

Xray 采用 MPL 2.0 许可证，完全开源免费。
