import streamlit as st
import pandas as pd
import numpy as np
import plotly.express as px
import plotly.graph_objects as go
from frontend.app import save_progress, execute_code

# 生成模拟的服务器CPU数据
def generate_server_data():
    # 生成24小时的CPU使用率数据，每5分钟一个数据点
    hours = 24
    minutes_per_hour = 60
    interval = 5
    total_points = (hours * minutes_per_hour) // interval
    
    # 生成时间戳
    timestamps = pd.date_range('2024-01-01 00:00:00', periods=total_points, freq=f'{interval}T')
    
    # 生成基础CPU使用率（正常波动）
    base_cpu = 30 + 10 * np.sin(np.arange(total_points) * 2 * np.pi / 288)  # 24小时周期
    noise = np.random.normal(0, 5, total_points)
    cpu_usage = base_cpu + noise
    
    # 添加异常点
    anomaly_indices = [
        120,  # 10:00 AM
        180,  # 15:00 PM
        210,  # 17:30 PM
        240   # 20:00 PM
    ]
    
    for idx in anomaly_indices:
        # 添加CPU突增
        cpu_usage[idx:idx+3] = 80 + np.random.normal(0, 5, 3)
    
    return pd.DataFrame({
        'timestamp': timestamps,
        'cpu_usage': cpu_usage
    }), anomaly_indices

# 检测异常值（使用移动平均和标准差）
def detect_anomalies(df, window=5, threshold=3):
    # 计算移动平均和标准差
    df['moving_avg'] = df['cpu_usage'].rolling(window=window).mean()
    df['moving_std'] = df['cpu_usage'].rolling(window=window).std()
    
    # 计算Z-score
    df['z_score'] = np.abs((df['cpu_usage'] - df['moving_avg']) / df['moving_std'])
    
    # 标记异常点
    df['anomaly'] = df['z_score'] > threshold
    
    return df

# 简单的时间序列预测（使用移动平均）
def predict_next_value(df, window=5):
    # 使用最近的window个值的平均值作为预测
    last_values = df['cpu_usage'].tail(window)
    prediction = last_values.mean()
    return prediction

