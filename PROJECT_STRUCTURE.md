# GFW 绕过工具知识库 - 项目结构设计

## 📐 整体架构

本知识库采用模块化、数据驱动的结构设计，便于：
- 🌐 转换为在线网站
- 📊 数据可视化展示
- 🔍 搜索和过滤
- 📱 多端适配
- 🔄 持续更新维护

---

## 📁 目录结构

```
BestPracticeSite/
├── README.md                      # 项目总览
├── PROJECT_STRUCTURE.md           # 本文档
├── config/                        # 配置文件
│   ├── site.yml                  # 网站全局配置
│   ├── navigation.yml            # 导航结构
│   └── metadata-schema.json      # 数据模型定义
│
├── data/                          # 结构化数据（用于可视化和查询）
│   ├── tools.json                # 所有工具的元数据索引
│   ├── protocols.json            # 协议元数据索引
│   ├── timeline.json             # 时间线数据
│   ├── comparisons/              # 对比数据
│   │   ├── performance.json     # 性能对比
│   │   ├── security.json        # 安全性对比
│   │   └── features.json        # 功能对比
│   └── relationships.json        # 工具/协议之间的关系图谱
│
├── tools/                         # 工具详细文档（每个工具一个目录）
│   ├── _template/                # 工具文档模板
│   │   ├── README.md
│   │   ├── metadata.yml
│   │   └── structure.md
│   ├── shadowsocks/
│   │   ├── index.md              # 工具概述
│   │   ├── metadata.yml          # 元数据
│   │   ├── history.md            # 历史演进
│   │   ├── technical.md          # 技术原理
│   │   ├── configuration.md      # 配置指南
│   │   ├── deployment.md         # 部署教程
│   │   ├── troubleshooting.md    # 故障排查
│   │   ├── best-practices.md     # 最佳实践
│   │   ├── examples/             # 配置示例
│   │   │   ├── server.json
│   │   │   ├── client.json
│   │   │   └── docker-compose.yml
│   │   ├── benchmarks/           # 性能测试数据
│   │   │   └── results.json
│   │   └── assets/               # 相关资源
│   │       ├── architecture.svg
│   │       └── flow-diagram.png
│   ├── v2ray/
│   ├── trojan/
│   ├── xray/
│   ├── hysteria/
│   └── ...                       # 其他工具
│
├── protocols/                     # 协议详细文档
│   ├── _template/
│   ├── vmess/
│   │   ├── index.md
│   │   ├── metadata.yml
│   │   ├── specification.md      # 协议规范
│   │   ├── encryption.md         # 加密细节
│   │   └── evolution.md          # 演进历史
│   ├── vless/
│   ├── trojan-protocol/
│   └── ...
│
├── concepts/                      # 基础概念和技术
│   ├── gfw/
│   │   ├── index.md
│   │   ├── detection-methods.md  # 检测方法
│   │   ├── blocking-techniques.md # 封锁技术
│   │   └── timeline.md           # GFW 演进史
│   ├── encryption/
│   │   ├── aead.md
│   │   ├── algorithms.md
│   │   └── best-practices.md
│   ├── obfuscation/              # 混淆技术
│   ├── networking/               # 网络基础
│   └── security/                 # 安全概念
│
├── guides/                        # 用户指南
│   ├── getting-started/
│   │   ├── beginners.md          # 新手指南
│   │   ├── choosing-tool.md      # 如何选择工具
│   │   └── quick-start.md        # 快速开始
│   ├── deployment/
│   │   ├── vps-selection.md      # VPS 选择
│   │   ├── domain-setup.md       # 域名配置
│   │   ├── cdn-integration.md    # CDN 集成
│   │   └── security-hardening.md # 安全加固
│   ├── optimization/
│   │   ├── performance.md        # 性能优化
│   │   ├── bbr.md               # BBR 配置
│   │   └── routing.md           # 路由优化
│   ├── clients/
│   │   ├── windows.md
│   │   ├── macos.md
│   │   ├── linux.md
│   │   ├── android.md
│   │   ├── ios.md
│   │   └── router.md
│   └── troubleshooting/
│       ├── common-issues.md
│       └── debugging.md
│
├── comparisons/                   # 对比分析
│   ├── tools-comparison.md       # 工具横向对比
│   ├── protocols-comparison.md   # 协议对比
│   ├── use-case-based.md        # 场景化对比
│   └── 2024-recommendations.md   # 当前推荐方案
│
├── timeline/                      # 时间线和历史
│   ├── complete-timeline.md      # 完整时间线
│   ├── gfw-evolution.md         # GFW 演进
│   ├── tool-evolution.md        # 工具演进
│   └── major-events.md          # 重大事件
│
├── testing/                       # 测试和验证
│   ├── methodology.md            # 测试方法论
│   ├── test-cases/              # 测试用例
│   ├── benchmarks/              # 基准测试
│   └── reports/                 # 测试报告
│
├── resources/                     # 参考资源
│   ├── papers/                   # 学术论文
│   ├── articles/                 # 文章链接
│   ├── videos/                   # 视频教程
│   └── communities.md           # 社区资源
│
├── scripts/                       # 自动化脚本
│   ├── generate-site/           # 网站生成脚本
│   ├── data-validation/         # 数据验证
│   ├── chart-generation/        # 图表生成
│   └── deployment/              # 部署脚本
│
└── assets/                        # 静态资源
    ├── images/                   # 图片
    │   ├── tools/
    │   ├── diagrams/
    │   └── screenshots/
    ├── charts/                   # 图表
    └── downloads/                # 下载文件
        └── configs/              # 配置文件集合
```

