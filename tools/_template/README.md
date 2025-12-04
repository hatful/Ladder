# 工具文档模板

本目录提供了标准化的工具文档模板，用于添加新工具时保持一致性。

## 使用方法

1. **复制模板目录**
   ```bash
   cp -r tools/_template tools/your-tool-name
   ```

2. **重命名和填写文件**
   - `metadata.yml` - 填写工具元数据
   - `index.md` - 工具概述和快速开始
   - `history.md` - 历史演进
   - `technical.md` - 技术原理
   - `configuration.md` - 配置指南
   - `deployment.md` - 部署教程
   - `best-practices.md` - 最佳实践
   - `troubleshooting.md` - 故障排查

3. **添加配置示例**
   - 在 `examples/` 目录添加配置文件
   - 支持格式：JSON, YAML, TOML 等

4. **更新索引**
   - 在 `data/tools.json` 中添加工具条目
   - 更新相关对比数据

## 文件说明

### 必需文件

- ✅ `metadata.yml` - 工具元数据（必需）
- ✅ `index.md` - 工具概述（必需）

### 推荐文件

- 📝 `history.md` - 历史演进
- 📝 `technical.md` - 技术原理
- 📝 `configuration.md` - 配置指南
- 📝 `deployment.md` - 部署教程
- 📝 `best-practices.md` - 最佳实践
- 📝 `troubleshooting.md` - 故障排查

### 可选文件

- `benchmarks/results.json` - 性能测试数据
- `examples/` - 配置示例
- `assets/` - 图片等资源

## 元数据规范

参考 [config/metadata-schema.json](../../config/metadata-schema.json) 了解完整的元数据规范。

### 最小化元数据示例

```yaml
---
id: tool-name
name: Tool Name
category: proxy
generation: 4
timeline:
  created: "2020-01"
status:
  availability: active
  china_usability: high
  last_assessment: "2024-12"
ratings:
  performance: 4
  security: 5
  stability: 4
  stealth: 5
  ease_of_use: 3
```

## 内容编写指南

### index.md 结构

```markdown
# 工具名称

> 快速概览信息

## 快速概览
- 核心特性
- 关键指标

## 技术亮点
- 主要创新点

## 快速开始
- 安装步骤
- 基本配置

## 相关资源
- 链接到其他文档

## 社区与支持
```

### 内容要求

- ✅ **客观描述**: 避免主观评价，基于事实
- ✅ **结构清晰**: 使用标题、列表、表格
- ✅ **代码规范**: 代码块使用语法高亮
- ✅ **链接完整**: 内部链接使用相对路径
- ✅ **时效性**: 标注时间和版本信息

## 质量检查清单

添加新工具前，请确保：

- [ ] 元数据完整且符合 schema
- [ ] 至少包含 index.md 和 metadata.yml
- [ ] 所有内部链接有效
- [ ] 代码示例经过测试
- [ ] 更新了 data/tools.json
- [ ] 评分客观合理
- [ ] 包含配置示例（如适用）
- [ ] 添加了时间线事件（如有重大历史事件）

## 参考示例

查看 [tools/xray/](../xray/) 目录作为完整示例。
