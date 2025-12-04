# 快速入门

欢迎来到 GFW 绕过工具知识库！本指南将帮助你快速了解如何选择和使用翻墙工具。

## 📖 阅读本指南前

本知识库包含：
- ✅ 12 个工具的详细文档
- ✅ 技术对比和分析
- ✅ 使用场景推荐
- ✅ 配置教程和最佳实践

::: warning 重要提示
- 本知识库仅供技术研究和学习交流使用
- 请遵守所在地区的法律法规
- 用户需自行承担使用相关工具的风险
:::

---

## 🎯 第一步：确定你的需求

### 你在哪里使用？

<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 15px; margin: 20px 0;">

<div style="padding: 20px; background: #f0f9ff; border: 2px solid #3b82f6; border-radius: 8px;">
  <div style="font-size: 1.5em; margin-bottom: 10px;">🇨🇳 中国大陆</div>
  <div>需要绕过 GFW 访问被封锁的网站</div>
  <div style="margin-top: 10px;">
    <strong>推荐：</strong><a href="/tools/xray/">Xray</a> | <a href="/tools/trojan/">Trojan</a>
  </div>
</div>

<div style="padding: 20px; background: #f0fdf4; border: 2px solid #22c55e; border-radius: 8px;">
  <div style="font-size: 1.5em; margin-bottom: 10px;">🌍 海外地区</div>
  <div>需要 VPN 保护隐私或访问特定服务</div>
  <div style="margin-top: 10px;">
    <strong>推荐：</strong><a href="/tools/wireguard/">WireGuard</a> | <a href="/tools/openvpn/">OpenVPN</a>
  </div>
</div>

</div>

---

## 🚀 第二步：选择工具

### 中国大陆用户推荐

#### 方案 A: Xray Reality（推荐技术用户）

**优势**：
- ⭐⭐⭐⭐⭐ 隐蔽性极高
- ⭐⭐⭐⭐⭐ 性能出色
- 无需 TLS 证书

**需要准备**：
1. 一台 VPS 服务器（推荐配置：1C1G，月付 $5-10）
2. 一个域名（可选，但推荐）
3. SSH 连接工具

**快速部署**：
```bash
# 一键安装脚本（以 Xray 为例）
bash <(curl -L https://raw.githubusercontent.com/XTLS/Xray-install/main/install-release.sh)
```

**详细教程** → [Xray 完整文档](/tools/xray/)

---

#### 方案 B: Trojan（推荐所有用户）

**优势**：
- ⭐⭐⭐⭐⭐ 稳定可靠
- ⭐⭐⭐⭐ 配置相对简单
- 长期验证，口碑好

**需要准备**：
1. 一台 VPS 服务器
2. 一个域名（必需）
3. TLS 证书（Let's Encrypt 免费）

**快速部署**：
```bash
# Trojan-Go 一键脚本
bash <(curl -s -L https://git.io/trojan-quickstart)
```

**详细教程** → [Trojan 完整文档](/tools/trojan/)

---

#### 方案 C: Hysteria 2（移动网络优选）

**优势**：
- 🚀 专为移动网络优化
- 🎯 高丢包环境表现优秀
- ⚡ QUIC 协议，速度快

**适合**：经常使用 4G/5G 的用户

**详细教程** → [Hysteria 2 完整文档](/tools/hysteria/)

---

### 海外用户推荐

#### WireGuard - 现代 VPN 首选

**优势**：
- ⭐⭐⭐⭐⭐ 性能最佳
- ⭐⭐⭐⭐ 配置简单
- 内核级实现，安全可靠

**快速部署**：
```bash
# Ubuntu/Debian
sudo apt install wireguard

# macOS
brew install wireguard-tools
```

**详细教程** → [WireGuard 完整文档](/tools/wireguard/)

---

## 🛠️ 第三步：准备服务器

### VPS 服务器推荐

#### 新手友好

