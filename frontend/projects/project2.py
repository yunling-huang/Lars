import streamlit as st
import pandas as pd
import numpy as np
import plotly.express as px
import plotly.graph_objects as go
from frontend.app import save_progress, execute_code

# 生成模拟的用户行为数据
def generate_user_behavior_data():
    data = []
    # 生成1000个用户的行为数据
    for user_id in range(1000):
        # 浏览行为
        data.append({
            'user_id': f'user_{user_id}',
            'event': 'browse',
            'timestamp': f'2024-01-01 10:{user_id%60:02d}:{user_id%60:02d}'
        })
        # 30%的用户会加购
        if np.random.random() < 0.3:
            data.append({
                'user_id': f'user_{user_id}',
                'event': 'add_to_cart',
                'timestamp': f'2024-01-01 10:{(user_id+10)%60:02d}:{(user_id+10)%60:02d}'
            })
            # 50%的加购用户会支付
            if np.random.random() < 0.5:
                data.append({
                    'user_id': f'user_{user_id}',
                    'event': 'purchase',
                    'timestamp': f'2024-01-01 10:{(user_id+20)%60:02d}:{(user_id+20)%60:02d}'
                })
    return pd.DataFrame(data)

# 计算转化率
def calculate_conversion_rate(df):
    # 统计各阶段用户数
    event_counts = df['event'].value_counts()
    
    # 定义转化阶段顺序
    stages = ['browse', 'add_to_cart', 'purchase']
    
    # 确保所有阶段都有值
    counts = []
    for stage in stages:
        counts.append(event_counts.get(stage, 0))
    
    # 计算转化率
    conversion_rates = []
    for i in range(1, len(counts)):
        rate = (counts[i] / counts[i-1]) * 100 if counts[i-1] > 0 else 0
        conversion_rates.append(rate)
    
    return stages, counts, conversion_rates

# 主函数
def run():
    # 任务描述
    st.markdown("""
    ### 任务描述
    你需要分析以下电商用户行为数据，计算转化漏斗的各个阶段转化率，并识别转化率最低的环节。
    
    **数据说明**：
    - 数据包含用户的浏览、加购和支付行为
    - 转化漏斗：浏览 → 加购 → 支付
    
    **目标**：
    - 计算各阶段转化率
    - 绘制漏斗图
    - 识别转化率最低的环节并给出改进建议
    """)
    
    # 显示原始数据
    st.subheader("原始数据")
    df = generate_user_behavior_data()
    st.dataframe(df.head(20), use_container_width=True)
    
    # 代码编辑器
    st.subheader("代码编辑器")
    code = st.text_area(
        "编写代码计算转化率并绘制漏斗图",
        """import pandas as pd
import plotly.express as px

# 加载数据
df = pd.read_csv('user_behavior.csv')

# 统计各阶段用户数
event_counts = df['event'].value_counts()

# 定义转化阶段
stages = ['browse', 'add_to_cart', 'purchase']
counts = [event_counts.get(stage, 0) for stage in stages]

# 计算转化率
conversion_rates = []
for i in range(1, len(counts)):
    rate = (counts[i] / counts[i-1]) * 100 if counts[i-1] > 0 else 0
    conversion_rates.append(rate)

# 打印结果
print('各阶段用户数:', dict(zip(stages, counts)))
print('转化率:', dict(zip([f'{stages[i]}→{stages[i+1]}' for i in range(len(stages)-1)], conversion_rates)))

# 找出转化率最低的环节
if conversion_rates:
    min_rate_idx = conversion_rates.index(min(conversion_rates))
    print('转化率最低的环节:', f'{stages[min_rate_idx]}→{stages[min_rate_idx+1]}')
""",
        height=300
    )
    
    # 运行按钮
    if st.button("运行代码"):
        # 执行代码
        result = execute_code(code, "project2")
        
        if result and "error" not in result:
            # 显示执行结果
            st.subheader("执行结果")
            st.success("代码执行成功！")
            
            # 计算转化率
            stages, counts, conversion_rates = calculate_conversion_rate(df)
            
            # 绘制漏斗图
            st.subheader("转化漏斗图")
            fig = go.Figure(go.Funnel(
                y = ['浏览', '加购', '支付'],
                x = counts,
                textinfo = "value+percent previous"
            ))
            fig.update_layout(
                paper_bgcolor='rgba(0,0,0,0)',
                plot_bgcolor='rgba(0,0,0,0)',
                font=dict(color='white')
            )
            st.plotly_chart(fig, use_container_width=True)
            
            # 显示转化率
            st.subheader("转化率分析")
            conversion_df = pd.DataFrame({
                '环节': [f'{stages[i]}→{stages[i+1]}' for i in range(len(stages)-1)],
                '转化率': [f'{rate:.1f}%' for rate in conversion_rates]
            })
            st.dataframe(conversion_df, use_container_width=True)
            
            # 识别转化率最低的环节
            if conversion_rates:
                min_rate_idx = conversion_rates.index(min(conversion_rates))
                low_conversion_stage = f'{stages[min_rate_idx]}→{stages[min_rate_idx+1]}'
                
                st.subheader("改进建议")
                # 根据不同环节给出建议
                suggestions = {
                    'browse→add_to_cart': [
                        "优化产品页面布局，突出产品价值",
                        "提供更清晰的产品描述和图片",
                        "增加产品推荐功能",
                        "简化加购流程"
                    ],
                    'add_to_cart→purchase': [
                        "优化 checkout 流程，减少步骤",
                        "提供多种支付方式",
                        "设置限时优惠，促进转化",
                        "提供购物车放弃提醒"
                    ]
                }
                
                st.markdown(f"""
                ### 转化率最低的环节
                **{low_conversion_stage}**: {conversion_rates[min_rate_idx]:.1f}%
                
                ### 改进建议
                """)
                
                for suggestion in suggestions.get(low_conversion_stage, []):
                    st.markdown(f"- {suggestion}")
            
            # 计算得分
            score = 80  # 基础分
            if len(conversion_rates) == 2:
                score += 10
            if 'plotly' in code or 'px.' in code:
                score += 10
            
            # 保存进度
            save_progress("project2", True, score, code)
        else:
            st.error(f"代码执行出错: {result.get('error', '未知错误')}")
    
    # 提示
    st.markdown("""
    ### 提示
    - 使用 `df['event'].value_counts()` 统计各阶段用户数
    - 使用 Plotly 的 Funnel 图表绘制漏斗图
    - 转化率计算公式：(当前阶段用户数 / 上一阶段用户数) * 100%
    """)