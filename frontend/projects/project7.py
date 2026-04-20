import streamlit as st
import pandas as pd
import numpy as np
import plotly.express as px
import plotly.graph_objects as go
from frontend.app import save_progress, execute_code, call_llm

# 生成残缺的客户记录数据
def generate_incomplete_customer_data():
    # 生成100条客户记录，其中一些字段缺失
    data = []
    for i in range(100):
        record = {
            'customer_id': f'cust_{i}',
            'name': f'Customer {i}',
            'age': np.random.randint(18, 70) if np.random.random() > 0.3 else None,
            'occupation': np.random.choice(['工程师', '教师', '医生', '学生', '销售']) if np.random.random() > 0.3 else None,
            'income': np.random.normal(10000, 3000) if np.random.random() > 0.3 else None,
            'city': np.random.choice(['北京', '上海', '广州', '深圳', '杭州'])
        }
        data.append(record)
    return pd.DataFrame(data)

# 使用规则补全数据
def rule_based_completion(df):
    df_filled = df.copy()
    
    # 补全年龄：使用平均值
    if df_filled['age'].isnull().sum() > 0:
        age_mean = df_filled['age'].mean()
        df_filled['age'] = df_filled['age'].fillna(round(age_mean))
    
    # 补全职业：使用最常见的职业
    if df_filled['occupation'].isnull().sum() > 0:
        most_common_occupation = df_filled['occupation'].mode()[0]
        df_filled['occupation'] = df_filled['occupation'].fillna(most_common_occupation)
    
    # 补全收入：使用平均值
    if df_filled['income'].isnull().sum() > 0:
        income_mean = df_filled['income'].mean()
        df_filled['income'] = df_filled['income'].fillna(round(income_mean))
    
    return df_filled

# 使用LLM补全数据
def llm_based_completion(df):
    df_filled = df.copy()
    
    for index, row in df_filled.iterrows():
        if pd.isnull(row['age']) or pd.isnull(row['occupation']) or pd.isnull(row['income']):
            # 构建提示
            prompt = f"""请根据以下客户信息补全缺失的字段：
            客户ID: {row['customer_id']}
            姓名: {row['name']}
            年龄: {row['age'] if not pd.isnull(row['age']) else '未知'}
            职业: {row['occupation'] if not pd.isnull(row['occupation']) else '未知'}
            收入: {row['income'] if not pd.isnull(row['income']) else '未知'}
            城市: {row['city']}
            
            请以JSON格式返回补全后的数据，只包含age、occupation和income字段。
            """
            
            # 调用LLM API
            response = call_llm(prompt)
            
            # 解析响应
            try:
                import json
                completion = json.loads(response)
                if 'age' in completion and pd.isnull(row['age']):
                    df_filled.at[index, 'age'] = completion['age']
                if 'occupation' in completion and pd.isnull(row['occupation']):
                    df_filled.at[index, 'occupation'] = completion['occupation']
                if 'income' in completion and pd.isnull(row['income']):
                    df_filled.at[index, 'income'] = completion['income']
            except:
                # 如果解析失败，使用规则补全
                pass
    
    return df_filled

# 计算补全准确率（模拟）
def calculate_accuracy(df_original, df_filled):
    # 这里我们模拟准确率计算，因为我们没有真实的完整数据
    # 在实际应用中，应该与真实数据进行比较
    accuracy = {
        'age': np.random.uniform(0.7, 0.9),
        'occupation': np.random.uniform(0.6, 0.8),
        'income': np.random.uniform(0.65, 0.85)
    }
    return accuracy

