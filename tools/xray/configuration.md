# Xray Reality 配置指南

## Reality 协议配置

Reality 是 Xray 最推荐的配置方案，以下是完整的配置步骤。

### 服务端配置

#### 1. 生成密钥对

```bash
# 使用 xray 生成 Reality 所需的密钥
xray x25519

# 输出示例：
# Private key: xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
# Public key: yyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyy
```

保存好这两个密钥，稍后配置时需要。

#### 2. 选择伪装目标

选择一个真实的 HTTPS 网站作为伪装目标，建议选择：
- 大型国际网站（如 www.microsoft.com, www.apple.com）
- 必须支持 TLS 1.3
- 最好是 CDN 网站

测试网站是否支持 TLS 1.3：
```bash
curl -v --tlsv1.3 https://www.microsoft.com 2>&1 | grep "TLS 1.3"
```

#### 3. 服务端配置文件

创建 `/usr/local/etc/xray/config.json`:

```json
{
  "log": {
    "loglevel": "warning"
  },
  "inbounds": [
    {
      "port": 443,
      "protocol": "vless",
      "settings": {
        "clients": [
          {
            "id": "你的UUID",
            "flow": "xtls-rprx-vision"
          }
        ],
        "decryption": "none"
      },
      "streamSettings": {
        "network": "tcp",
        "security": "reality",
        "realitySettings": {
          "show": false,
          "dest": "www.microsoft.com:443",
          "xver": 0,
          "serverNames": [
            "www.microsoft.com"
          ],
          "privateKey": "你的私钥",
          "shortIds": [
            "",
            "0123456789abcdef"
          ]
        }
      },
      "sniffing": {
        "enabled": true,
        "destOverride": [
          "http",
          "tls"
        ]
      }
    }
  ],
  "outbounds": [
    {
      "protocol": "freedom",
      "tag": "direct"
    },
    {
      "protocol": "blackhole",
      "tag": "block"
    }
  ],
  "routing": {
    "rules": [
      {
        "type": "field",
        "protocol": ["bittorrent"],
        "outboundTag": "block"
      }
    ]
  }
}
```

**关键参数说明**:

| 参数 | 说明 | 示例值 |
|------|------|--------|
| `id` | 用户 UUID，使用 `xray uuid` 生成 | `a1b2c3d4-...` |
| `flow` | 流控模式，Reality 必须用 vision | `xtls-rprx-vision` |
| `dest` | 伪装目标网站 | `www.microsoft.com:443` |
| `serverNames` | SNI 列表 | `["www.microsoft.com"]` |
| `privateKey` | 服务端私钥 | 上面生成的 Private key |
| `shortIds` | 短 ID 列表，可以为空或 16 进制字符 | `["", "0123456789abcdef"]` |

#### 4. 启动服务

```bash
# 测试配置
xray run -test -config /usr/local/etc/xray/config.json

# 启动服务
systemctl start xray
systemctl enable xray

# 查看状态
systemctl status xray

# 查看日志
journalctl -u xray -f
```

---

### 客户端配置

#### 配置文件示例

创建客户端 `config.json`:

```json
{
  "log": {
    "loglevel": "warning"
  },
  "inbounds": [
    {
      "port": 1080,
      "protocol": "socks",
      "settings": {
        "auth": "noauth",
        "udp": true
      },
      "tag": "socks-in"
    },
    {
      "port": 8080,
      "protocol": "http",
      "tag": "http-in"
    }
  ],
  "outbounds": [
    {
      "protocol": "vless",
      "settings": {
        "vnext": [
          {
            "address": "你的服务器IP",
            "port": 443,
            "users": [
              {
                "id": "与服务端相同的UUID",
                "encryption": "none",
                "flow": "xtls-rprx-vision"
              }
            ]
          }
        ]
      },
      "streamSettings": {
        "network": "tcp",
        "security": "reality",
        "realitySettings": {
          "show": false,
          "fingerprint": "chrome",
          "serverName": "www.microsoft.com",
          "publicKey": "服务端的公钥",
          "shortId": "0123456789abcdef",
          "spiderX": ""
        }
      },
      "tag": "proxy"
    },
    {
      "protocol": "freedom",
      "tag": "direct"
    }
  ],
  "routing": {
    "domainStrategy": "IPIfNonMatch",
    "rules": [
      {
        "type": "field",
        "domain": ["geosite:cn"],
        "outboundTag": "direct"
      },
      {
        "type": "field",
        "ip": ["geoip:cn", "geoip:private"],
        "outboundTag": "direct"
      }
    ]
  }
}
```

**客户端参数说明**:

| 参数 | 说明 |
|------|------|
| `address` | 服务器 IP 或域名 |
| `publicKey` | 服务端生成的公钥 |
| `serverName` | 必须与服务端 serverNames 匹配 |
| `shortId` | 必须在服务端 shortIds 列表中 |
| `fingerprint` | 浏览器指纹，可选 chrome/firefox/safari/ios/edge/360/qq/random |

---

## VLESS + WebSocket + TLS + CDN 配置

此方案适合需要隐藏真实服务器 IP 的场景。

