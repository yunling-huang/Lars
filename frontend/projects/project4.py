import streamlit as st
import pandas as pd
import numpy as np
import plotly.express as px
import plotly.graph_objects as go
from sklearn.datasets import fetch_california_housing
from sklearn.model_selection import train_test_split
from sklearn.linear_model import LinearRegression
from sklearn.metrics import mean_squared_error
from frontend.app import save_progress, execute_code

# 加载房价数据
def load_housing_data():
    housing = fetch_california_housing()
    df = pd.DataFrame(housing.data, columns=housing.feature_names)
    df['MedHouseVal'] = housing.target
    return df, housing.feature_names

# 训练模型并评估
def train_model(df, test_size, random_state=42):
    X = df.drop('MedHouseVal', axis=1)
    y = df['MedHouseVal']
    
    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=test_size, random_state=random_state)
    
    model = LinearRegression()
    model.fit(X_train, y_train)
    
    y_pred = model.predict(X_test)
    mse = mean_squared_error(y_test, y_pred)
    
    return model, mse, X_train, y_train, X_test, y_test, y_pred

# 主函数
def run():
    # 任务描述
    st.markdown("""
    ### 任务描述
    你需要使用sklearn内置的加州房价数据集训练一个线性回归模型，预测房价。
    
    **数据说明**：
    - 数据集包含8个特征：平均收入、房屋年龄、平均房间数、平均卧室数、人口数、平均占用率、纬度、经度
    - 目标变量：房屋中位数价值（单位：10万美元）
    
    **目标**：
    - 调整测试集比例和随机种子
    - 最小化均方误差（MSE）
    - 分析特征重要性
    """)
    
    # 加载数据
    df, feature_names = load_housing_data()
    
    # 显示数据
    st.subheader("房价数据集")
    st.dataframe(df.head(20), use_container_width=True)
    
    # 数据统计信息
    st.subheader("数据统计信息")
    st.dataframe(df.describe(), use_container_width=True)
    
    # 参数调整
    st.subheader("参数调整")
    test_size = st.slider("测试集比例", 0.1, 0.5, 0.2, 0.05)
    random_state = st.number_input("随机种子", 0, 100, 42, 1)
    
    # 代码编辑器
    st.subheader("代码编辑器")
    code = st.text_area(
        "编写代码训练房价预测模型",
        f"""import pandas as pd
import numpy as np
from sklearn.datasets import fetch_california_housing
from sklearn.model_selection import train_test_split
from sklearn.linear_model import LinearRegression
from sklearn.metrics import mean_squared_error

# 加载数据
housing = fetch_california_housing()
df = pd.DataFrame(housing.data, columns=housing.feature_names)
df['MedHouseVal'] = housing.target

# 划分数据集
test_size = {test_size}
X = df.drop('MedHouseVal', axis=1)
y = df['MedHouseVal']

X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=test_size, random_state={random_state})

# 训练模型
model = LinearRegression()
model.fit(X_train, y_train)

# 预测和评估
y_pred = model.predict(X_test)
mse = mean_squared_error(y_test, y_pred)

# 打印结果
print('均方误差 (MSE):', mse)
print('特征重要性:', dict(zip(housing.feature_names, model.coef_)))
""",
        height=300
    )
    
    # 运行按钮
    if st.button("运行代码"):
        # 执行代码
        result = execute_code(code, "project4")
        
        if result and "error" not in result:
            # 显示执行结果
            st.subheader("执行结果")
            st.success("代码执行成功！")
            
            # 训练模型
            model, mse, X_train, y_train, X_test, y_test, y_pred = train_model(df, test_size, random_state)
            
            # 显示MSE
            st.markdown(f"### 模型性能")
            st.metric("均方误差 (MSE)", f"{mse:.4f}")
            
            # 绘制预测值与真实值对比图
            st.subheader("预测值与真实值对比")
            comparison_df = pd.DataFrame({
                '真实值': y_test,
                '预测值': y_pred
            })
            fig = px.scatter(comparison_df, x='真实值', y='预测值', title='预测值与真实值对比')
            fig.add_trace(go.Scatter(x=[0, 5], y=[0, 5], mode='lines', line=dict(color='red', dash='dash')))
            fig.update_layout(
                paper_bgcolor='rgba(0,0,0,0)',
                plot_bgcolor='rgba(0,0,0,0)',
                font=dict(color='white')
            )
            st.plotly_chart(fig, use_container_width=True)
            
            # 分析特征重要性
            st.subheader("特征重要性分析")
            feature_importance = pd.DataFrame({
                '特征': feature_names,
                '重要性': model.coef_
            })
            feature_importance = feature_importance.sort_values('重要性', ascending=False)
            
            fig = px.bar(feature_importance, x='重要性', y='特征', orientation='h', title='特征重要性')
            fig.update_layout(
                paper_bgcolor='rgba(0,0,0,0)',
                plot_bgcolor='rgba(0,0,0,0)',
                font=dict(color='white')
            )
            st.plotly_chart(fig, use_container_width=True)
            
            # 计算得分（基于MSE）
            # 假设MSE < 0.5 为优秀，0.5-1.0 为良好，>1.0 为一般
            if mse < 0.5:
                score = 100
            elif mse < 1.0:
                score = 80
            else:
                score = 60
            
            # AI反馈
            st.subheader("AI反馈")
            feedback = ""
            if mse < 0.5:
                feedback += "🎉 优秀！你的模型表现非常好。\n"
            elif mse < 1.0:
                feedback += "✅ 良好！你的模型表现不错。\n"
            else:
                feedback += "💡 继续努力，尝试调整参数或使用其他模型。\n"
            
            feedback += f"\n### 模型分析\n"
            feedback += f"- 测试集比例: {test_size}\n"
            feedback += f"- 随机种子: {random_state}\n"
            feedback += f"- 最佳特征: {feature_importance.iloc[0]['特征']} (重要性: {feature_importance.iloc[0]['重要性']:.4f})\n"
            
            st.info(feedback)
            
            # 保存进度
            save_progress("project4", True, score, code)
        else:
            st.error(f"代码执行出错: {result.get('error', '未知错误')}")
    
    # 提示
    st.markdown("""
    ### 提示
    - 使用 `train_test_split(X, y, test_size=0.2, random_state=42)` 划分数据集
    - 使用 `LinearRegression()` 创建线性回归模型
    - 使用 `model.fit(X_train, y_train)` 训练模型
    - 使用 `mean_squared_error(y_test, y_pred)` 计算均方误差
    - 特征重要性可以通过 `model.coef_` 获取
    """)