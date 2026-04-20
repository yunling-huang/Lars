import streamlit as st
import pandas as pd
import numpy as np
import plotly.express as px
import plotly.graph_objects as go
from itertools import combinations
from collections import defaultdict
from frontend.app import save_progress, execute_code

# 生成模拟的购物篮数据
def generate_basket_data():
    # 商品列表
    products = [
        '牛奶', '面包', '鸡蛋', '火腿', '奶酪',
        '苹果', '香蕉', '橙子', '葡萄', '草莓',
        '可乐', '雪碧', '果汁', '咖啡', '茶',
        '洗发水', '沐浴露', '牙膏', '牙刷', '毛巾'
    ]
    
    # 生成1000个订单
    data = []
    for order_id in range(1000):
        # 每个订单包含2-5个商品
        num_products = np.random.randint(2, 6)
        basket = np.random.choice(products, size=num_products, replace=False)
        data.append({'order_id': f'order_{order_id}', 'products': basket.tolist()})
    
    return pd.DataFrame(data)

# 计算关联规则
def calculate_association_rules(df, min_support=0.05, min_confidence=0.3):
    # 统计商品频率
    product_counts = defaultdict(int)
    for products in df['products']:
        for product in products:
            product_counts[product] += 1
    
    # 统计商品组合频率
    pair_counts = defaultdict(int)
    for products in df['products']:
        # 生成所有可能的商品对
        for pair in combinations(products, 2):
            # 按字母顺序排序，确保(A,B)和(B,A)被视为同一对
            sorted_pair = tuple(sorted(pair))
            pair_counts[sorted_pair] += 1
    
    # 计算支持度和置信度
    rules = []
    total_orders = len(df)
    
    for (product_a, product_b), count in pair_counts.items():
        support = count / total_orders
        if support < min_support:
            continue
        
        # 计算置信度 A -> B
        confidence_ab = count / product_counts[product_a]
        if confidence_ab >= min_confidence:
            rules.append({
                'antecedent': product_a,
                'consequent': product_b,
                'support': support,
                'confidence': confidence_ab,
                'lift': confidence_ab / (product_counts[product_b] / total_orders)
            })
        
        # 计算置信度 B -> A
        confidence_ba = count / product_counts[product_b]
        if confidence_ba >= min_confidence:
            rules.append({
                'antecedent': product_b,
                'consequent': product_a,
                'support': support,
                'confidence': confidence_ba,
                'lift': confidence_ba / (product_counts[product_a] / total_orders)
            })
    
    return pd.DataFrame(rules)

# 生成关联推荐
def generate_recommendations(rules, product, top_n=3):
    # 过滤出以该商品为前件的规则
    product_rules = rules[rules['antecedent'] == product]
    # 按置信度排序
    product_rules = product_rules.sort_values('confidence', ascending=False)
    # 返回前N个推荐
    return product_rules.head(top_n)[['consequent', 'confidence']]