# 主函数
def run():
    # 任务描述
    st.markdown("""
    ### 任务描述
    你需要监控服务器的CPU使用率，检测异常并预测未来的值。
    
    **数据说明**：
    - 数据集包含24小时的CPU使用率数据，每5分钟一个数据点
    - 数据中包含一些异常的CPU突增
    
    **目标**：
    - 编写代码检测异常值
    - 标记异常点
    - 预测下一个CPU使用率值
    """)
    
    # 生成数据
    df, true_anomalies = generate_server_data()
    
    # 显示数据
    st.subheader("服务器CPU使用率数据")
    st.dataframe(df.head(20), use_container_width=True)
    
    # 绘制原始数据图表
    st.subheader("CPU使用率趋势")
    fig = px.line(df, x='timestamp', y='cpu_usage', title='CPU使用率趋势')
    fig.update_layout(
        paper_bgcolor='rgba(0,0,0,0)',
        plot_bgcolor='rgba(0,0,0,0)',
        font=dict(color='white')
    )
    st.plotly_chart(fig, use_container_width=True)
    
    # 代码编辑器
    st.subheader("代码编辑器")
    code = st.text_area(
        "编写代码检测异常并预测CPU使用率",
        """import pandas as pd
import numpy as np

# 加载数据
df = pd.read_csv('server_data.csv')
df['timestamp'] = pd.to_datetime(df['timestamp'])

# 检测异常值
def detect_anomalies(df, window=5, threshold=3):
    # 计算移动平均和标准差
    df['moving_avg'] = df['cpu_usage'].rolling(window=window).mean()
    df['moving_std'] = df['cpu_usage'].rolling(window=window).std()
    
    # 计算Z-score
    df['z_score'] = np.abs((df['cpu_usage'] - df['moving_avg']) / df['moving_std'])
    
    # 标记异常点
    df['anomaly'] = df['z_score'] > threshold
    
    return df

# 预测下一个值
def predict_next_value(df, window=5):
    last_values = df['cpu_usage'].tail(window)
    prediction = last_values.mean()
    return prediction

# 执行异常检测
df = detect_anomalies(df)

# 预测下一个值
next_prediction = predict_next_value(df)

print('检测到的异常点数量:', df['anomaly'].sum())
print('预测的下一个CPU使用率:', next_prediction)
""",
        height=300
    )
    
    # 运行按钮
    if st.button("运行代码"):
        # 执行代码
        result = execute_code(code, "project8")
        
        if result and "error" not in result:
            # 显示执行结果
            st.subheader("执行结果")
            st.success("代码执行成功！")
            
            # 检测异常
            df_with_anomalies = detect_anomalies(df)
            
            # 预测下一个值
            next_prediction = predict_next_value(df_with_anomalies)
            
            # 显示异常检测结果
            st.subheader("异常检测结果")
            anomaly_count = df_with_anomalies['anomaly'].sum()
            st.metric("检测到的异常点数量", anomaly_count)
            
            # 绘制异常检测图表
            st.subheader("异常检测可视化")
            fig = px.line(df_with_anomalies, x='timestamp', y='cpu_usage', title='CPU使用率与异常检测')
            
            # 标记异常点
            anomalies = df_with_anomalies[df_with_anomalies['anomaly']]
            fig.add_trace(go.Scatter(
                x=anomalies['timestamp'],
                y=anomalies['cpu_usage'],
                mode='markers',
                marker=dict(color='red', size=8),
                name='异常点'
            ))
            
            # 添加移动平均线
            fig.add_trace(go.Scatter(
                x=df_with_anomalies['timestamp'],
                y=df_with_anomalies['moving_avg'],
                mode='lines',
                line=dict(color='green', dash='dash'),
                name='移动平均'
            ))
            
            fig.update_layout(
                paper_bgcolor='rgba(0,0,0,0)',
                plot_bgcolor='rgba(0,0,0,0)',
                font=dict(color='white')
            )
            st.plotly_chart(fig, use_container_width=True)
            
            # 显示预测结果
            st.subheader("预测结果")
            st.metric("预测的下一个CPU使用率", f"{next_prediction:.2f}%")
            
            # 分析异常点
            st.subheader("异常点分析")
            if anomaly_count > 0:
                st.dataframe(df_with_anomalies[df_with_anomalies['anomaly']][['timestamp', 'cpu_usage']], use_container_width=True)
            else:
                st.info("未检测到异常点")
            
            # 计算得分
            # 基于检测到的异常点数量和预测的合理性
            score = 80
            if anomaly_count >= 3:
                score += 10
            if 20 <= next_prediction <= 40:
                score += 10
            
            # AI反馈
            st.subheader("AI反馈")
            feedback = """
            ✅ 很好！你成功实现了异常检测和预测功能。
            
            ### 分析
            - 你使用了移动平均和Z-score方法检测异常
            - 你使用了移动平均方法预测未来值
            - 检测到的异常点数量: {anomaly_count}
            - 预测的下一个CPU使用率: {next_prediction:.2f}%
            
            ### 建议
            - 可以尝试使用更复杂的异常检测算法，如孤立森林或LSTM
            - 可以考虑使用ARIMA或Prophet等时间序列预测模型
            - 可以设置自动告警机制，当检测到异常时发送通知
            """.format(anomaly_count=anomaly_count, next_prediction=next_prediction)
            
            st.info(feedback)
            
            # 保存进度
            save_progress("project8", True, score, code)
        else:
            st.error(f"代码执行出错: {result.get('error', '未知错误')}")
    
    # 提示
    st.markdown("""
    ### 提示
    - 使用 `df['cpu_usage'].rolling(window=5).mean()` 计算移动平均
    - 使用 `df['cpu_usage'].rolling(window=5).std()` 计算移动标准差
    - 使用 Z-score 方法检测异常：`z_score = np.abs((cpu_usage - moving_avg) / moving_std)`
    - 使用最近的几个值的平均值预测下一个值
    """)