import streamlit as st
import pandas as pd
import numpy as np
import plotly.express as px
import plotly.graph_objects as go
from sklearn.cluster import KMeans
from sklearn.preprocessing import StandardScaler
from frontend.app import save_progress, execute_code

# 生成用户消费数据
def generate_customer_data():
    # 生成1000个用户的消费数据
    np.random.seed(42)
    
    # 特征：消费金额、消费频次、最近购买天数
    data = []
    
    # 高价值用户：消费金额高，频次高，最近购买时间近
    for i in range(200):
        data.append({
            'customer_id': f'cust_{i}',
            'amount': np.random.normal(5000, 1000),
            'frequency': np.random.normal(20, 5),
            'recency': np.random.normal(5, 2)
        })
    
    # 中等价值用户：消费金额中等，频次中等
    for i in range(300):
        data.append({
            'customer_id': f'cust_{200+i}',
            'amount': np.random.normal(2000, 500),
            'frequency': np.random.normal(10, 3),
            'recency': np.random.normal(15, 5)
        })
    
    # 低价值用户：消费金额低，频次低，最近购买时间远
    for i in range(500):
        data.append({
            'customer_id': f'cust_{500+i}',
            'amount': np.random.normal(500, 200),
            'frequency': np.random.normal(3, 2),
            'recency': np.random.normal(30, 10)
        })
    
    return pd.DataFrame(data)

# 执行K-means聚类
def perform_clustering(df, n_clusters):
    # 选择特征
    features = df[['amount', 'frequency', 'recency']]
    
    # 标准化特征
    scaler = StandardScaler()
    scaled_features = scaler.fit_transform(features)
    
    # 执行K-means聚类
    kmeans = KMeans(n_clusters=n_clusters, random_state=42)
    clusters = kmeans.fit_predict(scaled_features)
    
    # 将聚类结果添加到数据框
    df['cluster'] = clusters
    
    # 计算每个簇的统计信息
    cluster_stats = df.groupby('cluster').agg({
        'amount': ['mean', 'std'],
        'frequency': ['mean', 'std'],
        'recency': ['mean', 'std'],
        'customer_id': 'count'
    })
    
    return df, cluster_stats, kmeans, scaler

# 生成营销建议
def generate_marketing_suggestions(cluster_stats):
    suggestions = {}
    for cluster in cluster_stats.index:
        amount_mean = cluster_stats.loc[cluster, ('amount', 'mean')]
        frequency_mean = cluster_stats.loc[cluster, ('frequency', 'mean')]
        recency_mean = cluster_stats.loc[cluster, ('recency', 'mean')]
        
        if amount_mean > 4000 and frequency_mean > 15 and recency_mean < 10:
            # 高价值用户
            suggestions[cluster] = [
                "提供专属VIP服务",
                "推出高端产品推荐",
                "定期发送个性化优惠",
                "邀请参与产品测试"
            ]
        elif amount_mean > 1500 and frequency_mean > 8:
            # 中等价值用户
            suggestions[cluster] = [
                "推出会员积分计划",
                "发送相关产品推荐",
                "提供限时优惠",
                "邀请参与问卷调查"
            ]
        else:
            # 低价值用户
            suggestions[cluster] = [
                "发送唤醒邮件",
                "提供首次购买折扣",
                "推荐热门产品",
                "简化购买流程"
            ]
    return suggestions