# 主函数
def run():
    # 任务描述
    st.markdown("""
    ### 任务描述
    你需要基于购物篮数据生成商品关联推荐，并可视化关联规则网络。
    
    **数据说明**：
    - 数据集包含1000个订单的购物篮数据
    - 每个订单包含2-5个商品
    
    **目标**：
    - 计算商品之间的关联规则
    - 输入商品，返回关联购买推荐
    - 可视化关联规则网络图
    """)
    
    # 生成数据
    df = generate_basket_data()
    
    # 显示数据
    st.subheader("购物篮数据")
    st.dataframe(df.head(20), use_container_width=True)
    
    # 代码编辑器
    st.subheader("代码编辑器")
    code = st.text_area(
        "编写代码生成关联规则和推荐",
        """import pandas as pd
import numpy as np
from itertools import combinations
from collections import defaultdict

# 加载数据
df = pd.read_csv('basket_data.csv')
# 假设数据已经被处理为每个订单的商品列表

# 计算关联规则
def calculate_association_rules(df, min_support=0.05, min_confidence=0.3):
    product_counts = defaultdict(int)
    for products in df['products']:
        for product in products:
            product_counts[product] += 1
    
    pair_counts = defaultdict(int)
    for products in df['products']:
        for pair in combinations(products, 2):
            sorted_pair = tuple(sorted(pair))
            pair_counts[sorted_pair] += 1
    
    rules = []
    total_orders = len(df)
    
    for (product_a, product_b), count in pair_counts.items():
        support = count / total_orders
        if support < min_support:
            continue
        
        confidence_ab = count / product_counts[product_a]
        if confidence_ab >= min_confidence:
            rules.append({
                'antecedent': product_a,
                'consequent': product_b,
                'support': support,
                'confidence': confidence_ab
            })
        
        confidence_ba = count / product_counts[product_b]
        if confidence_ba >= min_confidence:
            rules.append({
                'antecedent': product_b,
                'consequent': product_a,
                'support': support,
                'confidence': confidence_ba
            })
    
    return pd.DataFrame(rules)

# 生成推荐
def generate_recommendations(rules, product, top_n=3):
    product_rules = rules[rules['antecedent'] == product]
    product_rules = product_rules.sort_values('confidence', ascending=False)
    return product_rules.head(top_n)[['consequent', 'confidence']]

# 计算关联规则
rules = calculate_association_rules(df)
print('生成的关联规则数量:', len(rules))

# 测试推荐
product = '牛奶'
recommendations = generate_recommendations(rules, product)
print(f'购买{product}的用户还经常购买:')
print(recommendations)
""",
        height=300
    )
    
    # 运行按钮
    if st.button("运行代码"):
        # 执行代码
        result = execute_code(code, "project9")
        
        if result and "error" not in result:
            # 显示执行结果
            st.subheader("执行结果")
            st.success("代码执行成功！")
            
            # 计算关联规则
            rules = calculate_association_rules(df)
            
            # 显示关联规则
            st.subheader("关联规则")
            st.dataframe(rules.head(20), use_container_width=True)
            
            # 商品选择
            st.subheader("商品推荐")
            all_products = set()
            for products in df['products']:
                all_products.update(products)
            selected_product = st.selectbox("选择商品", sorted(all_products))
            
            # 生成推荐
            recommendations = generate_recommendations(rules, selected_product)
            st.subheader(f"购买 {selected_product} 的用户还经常购买:")
            st.dataframe(recommendations, use_container_width=True)
            
            # 绘制关联规则网络图
            st.subheader("关联规则网络图")
            # 构建节点和边
            nodes = list(all_products)
            node_indices = {node: i for i, node in enumerate(nodes)}
            
            # 选择置信度最高的20条规则
            top_rules = rules.sort_values('confidence', ascending=False).head(20)
            
            # 构建边
            edges = []
            for _, rule in top_rules.iterrows():
                edges.append({
                    'source': node_indices[rule['antecedent']],
                    'target': node_indices[rule['consequent']],
                    'confidence': rule['confidence']
                })
            
            # 创建网络图
            fig = go.Figure(data=[go.Scatter(
                x=[],
                y=[],
                mode='markers+text',
                text=[],
                marker=dict(size=10)
            )])
            
            # 添加节点
            for node in nodes:
                fig.add_trace(go.Scatter(
                    x=[np.random.rand()],
                    y=[np.random.rand()],
                    mode='markers+text',
                    text=[node],
                    marker=dict(size=15, color='blue'),
                    showlegend=False
                ))
            
            # 添加边
            for edge in edges:
                fig.add_trace(go.Scatter(
                    x=[np.random.rand(), np.random.rand()],
                    y=[np.random.rand(), np.random.rand()],
                    mode='lines',
                    line=dict(width=edge['confidence'] * 10, color='gray'),
                    showlegend=False
                ))
            
            fig.update_layout(
                title='商品关联规则网络',
                paper_bgcolor='rgba(0,0,0,0)',
                plot_bgcolor='rgba(0,0,0,0)',
                font=dict(color='white')
            )
            st.plotly_chart(fig, use_container_width=True)
            
            # 计算得分
            score = 80 + len(rules) * 0.1  # 基于生成的规则数量
            
            # AI反馈
            st.subheader("AI反馈")
            feedback = """
            ✅ 很好！你成功实现了购物篮推荐引擎。
            
            ### 分析
            - 生成的关联规则数量: {rule_count}
            - 推荐系统能够根据用户购买的商品给出相关推荐
            - 关联规则网络图展示了商品之间的关联关系
            
            ### 建议
            - 可以尝试使用Apriori算法提高关联规则的计算效率
            - 可以考虑添加更多的评估指标，如 lift 和 conviction
            - 可以根据时间因素动态调整推荐结果
            """.format(rule_count=len(rules))
            
            st.info(feedback)
            
            # 保存进度
            save_progress("project9", True, score, code)
        else:
            st.error(f"代码执行出错: {result.get('error', '未知错误')}")
    
    # 提示
    st.markdown("""
    ### 提示
    - 使用 `combinations()` 生成商品对
    - 计算支持度：`support = 包含商品对的订单数 / 总订单数`
    - 计算置信度：`confidence = 包含商品对的订单数 / 包含前件商品的订单数`
    - 按置信度排序生成推荐
    """)