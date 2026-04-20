from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
import sqlite3
import json
import pandas as pd
import numpy as np
from sklearn.datasets import fetch_california_housing
from sklearn.model_selection import train_test_split
from sklearn.linear_model import LinearRegression
from sklearn.metrics import mean_squared_error
from sklearn.feature_extraction.text import CountVectorizer
from sklearn.naive_bayes import MultinomialNB
from sklearn.cluster import KMeans
from sklearn.preprocessing import StandardScaler
import random
import time

app = FastAPI()

# 配置CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # 在生产环境中应该设置具体的域名
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# 数据库连接
def get_db():
    conn = sqlite3.connect('data.db')
    return conn

# 初始化数据库
def init_db():
    conn = get_db()
    cursor = conn.cursor()
    
    # 创建用户表
    cursor.execute('''
    CREATE TABLE IF NOT EXISTS users (
        user_id TEXT PRIMARY KEY,
        email TEXT UNIQUE,
        name TEXT,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
    ''')
    
    # 创建项目表
    cursor.execute('''
    CREATE TABLE IF NOT EXISTS projects (
        project_id TEXT PRIMARY KEY,
        name TEXT,
        description TEXT,
        difficulty TEXT
    )
    ''')
    
    # 创建进度表
    cursor.execute('''
    CREATE TABLE IF NOT EXISTS progress (
        progress_id TEXT PRIMARY KEY,
        user_id TEXT,
        project_id TEXT,
        completed BOOLEAN DEFAULT FALSE,
        score REAL DEFAULT 0,
        code TEXT,
        last_updated DATETIME DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (user_id) REFERENCES users(user_id),
        FOREIGN KEY (project_id) REFERENCES projects(project_id)
    )
    ''')
    
    # 插入初始项目数据
    projects = [
        ('project1', 'AI对话日志清洗工坊', '数据清洗项目，处理包含空值、乱码和重复的数据', 'beginner'),
        ('project2', '电商转化漏斗生成器', '聚合分析项目，计算用户行为转化率并绘制漏斗图', 'beginner'),
        ('project3', '异常值侦探游戏', '数据质量项目，使用IQR或Z-score方法检测异常值', 'intermediate'),
        ('project4', '房价预测训练营', '机器学习项目，使用回归模型预测房价', 'intermediate'),
        ('project5', '微博情感分析器', 'NLP项目，使用朴素贝叶斯模型分析情感', 'intermediate'),
        ('project6', '用户分群画像系统', '聚类项目，使用K-means对用户进行分群', 'intermediate'),
        ('project7', '大模型数据补全助手', 'LLM项目，使用大模型补全缺失数据', 'advanced'),
        ('project8', '服务器智能监控模拟器', '时间序列项目，检测服务器异常并预测', 'advanced'),
        ('project9', '购物篮推荐引擎', '关联规则项目，基于购物篮数据生成推荐', 'advanced'),
        ('project10', 'AI数据分析报告生成器', '综合项目，自动生成数据分析报告', 'advanced')
    ]
    
    cursor.executemany('''
    INSERT OR IGNORE INTO projects (project_id, name, description, difficulty) 
    VALUES (?, ?, ?, ?)
    ''', projects)
    
    conn.commit()
    conn.close()

# 初始化数据库
init_db()

# 模拟LLM API响应
def mock_llm_completion(prompt):
    # 简单的模拟响应
    responses = {
        "年龄": "25-35岁",
        "职业": "软件工程师",
        "兴趣": "数据分析、编程",
        "偏好": "科技产品、户外活动"
    }
    
    for key, value in responses.items():
        if key in prompt:
            return value
    return "根据上下文推测，可能的答案是：未知"

# API端点

@app.post("/api/progress")
async def save_progress(user_id: str, project_id: str, completed: bool, score: float, code: str):
    try:
        conn = get_db()
        cursor = conn.cursor()
        
        # 检查用户是否存在，不存在则创建
        cursor.execute('SELECT * FROM users WHERE user_id = ?', (user_id,))
        if not cursor.fetchone():
            cursor.execute('INSERT INTO users (user_id, email, name) VALUES (?, ?, ?)', 
                         (user_id, f"user_{user_id}@example.com", f"User {user_id}"))
        
        # 检查进度记录是否存在
        cursor.execute('SELECT * FROM progress WHERE user_id = ? AND project_id = ?', (user_id, project_id))
        if cursor.fetchone():
            # 更新现有记录
            cursor.execute('''
            UPDATE progress SET completed = ?, score = ?, code = ?, last_updated = CURRENT_TIMESTAMP 
            WHERE user_id = ? AND project_id = ?
            ''', (completed, score, code, user_id, project_id))
        else:
            # 创建新记录
            progress_id = f"{user_id}_{project_id}_{int(time.time())}"
            cursor.execute('''
            INSERT INTO progress (progress_id, user_id, project_id, completed, score, code) 
            VALUES (?, ?, ?, ?, ?, ?)
            ''', (progress_id, user_id, project_id, completed, score, code))
        
        conn.commit()
        conn.close()
        return {"status": "success", "message": "Progress saved"}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/api/progress/{user_id}")
async def get_progress(user_id: str):
    try:
        conn = get_db()
        cursor = conn.cursor()
        
        cursor.execute('''
        SELECT project_id, completed, score, last_updated 
        FROM progress 
        WHERE user_id = ?
        ''', (user_id,))
        
        projects = []
        for row in cursor.fetchall():
            projects.append({
                "project_id": row[0],
                "completed": row[1],
                "score": row[2],
                "last_updated": row[3]
            })
        
        conn.close()
        return {"projects": projects}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/api/execute")
async def execute_code(code: str, project_id: str):
    try:
        # 安全执行用户代码
        # 注意：在生产环境中，应该使用更严格的安全措施
        local_vars = {}
        exec(code, globals(), local_vars)
        
        # 生成模拟评分和反馈
        score = random.uniform(70, 100)
        feedback = "代码执行成功！使用了有效的Pandas操作。"
        
        return {"output": "Code executed successfully", "error": None, "score": score, "feedback": feedback}
    except Exception as e:
        return {"output": None, "error": str(e), "score": 0, "feedback": "代码执行出错，请检查语法。"}

@app.post("/api/llm/completion")
async def llm_completion(prompt: str, model: str = "gpt-3.5-turbo"):
    try:
        completion = mock_llm_completion(prompt)
        return {"completion": completion}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

# 健康检查
@app.get("/")
async def root():
    return {"message": "AI Data Camp API is running"}