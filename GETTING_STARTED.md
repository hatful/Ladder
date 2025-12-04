# 快速开始指南

欢迎使用 GFW 绕过工具知识库！本指南将帮助你快速了解如何使用这个知识库。

## 📚 知识库结构

```
BestPracticeSite/
├── README.md                   # 项目总览（从这里开始）
├── PROJECT_STRUCTURE.md        # 详细结构设计文档
├── 翻墙工具技术演进史.md       # 完整的历史文档（单文件版本）
│
├── config/                     # 配置文件
│   ├── site.yml               # 网站全局配置
│   ├── navigation.yml         # 导航结构定义
│   └── metadata-schema.json   # 数据模型规范
│
├── data/                       # 结构化数据
│   ├── tools.json             # 所有工具的索引
│   └── timeline.json          # 历史时间线数据
│
└── tools/                      # 工具详细文档
    ├── _template/             # 新工具文档模板
    │   ├── README.md          # 模板使用说明
    │   ├── index.md           # 内容模板
    │   └── metadata.yml       # 元数据模板
    │
    └── xray/                  # 示例：Xray 完整文档
        ├── index.md           # 工具概述
        ├── metadata.yml       # 结构化元数据
        ├── configuration.md   # 详细配置指南
        └── benchmarks/        # 性能测试数据
            └── results.json
```

---

## 🎯 使用场景

### 场景 1: 我想了解某个翻墙工具

**步骤**:
1. 打开 `data/tools.json` 查看所有工具列表
2. 找到感兴趣的工具，记下它的 `id`
3. 进入 `tools/{工具id}/` 目录
4. 阅读 `index.md` 了解工具概述
5. 查看其他文档获取详细信息

**示例**:
```bash
# 了解 Xray
cat data/tools.json | grep xray
cd tools/xray/
cat index.md
cat configuration.md
```

---

### 场景 2: 我想了解翻墙技术的历史演进

**选项 A - 快速阅读**:
```bash
cat 翻墙工具技术演进史.md
```
这是一份完整的单文件文档，包含所有历史信息。

**选项 B - 结构化数据**:
```bash
cat data/timeline.json
```
查看结构化的时间线数据，可用于可视化。

---

### 场景 3: 我想对比不同工具

**当前方式**:
1. 查看 `翻墙工具技术演进史.md` 中的对比表格
2. 查看各工具的 `metadata.yml` 中的评分

**未来方式**:
- 网站上线后可以使用交互式对比功能
- 查看 `data/comparisons/` 目录（待补充）

---

### 场景 4: 我想部署一个翻墙服务

**推荐流程**:

1. **选择工具**
   ```bash
   # 查看 2024 年推荐工具
   cat README.md | grep "推荐"
   ```

   当前推荐：Xray (Reality 配置)

2. **学习配置**
   ```bash
   cd tools/xray/
   cat configuration.md
   ```

3. **查看示例**
   ```bash
   # 查看配置示例（文档中包含）
   grep -A 50 "服务端配置" tools/xray/configuration.md
   ```

4. **部署测试**
   - 按照文档步骤操作
   - 参考性能测试数据调优

---

### 场景 5: 我想贡献内容

**添加新工具**:

1. **复制模板**
   ```bash
   cp -r tools/_template tools/你的工具名
   cd tools/你的工具名
   ```

2. **填写元数据**
   ```bash
   # 编辑 metadata.yml
   # 参考 tools/xray/metadata.yml 和 config/metadata-schema.json
   vim metadata.yml
   ```

3. **编写文档**
   ```bash
   # 编辑 index.md 和其他文档
   # 参考 tools/_template/README.md 的指南
   vim index.md
   ```

4. **更新索引**
   ```bash
   # 在 data/tools.json 中添加新工具条目
   vim data/tools.json
   ```

5. **提交贡献**
   ```bash
   git add .
   git commit -m "添加 XXX 工具文档"
   git push
   # 创建 Pull Request
   ```

**更新现有内容**:
- 直接编辑对应的文档文件
- 提交 Pull Request

---

## 📖 文档阅读顺序建议

### 新手用户

1. ✅ `README.md` - 了解项目概况
2. ✅ `翻墙工具技术演进史.md` - 了解完整历史（推荐）
3. 🚧 选择一个推荐工具（如 Xray）阅读详细文档
4. 🚧 查看部署教程开始实践

