import streamlit as st
import pandas as pd
import numpy as np
import plotly.express as px
import plotly.graph_objects as go
import requests
import json
import time
import hashlib

# 设置页面配置
st.set_page_config(
    page_title="AI时代Python数据分析训练营",
    page_icon="🤖",
    layout="wide",
    initial_sidebar_state="expanded"
)

# 深色主题配置
st.markdown("""
<style>
    .reportview-container {
        background: #1a1a1a;
        color: #ffffff;
    }
    .sidebar .sidebar-content {
        background: #2d2d2d;
    }
    .Widget {
        color: #ffffff;
    }
    .stButton>button {
        background-color: #3B82F6;
        color: white;
    }
    .stTextInput>div>div>input {
        background-color: #3d3d3d;
        color: white;
    }
    .stCodeBlock {
        background-color: #2d2d2d;
    }
    .stSelectbox>div>div>select {
        background-color: #3d3d3d;
        color: white;
    }
    .stSlider>div>div>div>div {
        background-color: #3B82F6;
    }
</style>
""", unsafe_allow_html=True)

# 生成用户ID
def get_user_id():
    if 'user_id' not in st.session_state:
        # 基于时间戳和随机数生成用户ID
        user_id = hashlib.md5(str(time.time() + np.random.rand()).encode()).hexdigest()
        st.session_state['user_id'] = user_id
    return st.session_state['user_id']

# API调用函数
def call_api(endpoint, data=None, method="POST"):
    try:
        url = f"http://localhost:8000{endpoint}"
        if method == "POST":
            response = requests.post(url, json=data)
        else:
            response = requests.get(url)
        return response.json()
    except Exception as e:
        st.error(f"API调用失败: {str(e)}")
        return None

# 保存进度
def save_progress(project_id, completed, score, code):
    user_id = get_user_id()
    data = {
        "user_id": user_id,
        "project_id": project_id,
        "completed": completed,
        "score": score,
        "code": code
    }
    return call_api("/api/progress", data)

# 获取进度
def get_progress():
    user_id = get_user_id()
    return call_api(f"/api/progress/{user_id}", method="GET")

# 执行代码
def execute_code(code, project_id):
    data = {
        "code": code,
        "project_id": project_id
    }
    return call_api("/api/execute", data)

# 调用LLM API
def call_llm(prompt):
    data = {
        "prompt": prompt,
        "model": "gpt-3.5-turbo"
    }
    result = call_api("/api/llm/completion", data)
    if result:
        return result.get("completion", "")
    return ""

# 导航栏
st.sidebar.title("AI数据分析训练营")

# 项目列表
projects = [
    {"id": "project1", "name": "AI对话日志清洗工坊", "icon": "🧹"},
    {"id": "project2", "name": "电商转化漏斗生成器", "icon": "📊"},
    {"id": "project3", "name": "异常值侦探游戏", "icon": "🔍"},
    {"id": "project4", "name": "房价预测训练营", "icon": "🏠"},
    {"id": "project5", "name": "微博情感分析器", "icon": "💬"},
    {"id": "project6", "name": "用户分群画像系统", "icon": "👥"},
    {"id": "project7", "name": "大模型数据补全助手", "icon": "🤖"},
    {"id": "project8", "name": "服务器智能监控模拟器", "icon": "🖥️"},
    {"id": "project9", "name": "购物篮推荐引擎", "icon": "🛒"},
    {"id": "project10", "name": "AI数据分析报告生成器", "icon": "📈"},
]

# 获取用户进度
progress_data = get_progress()
completed_projects = set()
if progress_data and "projects" in progress_data:
    for project in progress_data["projects"]:
        if project["completed"]:
            completed_projects.add(project["project_id"])

# 导航菜单
st.sidebar.subheader("训练项目")
for project in projects:
    status = "✅" if project["id"] in completed_projects else ""
    if st.sidebar.button(f"{project['icon']} {project['name']} {status}", key=project["id"]):
        st.session_state['current_project'] = project["id"]
        st.experimental_rerun()

# 进度页面
if st.sidebar.button("📋 学习进度", key="progress"):
    st.session_state['current_project'] = "progress"
    st.experimental_rerun()

# 主页
if 'current_project' not in st.session_state:
    st.session_state['current_project'] = "home"

