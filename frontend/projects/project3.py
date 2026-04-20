import streamlit as st
import pandas as pd
import numpy as np
import plotly.express as px
import plotly.graph_objects as go
from frontend.app import save_progress, execute_code

# 生成带异常值的销售额数据
def generate_sales_data():
    # 生成正常的时间序列数据
    dates = pd.date_range('2024-01-01', '2024-01-30')
    # 基础趋势 + 季节性 + 噪声
    base = np.linspace(1000, 1500, len(dates))
    seasonal = 100 * np.sin(np.arange(len(dates)) * 2 * np.pi / 7)
    noise = np.random.normal(0, 50, len(dates))
    sales = base + seasonal + noise
    
    # 添加5个异常点
    anomaly_indices = [5, 10, 15, 20, 25]
    anomalies = [3000, 500, 2800, 600, 2900]
    
    for i, idx in enumerate(anomaly_indices):
        sales[idx] = anomalies[i]
    
    return pd.DataFrame({
        'date': dates,
        'sales': sales
    }), anomaly_indices

# 使用IQR方法检测异常值
def detect_anomalies_iqr(df, column='sales'):
    Q1 = df[column].quantile(0.25)
    Q3 = df[column].quantile(0.75)
    IQR = Q3 - Q1
    lower_bound = Q1 - 1.5 * IQR
    upper_bound = Q3 + 1.5 * IQR
    
    anomalies = df[(df[column] < lower_bound) | (df[column] > upper_bound)]
    return anomalies.index.tolist()

# 使用Z-score方法检测异常值
def detect_anomalies_zscore(df, column='sales', threshold=3):
    mean = df[column].mean()
    std = df[column].std()
    z_scores = np.abs((df[column] - mean) / std)
    
    anomalies = df[z_scores > threshold]
    return anomalies.index.tolist()

# 计算得分
def calculate_score(detected_anomalies, true_anomalies):
    # 正确检测到的异常点
    true_positives = len(set(detected_anomalies) & set(true_anomalies))
    # 误报的异常点
    false_positives = len(set(detected_anomalies) - set(true_anomalies))
    # 漏报的异常点
    false_negatives = len(set(true_anomalies) - set(detected_anomalies))
    
    # 计分规则：正确检测得20分，误报扣5分，漏报扣10分
    score = true_positives * 20 - false_positives * 5 - false_negatives * 10
    return max(score, 0), true_positives, false_positives, false_negatives