---

## 🎯 核心设计原则

### 1. 分离关注点
- **内容** (Markdown) - 人类可读的文档
- **数据** (JSON/YAML) - 机器可读的结构化数据
- **配置** (YAML) - 网站和行为配置
- **资源** (Assets) - 媒体文件

### 2. 单一数据源
- 每个工具/协议只有一个权威数据源
- 通过引用避免重复
- 元数据驱动内容生成

### 3. 可扩展性
- 模板化的目录结构
- 标准化的元数据格式
- 插件式的功能扩展

### 4. 版本控制友好
- 文本格式为主
- 逻辑拆分成小文件
- 清晰的变更历史

---

## 📊 数据模型设计

### 工具元数据结构 (metadata.yml)

```yaml
# tools/shadowsocks/metadata.yml
---
# 基本信息
id: shadowsocks
name: Shadowsocks
alias: [SS, ss-libev, ss-rust]
version:
  current: "1.17.0"
  first: "1.0.0"

# 分类
category: proxy
subcategory: socks5-based
generation: 3  # 第几代技术

# 时间信息
timeline:
  created: "2012-04"
  last_updated: "2024-11"
  active_development: false
  mainstream_period: "2012-2017"

# 作者信息
author:
  original: clowwindy
  maintainers: [shadowsocks-libev-team, shadowsocks-rust-team]

# 技术栈
tech:
  protocols: [SOCKS5]
  encryption:
    deprecated: [AES-256-CFB, RC4-MD5]
    current: [AES-256-GCM, ChaCha20-Poly1305]
    recommended: ChaCha20-Poly1305
  transport: [TCP, UDP]
  ports:
    default: 8388
    recommended: [443, 8443]

# 状态评估
status:
  availability: deprecated  # active/deprecated/obsolete
  china_usability: low      # high/medium/low/none
  recommendation: "不推荐新用户使用，建议升级到现代协议"
  last_assessment: "2024-12"

# 评分 (1-5)
ratings:
  performance: 4
  security: 3
  stability: 3
  stealth: 2
  ease_of_use: 4
  documentation: 5
  community: 4

# 优缺点
pros:
  - 轻量级，资源占用低
  - 配置简单
  - 跨平台支持好
  - 文档完善

cons:
  - 协议特征明显
  - 容易被机器学习识别
  - 已被 GFW 针对性封锁
  - 无前向保密

# 适用场景
use_cases:
  recommended: []
  not_recommended: [中国大陆翻墙, 高安全需求场景]

# 关联工具
relationships:
  predecessor: []
  successor: [shadowsocks-2022, shadowsocksR]
  alternatives: [v2ray, trojan, xray]
  compatible_with: [v2ray-plugin, simple-obfs]

# 资源链接
links:
  official: "https://shadowsocks.org/"
  github: "https://github.com/shadowsocks"
  documentation: "https://shadowsocks.org/doc/"

# 平台支持
platforms:
  server: [Linux, FreeBSD, macOS, Windows]
  client: [Windows, macOS, Linux, Android, iOS, OpenWrt]

# 客户端推荐
clients:
  windows: [shadowsocks-windows]
  macos: [ShadowsocksX-NG]
  linux: [shadowsocks-libev, shadowsocks-rust]
  android: [shadowsocks-android]
  ios: [Shadowrocket, Quantumult X]

# 测试数据引用
benchmarks: benchmarks/results.json

# 标签（用于分类和搜索）
tags:
  - proxy
  - socks5
  - deprecated
  - historical
  - chinese-origin
```

---

### 时间线数据结构 (timeline.json)

```json
{
  "events": [
    {
      "id": "shadowsocks-release",
      "date": "2012-04",
      "type": "tool_release",
      "title": "Shadowsocks 发布",
      "description": "clowwindy 发布 Shadowsocks 第一版",
      "tool_id": "shadowsocks",
      "significance": "high",
      "impact": "revolutionary",
      "links": []
    },
    {
      "id": "shadowsocks-author-stopped",
      "date": "2015-08",
      "type": "major_event",
      "title": "Shadowsocks 作者被约谈",
      "description": "作者 clowwindy 被警方约谈，删除 GitHub 仓库",
      "tool_id": "shadowsocks",
      "significance": "critical",
      "impact": "作者停止开发，社区接手维护"
    }
  ]
}
```

---

### 对比数据结构 (comparisons/performance.json)

