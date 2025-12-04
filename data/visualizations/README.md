# 可视化数据目录

本目录包含用于生成各种图表的结构化数据文件，所有文件均为 JSON 格式，可直接用于 ECharts、D3.js、Chart.js 等可视化库。

## 📊 数据文件列表

### 1. performance-comparison.json
**性能对比数据**

包含内容：
- 吞吐量对比（下载速度）
- 延迟对比（ping测试）
- 资源占用对比（CPU、内存、启动时间）
- 综合效率评分

适用图表类型：
- 柱状图（Bar Chart）
- 雷达图（Radar Chart）
- 排名图（Ranking Chart）

测试环境：
- 服务器：VPS 2C4G, 100Mbps 带宽
- 客户端：MacBook Pro M1
- 网络：电信 100Mbps
- 测试日期：2024-11

示例使用场景：
```javascript
// ECharts 柱状图示例
const data = require('./performance-comparison.json');
const chartData = data.throughput.data.map(item => ({
  name: item.tool,
  value: item.value
}));
```

---

### 2. ratings-radar.json
**多维度评分雷达图数据**

包含内容：
- 5个评分维度：隐蔽性、性能、稳定性、易用性、安全性
- 12个工具的完整评分
- 按使用场景分组
- 颜色编码

适用图表类型：
- 雷达图（Radar Chart）
- 多维度对比图
- 分组对比

评分标准：
- 1星：极差/不可用
- 2星：较差
- 3星：中等
- 4星：良好
- 5星：优秀

示例使用场景：
```javascript
// ECharts 雷达图示例
const data = require('./ratings-radar.json');
const radarData = {
  indicator: data.dimensions,
  series: data.tools.map(tool => ({
    name: tool.name,
    value: Object.values(tool.ratings)
  }))
};
```

---

### 3. timeline-visualization.json
**技术演进时间线数据**

包含内容：
- 6个世代的定义和特征
- 1998-2024年的关键事件
- 工具发布时间线
- GFW里程碑事件

适用图表类型：
- 时间线图（Timeline）
- 甘特图（Gantt Chart）
- 历史流程图

事件类型：
- `milestone`: GFW重要事件
- `release`: 工具发布
- `protocol`: 协议发布
- `community`: 社区事件
- `status`: 当前状态

示例使用场景：
```javascript
// 时间线可视化
const data = require('./timeline-visualization.json');
const events = data.events.map(event => ({
  date: event.date,
  title: event.title,
  type: event.type,
  significance: event.significance
}));
```

---

### 4. tool-relationships.json
**工具关系图数据**

包含内容：
- 节点（工具、协议、技术）
- 连接关系（分叉、基于、使用、实现）
- 节点大小和颜色编码
- 关系类型和权重

适用图表类型：
- 力导向图（Force-Directed Graph）
- 网络图（Network Graph）
- 桑基图（Sankey Diagram）

关系类型：
- `fork`: 分叉关系
- `based_on`: 基于某技术
- `uses`: 使用某协议
- `implements`: 实现某协议
- `supports`: 支持某工具
- `compatible`: 兼容某工具

示例使用场景：
```javascript
// ECharts 力导向图
const data = require('./tool-relationships.json');
const graphData = {
  nodes: data.nodes,
  links: data.links,
  categories: data.categories
};
```

---

### 5. generation-evolution.json
**世代演进数据**

包含内容：
- 6个世代的详细信息
- 世代间的演进流向
- 技术趋势时间序列（2000-2024）
- 关键创新点

适用图表类型：
- 桑基图（Sankey Diagram）
- 河流图（Stream Graph）
- 堆叠面积图（Stacked Area Chart）
- 时间序列图（Time Series）

世代分类：
- 第一代（1990s-2008）：HTTP/SOCKS代理
- 第二代（2000-2012）：传统VPN
- 第三代（2011-2017）：混淆代理
- 第四代（2017-至今）：现代混淆协议
- 第五代（2016-至今）：插件化混淆
- 第六代（2019-至今）：去中心化

示例使用场景：
```javascript
// 堆叠面积图展示技术趋势
const data = require('./generation-evolution.json');
const trendData = data.technology_trends.map(item => ({
  year: item.year,
  gen1: item.gen1,
  gen2: item.gen2,
  gen3: item.gen3,
  gen4: item.gen4,
  gen5: item.gen5,
  gen6: item.gen6
}));
```

---

### 6. use-case-matrix.json
**使用场景推荐矩阵**

包含内容：
- 8个使用场景定义
- 10个工具在各场景的适配度评分
- 详细推荐理由
- 场景推荐总结

适用图表类型：
- 热力图（Heatmap）
- 矩阵图（Matrix Chart）
- 分组条形图（Grouped Bar Chart）

使用场景：
1. 中国大陆日常
2. 移动网络
3. 极致隐蔽
4. 高性能
5. 海外VPN
6. 高匿名性
7. 新手入门
8. 技术用户

评分标准：
- 0分：不可用/不适合
- 1分：不推荐
- 2分：一般
- 3分：可用
- 4分：推荐
- 5分：强烈推荐/最佳选择

示例使用场景：
```javascript
// ECharts 热力图
const data = require('./use-case-matrix.json');
const heatmapData = [];
data.matrix.forEach((scenario, i) => {
  scenario.scores.forEach((score, j) => {
    heatmapData.push([j, i, score.score]);
  });
});
```