# 主页内容
if st.session_state['current_project'] == "home":
    st.title("🤖 AI时代Python数据分析训练营")
    st.subheader("通过实践项目掌握数据分析技能")
    
    # 英雄区域
    col1, col2 = st.columns(2)
    with col1:
        st.markdown("""
        ### 为什么选择我们的训练营？
        - **10个交互式项目**：从数据清洗到机器学习
        - **实时反馈**：AI分析你的代码并提供建议
        - **进度跟踪**：记录你的学习历程
        - **实战导向**：解决真实业务问题
        - **无需安装**：基于浏览器的编程环境
        """)
        
        if st.button("开始学习"):
            st.session_state['current_project'] = "project1"
            st.experimental_rerun()
    
    with col2:
        # 项目完成情况统计
        total_projects = len(projects)
        completed_count = len(completed_projects)
        progress_percent = (completed_count / total_projects) * 100 if total_projects > 0 else 0
        
        st.markdown(f"""
        ### 学习进度
        - 总项目数：{total_projects}
        - 已完成：{completed_count}
        - 完成率：{progress_percent:.1f}%
        """)
        
        # 进度条
        st.progress(progress_percent / 100)
        
        # 技能雷达图
        skills = {
            "数据清洗": 0,
            "数据分析": 0,
            "数据可视化": 0,
            "机器学习": 0,
            "NLP": 0,
            "时间序列": 0
        }
        
        # 根据完成的项目更新技能水平
        skill_mapping = {
            "project1": ["数据清洗"],
            "project2": ["数据分析", "数据可视化"],
            "project3": ["数据质量", "数据分析"],
            "project4": ["机器学习"],
            "project5": ["NLP", "机器学习"],
            "project6": ["聚类", "数据分析"],
            "project7": ["LLM", "数据处理"],
            "project8": ["时间序列", "异常检测"],
            "project9": ["关联规则", "推荐系统"],
            "project10": ["综合分析", "报告生成"]
        }
        
        for project_id in completed_projects:
            if project_id in skill_mapping:
                for skill in skill_mapping[project_id]:
                    if skill in skills:
                        skills[skill] = min(100, skills[skill] + 20)
        
        # 创建雷达图
        if skills:
            fig = go.Figure()
            fig.add_trace(go.Scatterpolar(
                r=list(skills.values()),
                theta=list(skills.keys()),
                fill='toself',
                name='技能水平'
            ))
            fig.update_layout(
                polar=dict(
                    radialaxis=dict(visible=True, range=[0, 100])
                ),
                showlegend=False,
                paper_bgcolor='rgba(0,0,0,0)',
                plot_bgcolor='rgba(0,0,0,0)',
                font=dict(color='white')
            )
            st.plotly_chart(fig, use_container_width=True)

# 进度页面
elif st.session_state['current_project'] == "progress":
    st.title("📋 学习进度")
    
    if progress_data and "projects" in progress_data:
        # 按项目ID排序
        sorted_projects = sorted(progress_data["projects"], key=lambda x: x["project_id"])
        
        # 创建进度表格
        progress_df = pd.DataFrame(sorted_projects)
        
        # 添加项目名称
        project_names = {
            "project1": "AI对话日志清洗工坊",
            "project2": "电商转化漏斗生成器",
            "project3": "异常值侦探游戏",
            "project4": "房价预测训练营",
            "project5": "微博情感分析器",
            "project6": "用户分群画像系统",
            "project7": "大模型数据补全助手",
            "project8": "服务器智能监控模拟器",
            "project9": "购物篮推荐引擎",
            "project10": "AI数据分析报告生成器"
        }
        
        progress_df["项目名称"] = progress_df["project_id"].map(project_names)
        
        # 重新排列列
        if "项目名称" in progress_df.columns:
            progress_df = progress_df[["项目名称", "completed", "score", "last_updated"]]
            progress_df = progress_df.rename(columns={"completed": "是否完成", "score": "得分", "last_updated": "最后更新"})
        
        st.dataframe(progress_df, use_container_width=True)
        
        # 完成率统计
        total = len(progress_df)
        completed = len(progress_df[progress_df["是否完成"] == True]) if "是否完成" in progress_df.columns else 0
        completion_rate = (completed / total) * 100 if total > 0 else 0
        
        st.markdown(f"""
        ### 统计信息
        - 总项目数：{total}
        - 已完成：{completed}
        - 完成率：{completion_rate:.1f}%
        """)
    else:
        st.info("你还没有开始任何项目，点击左侧菜单开始学习吧！")

# 项目页面
else:
    project_id = st.session_state['current_project']
    project_info = next((p for p in projects if p["id"] == project_id), None)
    
    if project_info:
        st.title(f"{project_info['icon']} {project_info['name']}")
        
        # 导入对应项目的模块
        try:
            if project_id == "project1":
                from projects import project1
                project1.run()
            elif project_id == "project2":
                from projects import project2
                project2.run()
            elif project_id == "project3":
                from projects import project3
                project3.run()
            elif project_id == "project4":
                from projects import project4
                project4.run()
            elif project_id == "project5":
                from projects import project5
                project5.run()
            elif project_id == "project6":
                from projects import project6
                project6.run()
            elif project_id == "project7":
                from projects import project7
                project7.run()
            elif project_id == "project8":
                from projects import project8
                project8.run()
            elif project_id == "project9":
                from projects import project9
                project9.run()
            elif project_id == "project10":
                from projects import project10
                project10.run()
        except ImportError:
            st.error(f"项目模块 {project_id} 尚未实现")
    else:
        st.error("项目不存在")