```json
{
  "metadata": {
    "title": "工具性能对比",
    "last_updated": "2024-12",
    "test_environment": {
      "server": "VPS 2C4G, Ubuntu 22.04",
      "client": "MacBook Pro M1",
      "network": "100Mbps"
    }
  },
  "metrics": [
    {
      "tool_id": "shadowsocks",
      "cpu_usage": 5.2,
      "memory_mb": 12,
      "throughput_mbps": 95,
      "latency_ms": 180,
      "handshake_time_ms": 50
    },
    {
      "tool_id": "trojan",
      "cpu_usage": 8.1,
      "memory_mb": 18,
      "throughput_mbps": 98,
      "latency_ms": 185,
      "handshake_time_ms": 120
    }
  ],
  "chart_config": {
    "type": "radar",
    "dimensions": ["throughput", "latency", "cpu_usage", "memory"]
  }
}
```

---

### 关系图谱 (relationships.json)

```json
{
  "nodes": [
    {
      "id": "shadowsocks",
      "type": "tool",
      "label": "Shadowsocks",
      "generation": 3,
      "status": "deprecated"
    },
    {
      "id": "shadowsocksR",
      "type": "tool",
      "label": "ShadowsocksR",
      "generation": 3,
      "status": "obsolete"
    }
  ],
  "edges": [
    {
      "from": "shadowsocks",
      "to": "shadowsocksR",
      "type": "forked",
      "year": 2015
    },
    {
      "from": "shadowsocks",
      "to": "shadowsocks-2022",
      "type": "evolved",
      "year": 2022
    }
  ]
}
```

---

## 🎨 网站功能设计

### 首页
- 时间线可视化
- 快速导航
- 推荐方案（基于最新评估）
- 搜索功能

### 工具详情页
- 概述和快速信息卡片
- 多标签页：历史/技术/配置/最佳实践
- 评分雷达图
- 对比工具选择器
- 相关工具推荐

### 对比页面
- 多工具并排对比
- 可视化图表（雷达图、柱状图、表格）
- 筛选和排序
- 导出功能

### 时间线页面
- 交互式时间线
- 事件筛选（按类型、工具、年份）
- GFW 演进叠加显示

### 指南中心
- 分类导航
- 难度标签
- 搜索和推荐

---

## 🔧 技术栈建议

### 静态网站生成器
推荐选项：
1. **VitePress** (推荐)
   - Vue 3 生态
   - 性能优秀
   - 支持 Vue 组件
   - 内置搜索

2. **Docusaurus**
   - React 生态
   - 功能丰富
   - 版本管理

3. **Astro**
   - 框架无关
   - 性能最优
   - 灵活性高

### 可视化库
- **ECharts** - 图表绘制
- **D3.js** - 时间线和关系图
- **Mermaid** - 流程图和架构图

### 数据处理
- **gray-matter** - YAML front matter 解析
- **unified / remark** - Markdown 处理
- **zod** - 数据验证

---

## 📝 内容创作流程

### 添加新工具
1. 复制 `tools/_template/` 目录
2. 重命名为工具 ID
3. 填写 `metadata.yml`
4. 编写各个 Markdown 文件
5. 添加配置示例到 `examples/`
6. 更新 `data/tools.json` 索引
7. 更新相关对比数据
8. 添加时间线事件

### 数据验证
```bash
npm run validate        # 验证所有元数据格式
npm run check-links     # 检查链接有效性
npm run lint-markdown   # Markdown 格式检查
```

### 生成网站
```bash
npm run build           # 构建网站
npm run preview         # 本地预览
npm run deploy          # 部署到服务器
```

---

## 🎯 阶段性实施计划

### Phase 1: 基础架构 ✅
- [x] 设计目录结构
- [x] 定义数据模型
- [ ] 创建模板文件
- [ ] 编写数据验证脚本

### Phase 2: 内容迁移
- [ ] 迁移核心工具数据（10-15个）
- [ ] 创建时间线数据
- [ ] 编写对比数据
- [ ] 整理基础概念文档

### Phase 3: 网站开发
- [ ] 选择并配置静态网站生成器
- [ ] 实现首页和导航
- [ ] 开发工具详情页模板
- [ ] 实现对比功能
- [ ] 集成可视化组件

### Phase 4: 增强功能
- [ ] 搜索功能
- [ ] 评论系统
- [ ] 多语言支持
- [ ] 深色模式
- [ ] PWA 支持

### Phase 5: 测试与发布
- [ ] 性能测试
- [ ] 内容审核
- [ ] SEO 优化
- [ ] 部署上线

---

## 📚 下一步行动

1. **立即开始**：
   - 创建目录结构
   - 准备模板文件
   - 迁移 3-5 个代表性工具作为示例

2. **工具优先级**（建议先完成这些）：
   - Xray (Reality/VLESS)
   - Trojan
   - Hysteria 2
   - Shadowsocks (历史参考)
   - V2Ray (历史参考)

3. **选择技术栈**：
   - 确定使用哪个静态网站生成器
   - 设置开发环境

4. **建立工作流**：
   - Git 分支策略
   - CI/CD 自动化
   - 内容审核流程

---

**注意**: 这个结构设计支持渐进式开发，可以先搭建基础框架，然后逐步完善内容。
