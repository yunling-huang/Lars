import streamlit as st
import pandas as pd
import numpy as np
import plotly.express as px
import plotly.graph_objects as go
from sklearn.feature_extraction.text import CountVectorizer
from sklearn.naive_bayes import MultinomialNB
from sklearn.metrics import confusion_matrix, accuracy_score
from sklearn.model_selection import train_test_split
from frontend.app import save_progress, execute_code

# 生成模拟的微博评论数据
def generate_weibo_data():
    # 正面评论
    positive_comments = [
        "这部电影真的太棒了，强烈推荐！",
        "今天心情很好，天气也不错",
        "这家餐厅的食物非常美味",
        "收到了期待已久的礼物，很开心",
        "假期过得很愉快，玩得很开心",
        "工作顺利，得到了领导的表扬",
        "和朋友聚会很开心，聊了很多",
        "新买的手机很好用，很满意",
        "今天运动了，感觉很舒服",
        "学习有进步，很有成就感"
    ]
    
    # 负面评论
    negative_comments = [
        "这部电影太烂了，浪费时间",
        "今天心情很差，遇到了很多麻烦",
        "这家餐厅的食物很难吃",
        "收到的礼物不是我想要的，很失望",
        "假期过得很无聊，没什么意思",
        "工作压力很大，感觉很累",
        "和朋友吵架了，心情很糟糕",
        "新买的手机质量很差，很后悔",
        "今天生病了，很难受",
        "学习遇到了困难，很沮丧"
    ]
    
    # 生成2000条数据
    data = []
    for i in range(1000):
        comment = np.random.choice(positive_comments)
        data.append({'comment': comment, 'sentiment': 1})  # 1表示正面
    
    for i in range(1000):
        comment = np.random.choice(negative_comments)
        data.append({'comment': comment, 'sentiment': 0})  # 0表示负面
    
    return pd.DataFrame(data)

# 训练情感分析模型
def train_sentiment_model(df):
    X = df['comment']
    y = df['sentiment']
    
    # 文本向量化
    vectorizer = CountVectorizer()
    X_vec = vectorizer.fit_transform(X)
    
    # 划分数据集
    X_train, X_test, y_train, y_test = train_test_split(X_vec, y, test_size=0.2, random_state=42)
    
    # 训练模型
    model = MultinomialNB()
    model.fit(X_train, y_train)
    
    # 评估模型
    y_pred = model.predict(X_test)
    accuracy = accuracy_score(y_test, y_pred)
    cm = confusion_matrix(y_test, y_pred)
    
    return model, vectorizer, accuracy, cm, X_test, y_test

# 预测情感
def predict_sentiment(model, vectorizer, text):
    text_vec = vectorizer.transform([text])
    prediction = model.predict(text_vec)[0]
    return "正面" if prediction == 1 else "负面"

# 主函数
def run():
    # 任务描述
    st.markdown("""
    ### 任务描述
    你需要使用朴素贝叶斯模型训练一个微博情感分析器，能够判断评论的情感是正面还是负面。
    
    **数据说明**：
    - 数据集包含2000条标注的微博评论
    - 1表示正面情感，0表示负面情感
    
    **目标**：
    - 训练朴素贝叶斯模型
    - 输入任意句子判断情感
    - 显示混淆矩阵和模型准确率
    """)
    
    # 生成数据
    df = generate_weibo_data()
    
    # 显示数据
    st.subheader("微博评论数据")
    st.dataframe(df.sample(20), use_container_width=True)
    
    # 代码编辑器
    st.subheader("代码编辑器")
    code = st.text_area(
        "编写代码训练情感分析模型",
        """import pandas as pd
import numpy as np
from sklearn.feature_extraction.text import CountVectorizer
from sklearn.naive_bayes import MultinomialNB
from sklearn.metrics import confusion_matrix, accuracy_score
from sklearn.model_selection import train_test_split

# 加载数据
df = pd.read_csv('weibo_data.csv')

# 文本向量化
vectorizer = CountVectorizer()
X = vectorizer.fit_transform(df['comment'])
y = df['sentiment']

# 划分数据集
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

# 训练模型
model = MultinomialNB()
model.fit(X_train, y_train)

# 评估模型
y_pred = model.predict(X_test)
accuracy = accuracy_score(y_test, y_pred)
cm = confusion_matrix(y_test, y_pred)

print('模型准确率:', accuracy)
print('混淆矩阵:', cm)

# 预测新文本
def predict_sentiment(text):
    text_vec = vectorizer.transform([text])
    prediction = model.predict(text_vec)[0]
    return "正面" if prediction == 1 else "负面"

# 测试预测
print('预测结果:', predict_sentiment('这部电影真的很棒'))
""",
        height=300
    )
    
    # 运行按钮
    if st.button("运行代码"):
        # 执行代码
        result = execute_code(code, "project5")
        
        if result and "error" not in result:
            # 显示执行结果
            st.subheader("执行结果")
            st.success("代码执行成功！")
            
            # 训练模型
            model, vectorizer, accuracy, cm, X_test, y_test = train_sentiment_model(df)
            
            # 显示模型性能
            st.markdown(f"### 模型性能")
            st.metric("准确率", f"{accuracy:.4f}")
            
            # 绘制混淆矩阵
            st.subheader("混淆矩阵")
            cm_df = pd.DataFrame(cm, index=['实际负面', '实际正面'], columns=['预测负面', '预测正面'])
            fig = px.imshow(cm_df, text_auto=True, aspect="auto", title="混淆矩阵")
            fig.update_layout(
                paper_bgcolor='rgba(0,0,0,0)',
                plot_bgcolor='rgba(0,0,0,0)',
                font=dict(color='white')
            )
            st.plotly_chart(fig, use_container_width=True)
            
            # 情感预测界面
            st.subheader("情感预测")
            user_input = st.text_input("输入一句话，判断其情感:")
            if user_input:
                sentiment = predict_sentiment(model, vectorizer, user_input)
                st.markdown(f"**预测结果**: {sentiment}")
                
                # 根据情感显示不同的表情
                if sentiment == "正面":
                    st.success("😊 正面情感")
                else:
                    st.error("😞 负面情感")
            
            # 计算得分
            score = accuracy * 100
            
            # AI反馈
            st.subheader("AI反馈")
            feedback = ""
            if accuracy > 0.9:
                feedback += "🎉 优秀！模型准确率很高。\n"
            elif accuracy > 0.8:
                feedback += "✅ 良好！模型表现不错。\n"
            else:
                feedback += "💡 继续努力，尝试改进模型。\n"
            
            feedback += f"\n### 模型分析\n"
            feedback += f"- 训练样本数: {len(df)}\n"
            feedback += f"- 测试样本数: {len(X_test)}\n"
            feedback += f"- 准确率: {accuracy:.4f}\n"
            
            st.info(feedback)
            
            # 保存进度
            save_progress("project5", True, score, code)
        else:
            st.error(f"代码执行出错: {result.get('error', '未知错误')}")
    
    # 提示
    st.markdown("""
    ### 提示
    - 使用 `CountVectorizer()` 将文本转换为特征向量
    - 使用 `MultinomialNB()` 创建朴素贝叶斯模型
    - 使用 `model.fit(X_train, y_train)` 训练模型
    - 使用 `accuracy_score(y_test, y_pred)` 计算准确率
    - 使用 `confusion_matrix(y_test, y_pred)` 生成混淆矩阵
    """)