### 技术研究者

1. ✅ `PROJECT_STRUCTURE.md` - 了解项目设计
2. ✅ `data/timeline.json` - 查看时间线数据
3. ✅ `config/metadata-schema.json` - 了解数据模型
4. ✅ 各工具的 `metadata.yml` - 分析结构化数据

### 内容贡献者

1. ✅ `PROJECT_STRUCTURE.md` - 理解项目结构
2. ✅ `tools/_template/README.md` - 学习内容标准
3. ✅ `tools/xray/` - 参考完整示例
4. ✅ `config/metadata-schema.json` - 遵循数据规范

---

## 🔍 关键文件说明

### 核心文档

| 文件 | 用途 | 状态 |
|------|------|------|
| `README.md` | 项目总览和入口 | ✅ 完成 |
| `PROJECT_STRUCTURE.md` | 详细的结构设计文档 | ✅ 完成 |
| `翻墙工具技术演进史.md` | 完整的历史文档（单文件） | ✅ 完成 |

### 配置文件

| 文件 | 用途 | 状态 |
|------|------|------|
| `config/site.yml` | 网站全局配置 | ✅ 完成 |
| `config/navigation.yml` | 导航结构定义 | ✅ 完成 |
| `config/metadata-schema.json` | 数据模型规范 | ✅ 完成 |

### 数据文件

| 文件 | 用途 | 状态 |
|------|------|------|
| `data/tools.json` | 工具索引 | ✅ 已创建（1个工具）|
| `data/timeline.json` | 时间线数据 | ✅ 已创建（16个事件）|
| `data/comparisons/` | 对比数据 | 🚧 待补充 |

### 模板文件

| 文件 | 用途 |
|------|------|
| `tools/_template/README.md` | 模板使用说明 |
| `tools/_template/index.md` | 工具文档模板 |
| `tools/_template/metadata.yml` | 元数据模板 |

---

## 💡 使用技巧

### 1. 快速搜索工具

```bash
# 搜索包含特定关键词的工具
grep -r "Reality" tools/*/metadata.yml

# 查看所有活跃开发的工具
grep -B 5 "active_development: true" tools/*/metadata.yml
```

### 2. 查看评分排名

```bash
# 查看所有工具的评分（需要 jq 工具）
cat data/tools.json | jq '.tools[] | {name: .name, rating: .overall_rating}'
```

### 3. 过滤推荐工具

```bash
# 查看推荐工具
cat data/tools.json | jq '.tools[] | select(.recommended == true)'
```

### 4. 按世代查看工具

```bash
# 查看第四代工具
cat data/tools.json | jq '.tools[] | select(.generation == 4)'
```

---

## 🚀 下一步

### 当前可以做什么

1. ✅ 阅读 Xray 的完整文档
2. ✅ 查看时间线了解历史
3. ✅ 参考模板添加新工具
4. ✅ 补充和完善现有内容

### 即将推出

1. 🚧 更多工具的详细文档（10+）
2. 🚧 对比分析功能
3. 🚧 交互式网站
4. 🚧 可视化图表

### 长期规划

1. 📅 多语言支持
2. 📅 自动化测试集成
3. 📅 社区评论功能
4. 📅 实时更新通知

---

## ❓ 常见问题

**Q: 这个项目的数据来源是什么？**
A: 基于公开资料、官方文档、社区讨论和实际测试。所有信息都会标注来源。

**Q: 数据多久更新一次？**
A: 目标是每季度更新一次，重大事件会及时更新。

**Q: 可以提交测试数据吗？**
A: 欢迎！请在相应工具的 `benchmarks/` 目录提交 Pull Request。

**Q: 为什么选择这种结构？**
A: 为了同时支持：
- 人类可读的文档
- 机器可处理的数据
- 未来的网站转换
- 版本控制友好

**Q: 如何参与贡献？**
A: 请查看 README.md 中的贡献指南部分。

---

## 📞 获取帮助

- **文档问题**: 查看 `PROJECT_STRUCTURE.md`
- **内容规范**: 查看 `tools/_template/README.md`
- **数据格式**: 查看 `config/metadata-schema.json`
- **示例参考**: 查看 `tools/xray/` 目录

---

**祝你使用愉快！如有问题欢迎提 Issue。**