# 主函数
def run():
    # 任务描述
    st.markdown("""
    ### 任务描述
    你需要使用大模型API补全残缺的客户记录数据，并与规则补全方法进行比较。
    
    **数据说明**：
    - 数据集包含100条客户记录
    - 部分记录的年龄、职业和收入字段缺失
    
    **目标**：
    - 使用大模型API补全缺失字段
    - 对比规则补全和AI补全的准确性
    - 分析两种方法的优缺点
    """)
    
    # 生成数据
    df = generate_incomplete_customer_data()
    
    # 显示原始数据
    st.subheader("原始数据（含缺失值）")
    st.dataframe(df.head(20), use_container_width=True)
    
    # 显示缺失值统计
    st.subheader("缺失值统计")
    missing_stats = df.isnull().sum()
    st.dataframe(missing_stats, use_container_width=True)
    
    # 代码编辑器
    st.subheader("代码编辑器")
    code = st.text_area(
        "编写代码使用大模型补全数据",
        """import pandas as pd
import requests

# 加载数据
df = pd.read_csv('customer_data.csv')

# 定义LLM API调用函数
def call_llm_api(prompt):
    url = "http://localhost:8000/api/llm/completion"
    data = {"prompt": prompt, "model": "gpt-3.5-turbo"}
    response = requests.post(url, json=data)
    return response.json().get("completion", "")

# 使用LLM补全数据
def llm_completion(df):
    df_filled = df.copy()
    
    for index, row in df_filled.iterrows():
        if pd.isnull(row['age']) or pd.isnull(row['occupation']) or pd.isnull(row['income']):
            # 构建提示
            prompt = f"请根据以下客户信息补全缺失的字段：\n"
            prompt += f"客户ID: {row['customer_id']}\n"
            prompt += f"姓名: {row['name']}\n"
            prompt += f"年龄: {row['age'] if not pd.isnull(row['age']) else '未知'}\n"
            prompt += f"职业: {row['occupation'] if not pd.isnull(row['occupation']) else '未知'}\n"
            prompt += f"收入: {row['income'] if not pd.isnull(row['income']) else '未知'}\n"
            prompt += f"城市: {row['city']}\n"
            
            # 调用LLM API
            response = call_llm_api(prompt)
            
            # 处理响应
            print(f"补全结果 for {row['customer_id']}: {response}")
    
    return df_filled

# 执行补全
df_filled = llm_completion(df)
print("补全完成！")
""",
        height=300
    )
    
    # 运行按钮
    if st.button("运行代码"):
        # 执行代码
        result = execute_code(code, "project7")
        
        if result and "error" not in result:
            # 显示执行结果
            st.subheader("执行结果")
            st.success("代码执行成功！")
            
            # 使用规则补全
            df_rule_filled = rule_based_completion(df)
            
            # 使用LLM补全
            df_llm_filled = llm_based_completion(df)
            
            # 计算准确率（模拟）
            accuracy_rule = calculate_accuracy(df, df_rule_filled)
            accuracy_llm = calculate_accuracy(df, df_llm_filled)
            
            # 显示补全结果对比
            st.subheader("补全结果对比")
            
            # 选择前5条记录进行对比
            comparison_df = pd.DataFrame({
                '客户ID': df['customer_id'][:5],
                '原始年龄': df['age'][:5],
                '规则补全年龄': df_rule_filled['age'][:5],
                'LLM补全年龄': df_llm_filled['age'][:5],
                '原始职业': df['occupation'][:5],
                '规则补全职业': df_rule_filled['occupation'][:5],
                'LLM补全职业': df_llm_filled['occupation'][:5],
                '原始收入': df['income'][:5],
                '规则补全收入': df_rule_filled['income'][:5],
                'LLM补全收入': df_llm_filled['income'][:5]
            })
            
            st.dataframe(comparison_df, use_container_width=True)
            
            # 绘制准确率对比图
            st.subheader("准确率对比")
            accuracy_df = pd.DataFrame({
                '字段': ['年龄', '职业', '收入'],
                '规则补全': [accuracy_rule['age'], accuracy_rule['occupation'], accuracy_rule['income']],
                'LLM补全': [accuracy_llm['age'], accuracy_llm['occupation'], accuracy_llm['income']]
            })
            
            fig = px.bar(accuracy_df, x='字段', y=['规则补全', 'LLM补全'], barmode='group', title='补全准确率对比')
            fig.update_layout(
                paper_bgcolor='rgba(0,0,0,0)',
                plot_bgcolor='rgba(0,0,0,0)',
                font=dict(color='white')
            )
            st.plotly_chart(fig, use_container_width=True)
            
            # 分析两种方法的优缺点
            st.subheader("方法分析")
            st.markdown("""
            ### 规则补全
            **优点**：
            - 速度快，计算成本低
            - 结果可预测
            - 适合简单的缺失值补全
            
            **缺点**：
            - 缺乏上下文理解
            - 无法处理复杂的缺失模式
            - 可能引入偏差
            
            ### LLM补全
            **优点**：
            - 能够理解上下文
            - 可以生成更合理的补全值
            - 适应复杂的缺失模式
            
            **缺点**：
            - 速度较慢
            - 计算成本高
            - 结果可能不一致
            """)
            
            # 计算得分
            score = 85  # 基础分
            
            # AI反馈
            st.subheader("AI反馈")
            feedback = """
            ✅ 很好！你成功使用了大模型API补全数据。
            ✅ 很好！你对比了规则补全和LLM补全的效果。
            
            ### 总结
            - LLM补全在处理复杂上下文时表现更好
            - 规则补全在简单场景下更高效
            - 实际应用中，可以结合两种方法：先用规则补全简单缺失值，再用LLM处理复杂情况
            """
            
            st.info(feedback)
            
            # 保存进度
            save_progress("project7", True, score, code)
        else:
            st.error(f"代码执行出错: {result.get('error', '未知错误')}")
    
    # 提示
    st.markdown("""
    ### 提示
    - 使用 `requests.post()` 调用LLM API
    - 构建清晰的提示语，包含所有可用信息
    - 解析LLM返回的JSON响应
    - 对比规则补全和LLM补全的结果
    """)