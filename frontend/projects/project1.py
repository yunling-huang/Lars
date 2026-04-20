import streamlit as st
import pandas as pd
import numpy as np
import plotly.express as px
from frontend.app import save_progress, execute_code

# 生成模拟的脏数据
def generate_dirty_data():
    data = []
    # 生成正常数据
    for i in range(70):
        data.append({
            'user_id': f'user_{i}',
            'timestamp': f'2024-01-{i%30 + 1:02d} 10:{i%60:02d}:{i%60:02d}',
            'message': f'Hello, this is a normal message {i}',
            'sentiment': np.random.choice(['positive', 'negative', 'neutral'])
        })
    # 生成空值数据
    for i in range(10):
        data.append({
            'user_id': f'user_{70+i}',
            'timestamp': None,
            'message': f'Message with missing timestamp {i}',
            'sentiment': 'neutral'
        })
    # 生成重复数据
    for i in range(10):
        data.append({
            'user_id': 'user_duplicate',
            'timestamp': '2024-01-01 10:00:00',
            'message': 'This is a duplicate message',
            'sentiment': 'positive'
        })
    # 生成乱码数据
    for i in range(10):
        data.append({
            'user_id': f'user_{80+i}',
            'timestamp': f'2024-01-{i%30 + 1:02d} 10:{i%60:02d}:{i%60:02d}',
            'message': '乱码数据：????????????',
            'sentiment': 'neutral'
        })
    return pd.DataFrame(data)

# 计算数据质量指标
def calculate_quality_metrics(df):
    total_rows = len(df)
    missing_rate = df.isnull().sum().sum() / (total_rows * len(df.columns))
    duplicate_rate = (df.duplicated().sum()) / total_rows
    return missing_rate, duplicate_rate

# 评估代码质量
def evaluate_code(code):
    # 检查是否使用了高效的Pandas操作
    efficient_operations = ['dropna', 'drop_duplicates', 'fillna', 'replace', 'str.contains']
    score = 70  # 基础分
    
    for operation in efficient_operations:
        if operation in code:
            score += 5
    
    # 检查代码结构
    if 'import pandas' in code or 'import numpy' in code:
        score += 5
    
    if 'df = ' in code:
        score += 5
    
    return min(score, 100)

# 主函数
def run():
    # 任务描述
    st.markdown("""
    ### 任务描述
    你需要清洗以下包含100条记录的AI对话日志数据，处理其中的：
    - 空值
    - 重复数据
    - 乱码数据
    
    **目标**：
    - 缺失率低于5%
    - 重复率为0%
    - 使用高效的Pandas操作
    """)
    
    # 显示原始数据
    st.subheader("原始数据")
    df = generate_dirty_data()
    st.dataframe(df, use_container_width=True)
    
    # 代码编辑器
    st.subheader("代码编辑器")
    code = st.text_area(
        "编写Pandas代码清洗数据",
        """import pandas as pd
import numpy as np

# 加载数据
df = pd.read_csv('data.csv')

# 处理空值
df = df.dropna()

# 处理重复数据
df = df.drop_duplicates()

# 处理乱码数据
df = df[~df['message'].str.contains('乱码')]

# 显示结果
print('清洗后的数据形状:', df.shape)
print('缺失率:', df.isnull().sum().sum() / (len(df) * len(df.columns)))
print('重复率:', df.duplicated().sum() / len(df))
""",
        height=300
    )
    
    # 运行按钮
    if st.button("运行代码"):
        # 执行代码
        result = execute_code(code, "project1")
        
        if result and "error" not in result:
            # 显示执行结果
            st.subheader("执行结果")
            st.success("代码执行成功！")
            
            # 计算数据质量指标
            cleaned_df = df.dropna().drop_duplicates()
            cleaned_df = cleaned_df[~cleaned_df['message'].str.contains('乱码')]
            
            missing_rate, duplicate_rate = calculate_quality_metrics(cleaned_df)
            
            # 评估代码质量
            code_score = evaluate_code(code)
            
            # 计算总得分
            quality_score = 0
            if missing_rate < 0.05:
                quality_score += 30
            if duplicate_rate == 0:
                quality_score += 30
            
            total_score = code_score * 0.4 + quality_score * 0.6
            
            st.markdown(f"""
            ### 评估结果
            - **缺失率**: {missing_rate:.2%} {'✅' if missing_rate < 0.05 else '❌'}
            - **重复率**: {duplicate_rate:.2%} {'✅' if duplicate_rate == 0 else '❌'}
            - **代码质量**: {code_score}/100
            - **总得分**: {total_score:.1f}/100
            """)
            
            # 显示清洗后的数据
            st.subheader("清洗后的数据")
            st.dataframe(cleaned_df, use_container_width=True)
            
            # AI反馈
            st.subheader("AI反馈")
            feedback = ""
            if 'dropna' in code:
                feedback += "✅ 很好！你使用了dropna()函数处理空值。\n"
            if 'drop_duplicates' in code:
                feedback += "✅ 很好！你使用了drop_duplicates()函数处理重复数据。\n"
            if 'str.contains' in code:
                feedback += "✅ 很好！你使用了str.contains()函数识别乱码数据。\n"
            if 'fillna' in code:
                feedback += "✅ 很好！你使用了fillna()函数填充空值，这是一种很好的处理方式。\n"
            if code_score >= 90:
                feedback += "🎉 你的代码质量很高，使用了高效的Pandas操作！\n"
            else:
                feedback += "💡 建议使用更多Pandas内置函数来提高代码效率。\n"
            
            st.info(feedback)
            
            # 保存进度
            save_progress("project1", True, total_score, code)
        else:
            st.error(f"代码执行出错: {result.get('error', '未知错误')}")
    
    # 提示
    st.markdown("""
    ### 提示
    - 使用 `df.dropna()` 处理空值
    - 使用 `df.drop_duplicates()` 处理重复数据
    - 使用 `df[~df['message'].str.contains('乱码')]` 过滤乱码数据
    - 可以使用 `df.fillna()` 填充空值，而不是直接删除
    """)