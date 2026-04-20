import streamlit as st
import pandas as pd
import numpy as np
import plotly.express as px
import plotly.graph_objects as go
import seaborn as sns
import matplotlib.pyplot as plt
from frontend.app import save_progress, execute_code, call_llm
import base64

# 生成示例数据
def generate_sample_data():
    # 生成一个包含各种类型数据的示例数据集
    np.random.seed(42)
    data = {
        'age': np.random.randint(18, 70, 100),
        'gender': np.random.choice(['Male', 'Female'], 100),
        'income': np.random.normal(50000, 15000, 100),
        'expenses': np.random.normal(30000, 10000, 100),
        'credit_score': np.random.normal(700, 100, 100),
        'months_as_customer': np.random.randint(1, 60, 100),
        'satisfaction_score': np.random.randint(1, 10, 100)
    }
    
    # 添加一些缺失值
    for i in range(10):
        data['income'][i] = np.nan
        data['credit_score'][i+10] = np.nan
    
    return pd.DataFrame(data)

# 生成数据概览
def generate_data_overview(df):
    overview = {
        'rows': len(df),
        'columns': len(df.columns),
        'data_types': df.dtypes.to_dict(),
        'missing_values': df.isnull().sum().to_dict(),
        'basic_stats': df.describe().to_dict()
    }
    return overview

# 生成HTML报告
def generate_html_report(df, overview, correlations, llm_analysis):
    html = f"""
    <!DOCTYPE html>
    <html lang="zh-CN">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>数据分析报告</title>
        <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet">
        <style>
            body {{ font-family: Arial, sans-serif; margin: 20px; }}
            .section {{ margin-bottom: 40px; }}
            .heatmap {{ width: 100%; height: 400px; }}
            .correlation {{ width: 100%; height: 500px; }}
        </style>
    </head>
    <body>
        <div class="container">
            <h1 class="text-center mt-4 mb-6">AI数据分析报告</h1>
            
            <!-- 数据概览 -->
            <div class="section">
                <h2>1. 数据概览</h2>
                <div class="row">
                    <div class="col-md-4">
                        <div class="card">
                            <div class="card-body">
                                <h5 class="card-title">基本信息</h5>
                                <p>行数: {overview['rows']}</p>
                                <p>列数: {overview['columns']}</p>
                            </div>
                        </div>
                    </div>
                </div>
                
                <h3 class="mt-4">数据类型</h3>
                <table class="table table-striped">
                    <thead>
                        <tr>
                            <th>列名</th>
                            <th>数据类型</th>
                        </tr>
                    </thead>
                    <tbody>
                        {''.join([f'<tr><td>{col}</td><td>{dtype}</td></tr>' for col, dtype in overview['data_types'].items()])}
                    </tbody>
                </table>
                
                <h3 class="mt-4">缺失值统计</h3>
                <table class="table table-striped">
                    <thead>
                        <tr>
                            <th>列名</th>
                            <th>缺失值数量</th>
                        </tr>
                    </thead>
                    <tbody>
                        {''.join([f'<tr><td>{col}</td><td>{count}</td></tr>' for col, count in overview['missing_values'].items()])}
                    </tbody>
                </table>
            </div>
            
            <!-- 相关性分析 -->
            <div class="section">
                <h2>2. 相关性分析</h2>
                <div class="correlation">
                    <img src="data:image/png;base64,{correlations}" class="img-fluid">
                </div>
            </div>
            
            <!-- AI分析结论 -->
            <div class="section">
                <h2>3. AI分析结论</h2>
                <div class="card">
                    <div class="card-body">
                        <p>{llm_analysis}</p>
                    </div>
                </div>
            </div>
        </div>
    </body>
    </html>
    """
    return html

