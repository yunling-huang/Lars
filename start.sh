#!/bin/bash

# 启动后端服务
echo "Starting backend service..."
cd backend
uvicorn main:app --host 0.0.0.0 --port 8000 &
BACKEND_PID=$!

# 等待后端服务启动
sleep 3

# 启动前端服务
echo "Starting frontend service..."
cd ../frontend
streamlit run app.py --server.port 8501 --server.address 0.0.0.0

# 停止后端服务
kill $BACKEND_PID