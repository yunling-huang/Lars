# AI时代Python数据分析训练营

一个基于Streamlit和FastAPI的交互式数据分析训练平台，包含10个实用的数据分析项目。

## 项目特点

- **10个交互式训练项目**：从数据清洗到机器学习，覆盖数据分析的核心技能
- **实时反馈**：AI分析你的代码并提供建议
- **进度跟踪**：记录你的学习历程和得分
- **实战导向**：解决真实业务问题
- **无需安装**：基于浏览器的编程环境
- **科技感设计**：深色主题，适合代码阅读和数据可视化

## 技术栈

- **前端**：Streamlit 1.30.0
- **后端**：FastAPI 0.104.0
- **数据处理**：Pandas, NumPy
- **机器学习**：Scikit-learn
- **可视化**：Plotly, Matplotlib, Seaborn
- **数据库**：SQLite
- **部署**：Docker

## 训练项目

1. **AI对话日志清洗工坊** - 数据清洗项目
2. **电商转化漏斗生成器** - 聚合分析项目
3. **异常值侦探游戏** - 数据质量项目
4. **房价预测训练营** - 机器学习项目
5. **微博情感分析器** - NLP项目
6. **用户分群画像系统** - 聚类项目
7. **大模型数据补全助手** - LLM项目
8. **服务器智能监控模拟器** - 时间序列项目
9. **购物篮推荐引擎** - 关联规则项目
10. **AI数据分析报告生成器** - 综合项目

## 快速开始

### 方法一：本地运行

1. **克隆项目**
   ```bash
   git clone https://github.com/yourusername/ai-data-camp.git
   cd ai-data-camp
   ```

2. **安装依赖**
   ```bash
   pip install -r requirements.txt
   ```

3. **启动服务**
   ```bash
   bash start.sh
   ```

4. **访问应用**
   - 前端：http://localhost:8501
   - 后端API：http://localhost:8000

### 方法二：Docker部署

1. **构建镜像**
   ```bash
   docker build -t ai-data-camp .
   ```

2. **运行容器**
   ```bash
   docker run -p 8000:8000 -p 8501:8501 ai-data-camp
   ```

## 项目结构

```
ai-data-camp/
├── backend/          # FastAPI后端
│   └── main.py       # 后端API主文件
├── frontend/         # Streamlit前端
│   ├── app.py        # 前端主文件
│   └── projects/     # 10个训练项目
├── data/             # 数据文件
├── config/           # 配置文件
├── requirements.txt  # 依赖包
├── start.sh          # 启动脚本
└── Dockerfile        # Docker配置
```

## 功能说明

### 每个项目包含：
- **任务描述**：详细的项目说明和目标
- **代码编辑器**：交互式Python代码编辑器
- **运行按钮**：执行代码并显示结果
- **结果展示**：数据可视化和分析结果
- **AI反馈**：代码分析和改进建议
- **进度保存**：自动保存学习进度和得分

### 数据安全
- 用户代码在安全沙箱中执行
- 所有数据都是模拟生成的，不包含真实敏感信息
- 本地SQLite数据库存储用户进度

## 贡献

欢迎提交Issue和Pull Request来改进这个项目！

## 许可证

MIT License