| 提供商 | 价格 | 特点 | 链接 |
|--------|------|------|------|
| **Vultr** | $5/月起 | 按小时计费，新手友好 | [官网](https://www.vultr.com) |
| **DigitalOcean** | $4/月起 | 文档完善，稳定可靠 | [官网](https://www.digitalocean.com) |
| **Linode** | $5/月起 | 老牌厂商，性能好 | [官网](https://www.linode.com) |

#### 推荐配置

**最小配置**（日常使用）：
```
CPU: 1 核
内存: 1GB
带宽: 1TB/月
价格: $5/月左右
```

**推荐配置**（流畅体验）：
```
CPU: 2 核
内存: 2GB
带宽: 2TB/月
价格: $10/月左右
```

### 服务器位置选择

| 地区 | 延迟 | 适合场景 |
|------|------|----------|
| 🇯🇵 **日本** | ~50ms | 日常使用、游戏（推荐）|
| 🇰🇷 **韩国** | ~40ms | 日常使用、速度优先 |
| 🇸🇬 **新加坡** | ~60ms | 日常使用、稳定性好 |
| 🇭🇰 **香港** | ~30ms | 延迟最低（但易被重点关照）|
| 🇺🇸 **美国** | ~150ms | 流媒体、内容访问 |

::: tip 建议
- 日常使用首选日本/韩国
- 看 Netflix/YouTube 选美国西海岸
- 避免选择过于冷门的地区
:::

---

## 📝 第四步：部署配置

### 通用部署流程

#### 1. 连接服务器

**Windows 用户**：
- 下载 [PuTTY](https://www.putty.org/) 或 [MobaXterm](https://mobaxterm.mobatek.net/)
- 使用 SSH 连接

**macOS/Linux 用户**：
```bash
ssh root@your-server-ip
```

#### 2. 更新系统

```bash
# Ubuntu/Debian
apt update && apt upgrade -y

# CentOS/RHEL
yum update -y
```

#### 3. 设置防火墙

```bash
# 允许必要端口（以 443 为例）
ufw allow 443/tcp
ufw allow 443/udp
ufw enable
```

#### 4. 安装工具

根据选择的工具，参考对应文档：
- [Xray 安装配置](/tools/xray/configuration)
- [Trojan 安装配置](/tools/trojan/)
- [Hysteria 2 安装配置](/tools/hysteria/)

---

## 📱 第五步：客户端配置

### Windows 客户端

**推荐使用**：
- [Clash for Windows](https://github.com/Fndroid/clash_for_windows_pkg) - 规则强大（原版已停，使用社区版）
- [v2rayN](https://github.com/2dust/v2rayN) - 支持多协议
- [Qv2ray](https://github.com/Qv2ray/Qv2ray) - 开源跨平台

### macOS 客户端

**推荐使用**：
- [ClashX](https://github.com/yichengchen/clashX) - 简洁高效
- [V2RayXS](https://github.com/tzmax/V2RayXS) - 功能丰富
- [Qv2ray](https://github.com/Qv2ray/Qv2ray) - 跨平台

### Linux 客户端

**推荐使用**：
- [Clash for Linux](https://github.com/Dreamacro/clash) - 命令行
- [Qv2ray](https://github.com/Qv2ray/Qv2ray) - 图形界面
- [v2rayA](https://github.com/v2rayA/v2rayA) - Web 界面

### Android 客户端

**推荐使用**：
- [Clash for Android](https://github.com/Kr328/ClashForAndroid) - 规则丰富
- [v2rayNG](https://github.com/2dust/v2rayNG) - 轻量简洁
- [SagerNet](https://github.com/SagerNet/SagerNet) - 功能强大

### iOS 客户端

**推荐使用**：
- [Shadowrocket](https://apps.apple.com/app/shadowrocket/id932747118) - $2.99
- [Quantumult X](https://apps.apple.com/app/quantumult-x/id1443988620) - $7.99
- [Stash](https://apps.apple.com/app/stash/id1596063349) - $3.99

---

## ✅ 第六步：验证连接

### 检查是否成功

1. **访问测试网站**：
   - https://www.google.com
   - https://www.youtube.com
   - https://www.twitter.com

2. **检查 IP 地址**：
   - https://ip.gs
   - https://ipinfo.io

3. **测试速度**：
   - https://fast.com
   - https://speedtest.net

### 常见问题

::: details 连接不上怎么办？

**检查清单**：
1. ✅ 服务器是否正常运行
2. ✅ 防火墙端口是否开放
3. ✅ 配置文件是否正确
4. ✅ 客户端是否选对协议
5. ✅ 时间是否同步（重要！）

**调试命令**：
```bash
# 检查服务状态
systemctl status xray  # 或其他服务名

# 查看日志
journalctl -u xray -f

# 测试端口
telnet your-server-ip port
```
:::

::: details 速度很慢怎么办？

**可能原因**：
1. 服务器带宽不足
2. 服务器地理位置太远
3. ISP 限速
4. 配置未优化

**优化建议**：
1. 更换更近的服务器
2. 启用 TCP 优化（BBR）
3. 调整 MTU 值
4. 尝试不同协议
:::

---

## 🔒 安全建议

### 必做事项

1. ✅ **使用强密码**
   - 服务器 root 密码
   - 代理连接密码
   - SSH 密钥认证

2. ✅ **启用防火墙**
   ```bash
   ufw enable
   ufw default deny incoming
   ufw default allow outgoing
   ```

3. ✅ **定期更新**
   - 系统更新
   - 工具版本更新
   - 证书更新

4. ✅ **禁用 root SSH 登录**
   ```bash
   # 编辑 /etc/ssh/sshd_config
   PermitRootLogin no
   PasswordAuthentication no
   ```

### 不要做

1. ❌ 使用默认端口（如 8388）
2. ❌ 在社交媒体分享配置
3. ❌ 使用免费公共代理
4. ❌ 忽视系统更新

---

## 📚 下一步学习

### 推荐阅读顺序

1. **工具选择** → [场景推荐](/recommendations/)
2. **详细文档** → [工具列表](/tools/)
3. **技术对比** → [对比分析](/comparisons/complete-comparison)
4. **可视化数据** → [数据可视化](/visualizations/)
5. **历史演进** → [时间线](/timeline/)

### 进阶主题

- [自定义路由规则](/guide/advanced-routing)
- [CDN 中转优化](/guide/cdn-optimization)
- [多服务器负载均衡](/guide/load-balancing)
- [流量伪装技巧](/guide/traffic-obfuscation)

---

## 💬 获取帮助

### 社区资源

- **GitHub Issues** - 提交问题和建议
- **Telegram 群组** - 实时讨论交流
- **V2Ray 论坛** - 技术问题解答

### 常见问题

查看我们的 [FAQ 页面](/guide/faq) 获取常见问题的解答。

---

::: tip 持续学习
翻墙技术和 GFW 都在不断演进。保持学习，关注项目更新，是保持连接稳定的关键。
:::

## 🎉 准备好了吗？

现在你已经了解了基础知识，可以开始部署你的第一个工具了！

<div style="text-align: center; margin: 40px 0;">
  <a href="/tools/xray/" style="display: inline-block; padding: 15px 30px; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; border-radius: 8px; text-decoration: none; font-weight: bold; margin: 0 10px;">开始使用 Xray →</a>
  <a href="/tools/trojan/" style="display: inline-block; padding: 15px 30px; background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%); color: white; border-radius: 8px; text-decoration: none; font-weight: bold; margin: 0 10px;">开始使用 Trojan →</a>
</div>