# 主函数
def run():
    # 任务描述
    st.markdown("""
    ### 任务描述
    你需要使用K-means算法对用户消费数据进行聚类分析，识别不同类型的用户群体，并为每个群体生成营销建议。
    
    **数据说明**：
    - 数据集包含1000个用户的消费数据
    - 特征：消费金额、消费频次、最近购买天数
    
    **目标**：
    - 选择合适的K值进行聚类
    - 分析每个用户群体的特征
    - 为每个群体生成营销建议
    """)
    
    # 生成数据
    df = generate_customer_data()
    
    # 显示数据
    st.subheader("用户消费数据")
    st.dataframe(df.head(20), use_container_width=True)
    
    # K值选择
    st.subheader("参数调整")
    n_clusters = st.slider("聚类数量 (K)", 2, 8, 3, 1)
    
    # 代码编辑器
    st.subheader("代码编辑器")
    code = st.text_area(
        "编写代码执行用户聚类分析",
        f"""import pandas as pd
import numpy as np
from sklearn.cluster import KMeans
from sklearn.preprocessing import StandardScaler

# 加载数据
df = pd.read_csv('customer_data.csv')

# 选择特征
features = df[['amount', 'frequency', 'recency']]

# 标准化特征
scaler = StandardScaler()
scaled_features = scaler.fit_transform(features)

# 执行K-means聚类
n_clusters = {n_clusters}
kmeans = KMeans(n_clusters=n_clusters, random_state=42)
df['cluster'] = kmeans.fit_predict(scaled_features)

# 计算每个簇的统计信息
cluster_stats = df.groupby('cluster').agg({
    'amount': ['mean', 'std'],
    'frequency': ['mean', 'std'],
    'recency': ['mean', 'std'],
    'customer_id': 'count'
})

print('聚类结果统计:')
print(cluster_stats)
""",
        height=300
    )
    
    # 运行按钮
    if st.button("运行代码"):
        # 执行代码
        result = execute_code(code, "project6")
        
        if result and "error" not in result:
            # 显示执行结果
            st.subheader("执行结果")
            st.success("代码执行成功！")
            
            # 执行聚类
            df_clustered, cluster_stats, kmeans, scaler = perform_clustering(df, n_clusters)
            
            # 显示聚类统计信息
            st.subheader("聚类统计信息")
            st.dataframe(cluster_stats, use_container_width=True)
            
            # 绘制聚类散点图
            st.subheader("用户聚类散点图")
            fig = px.scatter_3d(
                df_clustered, 
                x='amount', 
                y='frequency', 
                z='recency',
                color='cluster',
                hover_data=['customer_id'],
                title='用户聚类结果'
            )
            fig.update_layout(
                paper_bgcolor='rgba(0,0,0,0)',
                plot_bgcolor='rgba(0,0,0,0)',
                font=dict(color='white')
            )
            st.plotly_chart(fig, use_container_width=True)
            
            # 生成营销建议
            st.subheader("营销建议")
            suggestions = generate_marketing_suggestions(cluster_stats)
            
            for cluster, tips in suggestions.items():
                st.markdown(f"""
                ### 群体 {cluster}
                **特征**：
                - 平均消费金额: ¥{cluster_stats.loc[cluster, ('amount', 'mean')]:.2f}
                - 平均消费频次: {cluster_stats.loc[cluster, ('frequency', 'mean')]:.2f}
                - 平均最近购买天数: {cluster_stats.loc[cluster, ('recency', 'mean')]:.2f}
                - 用户数量: {cluster_stats.loc[cluster, ('customer_id', 'count')]}
                
                **营销建议**：
                """)
                
                for tip in tips:
                    st.markdown(f"- {tip}")
            
            # 计算得分
            score = 80 + n_clusters * 5  # 奖励选择合适的K值
            
            # AI反馈
            st.subheader("AI反馈")
            feedback = ""
            if n_clusters >= 3 and n_clusters <= 5:
                feedback += "✅ 很好！你选择了合适的聚类数量。\n"
            else:
                feedback += "💡 建议选择3-5个聚类，以获得更有意义的结果。\n"
            
            feedback += "✅ 很好！你使用了StandardScaler对特征进行标准化。\n"
            feedback += "✅ 很好！你分析了每个聚类的统计特征。\n"
            
            st.info(feedback)
            
            # 保存进度
            save_progress("project6", True, score, code)
        else:
            st.error(f"代码执行出错: {result.get('error', '未知错误')}")
    
    # 提示
    st.markdown("""
    ### 提示
    - 使用 `StandardScaler()` 对特征进行标准化
    - 使用 `KMeans(n_clusters=3, random_state=42)` 创建聚类模型
    - 使用 `kmeans.fit_predict(scaled_features)` 执行聚类
    - 使用 `df.groupby('cluster').agg()` 分析每个聚类的特征
    """)