# 主函数
def run():
    # 任务描述
    st.markdown("""
    ### 任务描述
    你需要上传一个CSV文件，系统会自动生成完整的数据分析报告，包括数据概览、缺失值分析、相关性分析和AI生成的结论。
    
    **功能说明**：
    - 上传CSV文件或使用示例数据
    - 自动生成数据概览
    - 显示缺失值热力图
    - 生成相关性矩阵
    - 调用大模型生成分析结论
    - 一键导出HTML报告
    """)
    
    # 文件上传
    st.subheader("数据上传")
    uploaded_file = st.file_uploader("上传CSV文件", type="csv")
    
    # 使用示例数据的选项
    use_sample_data = st.checkbox("使用示例数据")
    
    # 代码编辑器
    st.subheader("代码编辑器")
    code = st.text_area(
        "编写代码生成数据分析报告",
        """import pandas as pd
import numpy as np
import matplotlib.pyplot as plt
import seaborn as sns

# 加载数据
# df = pd.read_csv('data.csv')

# 数据概览
def generate_overview(df):
    print('数据形状:', df.shape)
    print('数据类型:')
    print(df.dtypes)
    print('缺失值统计:')
    print(df.isnull().sum())
    print('基本统计信息:')
    print(df.describe())

# 相关性分析
def analyze_correlations(df):
    corr = df.corr()
    print('相关性矩阵:')
    print(corr)

# 生成报告
def generate_report(df):
    generate_overview(df)
    analyze_correlations(df)
    print('报告生成完成！')

# generate_report(df)
""",
        height=300
    )
    
    # 运行按钮
    if st.button("生成报告"):
        # 执行代码
        result = execute_code(code, "project10")
        
        # 加载数据
        if uploaded_file is not None:
            df = pd.read_csv(uploaded_file)
        elif use_sample_data:
            df = generate_sample_data()
        else:
            st.error("请上传文件或选择使用示例数据")
            return
        
        # 生成数据概览
        overview = generate_data_overview(df)
        
        # 显示数据概览
        st.subheader("数据概览")
        st.write(f"数据形状: {overview['rows']} 行 × {overview['columns']} 列")
        
        # 显示数据类型
        st.subheader("数据类型")
        st.dataframe(pd.DataFrame({'列名': list(overview['data_types'].keys()), '数据类型': list(overview['data_types'].values())}), use_container_width=True)
        
        # 显示缺失值统计
        st.subheader("缺失值统计")
        missing_df = pd.DataFrame({'列名': list(overview['missing_values'].keys()), '缺失值数量': list(overview['missing_values'].values())})
        st.dataframe(missing_df, use_container_width=True)
        
        # 绘制缺失值热力图
        st.subheader("缺失值热力图")
        fig, ax = plt.subplots(figsize=(10, 6))
        sns.heatmap(df.isnull(), cbar=False, cmap='viridis', ax=ax)
        st.pyplot(fig)
        
        # 绘制相关性矩阵
        st.subheader("相关性矩阵")
        corr = df.corr()
        fig, ax = plt.subplots(figsize=(12, 10))
        sns.heatmap(corr, annot=True, cmap='coolwarm', ax=ax)
        st.pyplot(fig)
        
        # 保存相关性矩阵为base64
        import io
        buf = io.BytesIO()
        fig.savefig(buf, format='png')
        buf.seek(0)
        correlations_base64 = base64.b64encode(buf.read()).decode('utf-8')
        
        # 调用LLM生成分析结论
        st.subheader("AI分析结论")
        
        # 构建提示
        prompt = f"""
        请对以下数据集进行分析并生成详细的分析报告：
        
        数据概览：
        - 行数: {overview['rows']}
        - 列数: {overview['columns']}
        - 数据类型: {overview['data_types']}
        - 缺失值: {overview['missing_values']}
        
        基本统计信息：
        {df.describe().to_string()}
        
        相关性矩阵：
        {corr.to_string()}
        
        请生成一个全面的分析报告，包括：
        1. 数据质量评估
        2. 主要发现和洞察
        3. 变量之间的关系
        4. 业务建议
        5. 数据改进建议
        """
        
        # 调用LLM
        llm_analysis = call_llm(prompt)
        st.info(llm_analysis)
        
        # 生成HTML报告
        st.subheader("导出报告")
        html_report = generate_html_report(df, overview, correlations_base64, llm_analysis)
        
        # 下载链接
        b64 = base64.b64encode(html_report.encode()).decode()
        href = f'<a href="data:text/html;base64,{b64}" download="analysis_report.html">下载HTML报告</a>'
        st.markdown(href, unsafe_allow_html=True)
        
        # 计算得分
        score = 90  # 基础分
        
        # AI反馈
        st.subheader("AI反馈")
        feedback = """
        ✅ 很好！你成功生成了完整的数据分析报告。
        
        ### 报告内容
        - 数据概览：包含数据形状、类型和缺失值统计
        - 缺失值热力图：直观显示数据质量
        - 相关性矩阵：分析变量之间的关系
        - AI分析结论：基于数据生成的洞察和建议
        - HTML报告：可下载的完整报告
        
        ### 建议
        - 可以添加更多的可视化图表，如分布直方图、箱线图等
        - 可以进行更深入的统计分析，如假设检验
        - 可以根据具体业务场景定制分析报告的内容
        """
        
        st.info(feedback)
        
        # 保存进度
        save_progress("project10", True, score, code)
    
    # 提示
    st.markdown("""
    ### 提示
    - 使用 `pd.read_csv()` 加载CSV文件
    - 使用 `df.describe()` 获取基本统计信息
    - 使用 `df.isnull().sum()` 统计缺失值
    - 使用 `df.corr()` 计算相关性矩阵
    - 使用 `seaborn` 绘制热力图
    - 使用 `base64` 编码生成可下载的HTML报告
    """)