# 主函数
def run():
    # 任务描述
    st.markdown("""
    ### 任务描述
    你需要从以下销售额数据中找出隐藏的5个异常点。
    
    **异常点定义**：与正常数据分布有显著差异的值
    
    **检测方法**：
    - IQR方法：基于四分位数范围
    - Z-score方法：基于标准差
    
    **计分规则**：
    - 正确检测到一个异常点：+20分
    - 误报一个异常点：-5分
    - 漏报一个异常点：-10分
    """)
    
    # 生成数据
    df, true_anomalies = generate_sales_data()
    
    # 显示数据和图表
    st.subheader("销售额数据")
    st.dataframe(df, use_container_width=True)
    
    st.subheader("销售额趋势图")
    fig = px.line(df, x='date', y='sales', title='销售额趋势')
    fig.update_layout(
        paper_bgcolor='rgba(0,0,0,0)',
        plot_bgcolor='rgba(0,0,0,0)',
        font=dict(color='white')
    )
    st.plotly_chart(fig, use_container_width=True)
    
    # 代码编辑器
    st.subheader("代码编辑器")
    code = st.text_area(
        "编写代码检测异常值",
        """import pandas as pd
import numpy as np

# 加载数据
df = pd.read_csv('sales_data.csv')

# 使用IQR方法检测异常值
def detect_anomalies_iqr(df, column='sales'):
    Q1 = df[column].quantile(0.25)
    Q3 = df[column].quantile(0.75)
    IQR = Q3 - Q1
    lower_bound = Q1 - 1.5 * IQR
    upper_bound = Q3 + 1.5 * IQR
    
    anomalies = df[(df[column] < lower_bound) | (df[column] > upper_bound)]
    return anomalies.index.tolist()

# 使用Z-score方法检测异常值
def detect_anomalies_zscore(df, column='sales', threshold=3):
    mean = df[column].mean()
    std = df[column].std()
    z_scores = np.abs((df[column] - mean) / std)
    
    anomalies = df[z_scores > threshold]
    return anomalies.index.tolist()

# 检测异常值
anomalies_iqr = detect_anomalies_iqr(df)
anomalies_zscore = detect_anomalies_zscore(df)

print('IQR方法检测到的异常点索引:', anomalies_iqr)
print('Z-score方法检测到的异常点索引:', anomalies_zscore)

# 选择一种方法的结果
final_anomalies = anomalies_iqr  # 或 anomalies_zscore
print('最终检测结果:', final_anomalies)
""",
        height=300
    )
    
    # 运行按钮
    if st.button("运行代码"):
        # 执行代码
        result = execute_code(code, "project3")
        
        if result and "error" not in result:
            # 显示执行结果
            st.subheader("执行结果")
            st.success("代码执行成功！")
            
            # 检测异常值（使用IQR方法作为默认）
            detected_anomalies = detect_anomalies_iqr(df)
            
            # 计算得分
            score, true_positives, false_positives, false_negatives = calculate_score(detected_anomalies, true_anomalies)
            
            # 显示检测结果
            st.markdown(f"""
            ### 检测结果
            - **正确检测**: {true_positives}/5
            - **误报**: {false_positives}
            - **漏报**: {false_negatives}
            - **得分**: {score}/100
            """)
            
            # 高亮显示异常点
            st.subheader("异常点标记")
            df['anomaly'] = False
            df.loc[detected_anomalies, 'anomaly'] = True
            
            fig = px.scatter(df, x='date', y='sales', color='anomaly', 
                           color_discrete_map={False: 'blue', True: 'red'}, 
                           title='异常值检测结果')
            fig.update_layout(
                paper_bgcolor='rgba(0,0,0,0)',
                plot_bgcolor='rgba(0,0,0,0)',
                font=dict(color='white')
            )
            st.plotly_chart(fig, use_container_width=True)
            
            # 显示真实异常点位置
            st.subheader("真实异常点位置")
            st.markdown(f"真实异常点索引: {true_anomalies}")
            
            # AI反馈
            st.subheader("AI反馈")
            feedback = ""
            if true_positives == 5 and false_positives == 0:
                feedback += "🎉 完美！你检测到了所有异常点，没有误报。\n"
            elif true_positives >= 3:
                feedback += "✅ 不错！你检测到了大部分异常点。\n"
            else:
                feedback += "💡 继续努力，尝试调整检测参数。\n"
            
            if 'IQR' in code:
                feedback += "✅ 很好！你使用了IQR方法检测异常值。\n"
            if 'Z-score' in code:
                feedback += "✅ 很好！你使用了Z-score方法检测异常值。\n"
            
            st.info(feedback)
            
            # 保存进度
            save_progress("project3", True, score, code)
        else:
            st.error(f"代码执行出错: {result.get('error', '未知错误')}")
    
    # 提示
    st.markdown("""
    ### 提示
    - IQR方法：`Q1 = df['sales'].quantile(0.25)`, `Q3 = df['sales'].quantile(0.75)`, `IQR = Q3 - Q1`
    - Z-score方法：`z_scores = np.abs((df['sales'] - df['sales'].mean()) / df['sales'].std())`
    - 异常值定义：IQR方法中超出 `Q1 - 1.5*IQR` 和 `Q3 + 1.5*IQR` 的值
    - 异常值定义：Z-score方法中 `z_scores > 3` 的值
    """)