---

## 🎨 图表配置建议

### 颜色方案

推荐使用的工具颜色（已在数据中标注）：

```javascript
const toolColors = {
  xray: '#ff6b6b',
  trojan: '#f9ca24',
  hysteria: '#4ecdc4',
  naiveproxy: '#6c5ce7',
  v2ray: '#a29bfe',
  wireguard: '#45b7d1',
  shadowsocks: '#95afc0',
  openvpn: '#fd79a8',
  tor: '#636e72',
  outline: '#55efc4',
  clash: '#fab1a0'
};
```

### 世代颜色

```javascript
const generationColors = {
  gen1: '#95afc0',  // 灰蓝
  gen2: '#fd79a8',  // 粉红
  gen3: '#ffeaa7',  // 淡黄
  gen4: '#74b9ff',  // 蓝色
  gen5: '#a29bfe',  // 紫色
  gen6: '#dfe6e9'   // 灰色
};
```

---

## 📖 使用示例

### 1. 在 Web 项目中使用

#### React 示例

```jsx
import performanceData from './data/visualizations/performance-comparison.json';
import ReactECharts from 'echarts-for-react';

function PerformanceChart() {
  const option = {
    xAxis: {
      type: 'category',
      data: performanceData.throughput.data.map(item => item.tool)
    },
    yAxis: {
      type: 'value',
      max: 100
    },
    series: [{
      data: performanceData.throughput.data.map(item => item.value),
      type: 'bar'
    }]
  };

  return <ReactECharts option={option} />;
}
```

#### Vue 示例

```vue
<template>
  <v-chart :option="chartOption" />
</template>

<script setup>
import { ref } from 'vue';
import ratingsData from './data/visualizations/ratings-radar.json';

const chartOption = ref({
  radar: {
    indicator: ratingsData.dimensions.map(d => ({
      name: d.name,
      max: d.max
    }))
  },
  series: [{
    type: 'radar',
    data: ratingsData.tools.map(tool => ({
      value: Object.values(tool.ratings),
      name: tool.name
    }))
  }]
});
</script>
```

### 2. 在 Node.js 中使用

```javascript
const fs = require('fs');
const path = require('path');

// 读取数据
const timelineData = JSON.parse(
  fs.readFileSync(
    path.join(__dirname, 'data/visualizations/timeline-visualization.json'),
    'utf-8'
  )
);

// 处理数据
const majorEvents = timelineData.events.filter(
  event => event.significance >= 4
);

console.log('重大事件:', majorEvents.length);
```

### 3. 在 Python 中使用

```python
import json
import pandas as pd

# 读取数据
with open('data/visualizations/use-case-matrix.json', 'r') as f:
    data = json.load(f)

# 转换为 DataFrame
matrix_data = []
for scenario in data['matrix']:
    for score in scenario['scores']:
        matrix_data.append({
            'scenario': scenario['scenario'],
            'tool': score['tool'],
            'score': score['score'],
            'label': score['label']
        })

df = pd.DataFrame(matrix_data)
print(df.head())
```

---

## 🔧 数据更新

如需更新数据，请注意：

1. **保持数据结构一致**：不要随意修改 JSON 结构
2. **更新版本号**：修改 `metadata.version`
3. **更新日期**：修改相关的日期字段
4. **验证 JSON**：确保 JSON 格式正确

### 验证工具

```bash
# 使用 jq 验证 JSON 格式
jq empty performance-comparison.json

# 美化格式
jq . performance-comparison.json > formatted.json
```

---

## 📊 推荐可视化库

### JavaScript/TypeScript

- **ECharts** ⭐⭐⭐⭐⭐
  - 中文文档完善
  - 支持所有图表类型
  - 性能优秀
  - https://echarts.apache.org/

- **D3.js** ⭐⭐⭐⭐
  - 灵活度最高
  - 学习曲线陡峭
  - 适合自定义图表
  - https://d3js.org/

- **Chart.js** ⭐⭐⭐⭐
  - 简单易用
  - 适合基础图表
  - https://www.chartjs.org/

### Python

- **Plotly** ⭐⭐⭐⭐⭐
  - 交互式图表
  - 支持导出为 HTML
  - https://plotly.com/python/

- **Matplotlib + Seaborn** ⭐⭐⭐⭐
  - Python 标准
  - 静态图表
  - 科研可用

### 在线工具

- **Observable** - 在线数据可视化平台
- **Flourish** - 无代码图表工具

---

## 📝 数据说明

### 测试环境

所有性能测试数据基于以下环境：

- **服务器**: VPS 2C4G, 100Mbps 带宽
- **客户端**: MacBook Pro M1
- **网络**: 中国电信 100Mbps
- **测试日期**: 2024年11月

⚠️ **注意**: 实际性能会因网络环境、服务器配置、ISP 等因素而异，数据仅供参考。

### 数据来源

- 官方文档和规范
- 社区测试报告
- 实际部署经验
- GitHub Issues 讨论
- 安全研究论文

---

## 🚀 下一步

1. 使用这些数据创建交互式可视化页面
2. 集成到网站项目中（VitePress/Docusaurus/Next.js）
3. 添加实时数据更新功能
4. 创建数据 API 接口

---

**版本**: 1.0.0
**最后更新**: 2024-12-04
**维护者**: GFW BestPractice 项目组