### 前置要求

1. 一个域名（已解析到 Cloudflare）
2. VPS 服务器
3. SSL 证书（可使用 acme.sh 自动申请）

### 服务端配置

#### 1. 申请证书

```bash
# 安装 acme.sh
curl https://get.acme.sh | sh
source ~/.bashrc

# 申请证书（使用 Cloudflare DNS API）
export CF_Token="你的 Cloudflare API Token"
acme.sh --issue --dns dns_cf -d yourdomain.com

# 安装证书
acme.sh --install-cert -d yourdomain.com \
  --key-file /usr/local/etc/xray/key.pem \
  --fullchain-file /usr/local/etc/xray/cert.pem \
  --reloadcmd "systemctl restart xray"
```

#### 2. Xray 配置

```json
{
  "inbounds": [
    {
      "port": 443,
      "protocol": "vless",
      "settings": {
        "clients": [
          {
            "id": "你的UUID",
            "level": 0
          }
        ],
        "decryption": "none"
      },
      "streamSettings": {
        "network": "ws",
        "security": "tls",
        "tlsSettings": {
          "alpn": ["http/1.1"],
          "certificates": [
            {
              "certificateFile": "/usr/local/etc/xray/cert.pem",
              "keyFile": "/usr/local/etc/xray/key.pem"
            }
          ]
        },
        "wsSettings": {
          "path": "/your-secret-path"
        }
      }
    }
  ],
  "outbounds": [
    {
      "protocol": "freedom"
    }
  ]
}
```

#### 3. Cloudflare 配置

1. 登录 Cloudflare
2. 进入你的域名管理
3. SSL/TLS 设置：选择 "Full" 或 "Full (strict)"
4. 开启 WebSocket 支持
5. （可选）开启 HTTP/2

---

## 进阶配置

### 多用户配置

在 `clients` 数组中添加多个用户：

```json
"clients": [
  {
    "id": "用户1的UUID",
    "email": "user1@example.com",
    "flow": "xtls-rprx-vision"
  },
  {
    "id": "用户2的UUID",
    "email": "user2@example.com",
    "flow": "xtls-rprx-vision"
  }
]
```

### 流量统计

添加统计模块：

```json
{
  "stats": {},
  "api": {
    "tag": "api",
    "services": ["StatsService"]
  },
  "policy": {
    "levels": {
      "0": {
        "statsUserUplink": true,
        "statsUserDownlink": true
      }
    },
    "system": {
      "statsInboundUplink": true,
      "statsInboundDownlink": true
    }
  }
}
```

### 路由分流

```json
"routing": {
  "domainStrategy": "IPIfNonMatch",
  "rules": [
    {
      "type": "field",
      "domain": ["geosite:cn"],
      "outboundTag": "direct"
    },
    {
      "type": "field",
      "ip": ["geoip:cn", "geoip:private"],
      "outboundTag": "direct"
    },
    {
      "type": "field",
      "domain": ["geosite:category-ads-all"],
      "outboundTag": "block"
    }
  ]
}
```

---

## 客户端软件配置

### Windows - v2rayN

1. 下载 v2rayN 和 Xray-core
2. 解压并运行 v2rayN.exe
3. 点击 "服务器" -> "添加 VLESS 服务器"
4. 填写配置信息或导入链接
5. 右键启用系统代理

### macOS - V2RayXS

1. 下载安装 V2RayXS
2. 点击菜单栏图标 -> "配置"
3. 导入配置文件或手动添加
4. 选择 "自动代理模式"

### Android - v2rayNG

1. Google Play 或 GitHub 下载 v2rayNG
2. 点击右上角 "+" -> 手动输入或扫码
3. 填写配置信息
4. 点击右下角启动

### iOS - Shadowrocket

1. App Store 购买安装（需非中国区账号）
2. 点击右上角 "+" -> 类型选择 "VLESS"
3. 填写配置信息
4. 打开连接开关

---

## 配置验证

### 测试连接

```bash
# 服务端检查端口
netstat -tlnp | grep 443

# 客户端测试连接
curl -x socks5://127.0.0.1:1080 https://www.google.com

# 检查 IP
curl -x socks5://127.0.0.1:1080 https://ip.sb
```

### 性能测试

```bash
# 下载速度测试
curl -x socks5://127.0.0.1:1080 -o /dev/null https://speed.cloudflare.com/__down?bytes=100000000

# 延迟测试
ping 服务器IP
```

---

## 常见问题

**Q: Reality 协议需要域名吗？**
A: 不需要。这是 Reality 的最大优势，无需域名和证书。

**Q: shortId 是什么？**
A: 一个额外的验证字段，可以为空字符串或 16 进制字符（最长 16 个字符）。

**Q: 如何选择伪装目标网站？**
A: 选择大型国际网站，必须支持 TLS 1.3，建议使用 CDN 网站。

**Q: 可以同时配置多个协议吗？**
A: 可以，在 inbounds 数组中添加多个入站即可，使用不同端口。

---

**下一步**: 查看 [最佳实践](best-practices.md) 了解更多优化建议。
