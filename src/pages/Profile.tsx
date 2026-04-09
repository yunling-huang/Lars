import { useState } from 'react';
import { User, Clock, Book, Settings, ChevronRight, Edit, Save, LogOut } from 'lucide-react';

const Profile = () => {
  const [activeTab, setActiveTab] = useState('history');
  const [isEditing, setIsEditing] = useState(false);
  const [userInfo, setUserInfo] = useState({
    name: '张三',
    email: 'zhangsan@example.com',
    phone: '13800138000',
    studentId: '20230001',
    major: '商务数据分析与应用'
  });

  // 模拟学习历史数据
  const learningHistory = [
    {
      id: 1,
      course: 'Python数据分析入门',
      progress: 65,
      lastAccessed: '2026-04-08',
      status: '进行中'
    },
    {
      id: 2,
      course: 'Pandas数据处理',
      progress: 100,
      lastAccessed: '2026-04-05',
      status: '已完成'
    },
    {
      id: 3,
      course: 'NumPy科学计算',
      progress: 80,
      lastAccessed: '2026-04-03',
      status: '进行中'
    }
  ];

  // 模拟学习统计数据
  const learningStats = {
    totalCourses: 5,
    completedCourses: 2,
    totalHours: 45,
    totalPoints: 720
  };

  // 处理个人信息编辑
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setUserInfo(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-8">个人中心</h1>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* 左侧边栏 */}
        <div className="lg:w-1/4">
          <div className="bg-white rounded-lg shadow-sm overflow-hidden mb-6">
            <div className="p-6 border-b border-gray-200">
              <div className="flex flex-col items-center text-center">
                <div className="w-24 h-24 rounded-full bg-blue-100 flex items-center justify-center text-3xl font-bold text-blue-600 mb-4">
                  {userInfo.name.charAt(0)}
                </div>
                <h3 className="font-semibold text-xl mb-1">{userInfo.name}</h3>
                <p className="text-gray-600 text-sm">{userInfo.major}</p>
              </div>
            </div>
            <div className="p-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">学号</span>
                  <span className="font-medium">{userInfo.studentId}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">邮箱</span>
                  <span className="font-medium">{userInfo.email}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">电话</span>
                  <span className="font-medium">{userInfo.phone}</span>
                </div>
              </div>
              <button 
                onClick={() => setIsEditing(!isEditing)}
                className="mt-6 w-full py-2 border border-gray-300 text-gray-700 font-semibold rounded-md hover:bg-gray-50 transition-colors flex items-center justify-center gap-2"
              >
                <Edit size={16} />
                {isEditing ? '取消' : '编辑资料'}
              </button>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm overflow-hidden">
            <div className="p-6 border-b border-gray-200">
              <h3 className="font-semibold text-lg">学习统计</h3>
            </div>
            <div className="p-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">总课程数</span>
                  <span className="font-medium">{learningStats.totalCourses}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">已完成课程</span>
                  <span className="font-medium">{learningStats.completedCourses}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">学习时长</span>
                  <span className="font-medium">{learningStats.totalHours} 小时</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">总积分</span>
                  <span className="font-medium">{learningStats.totalPoints}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 右侧内容 */}
        <div className="lg:w-3/4">
          {/* 标签页 */}
          <div className="border-b border-gray-200 mb-6">
            <div className="flex space-x-8">
              <button 
                onClick={() => setActiveTab('history')}
                className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${activeTab === 'history' ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-600 hover:text-gray-900'}`}
              >
                学习历史
              </button>
              <button 
                onClick={() => setActiveTab('profile')}
                className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${activeTab === 'profile' ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-600 hover:text-gray-900'}`}
              >
                个人资料
              </button>
              <button 
                onClick={() => setActiveTab('settings')}
                className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${activeTab === 'settings' ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-600 hover:text-gray-900'}`}
              >
                设置
              </button>
            </div>
          </div>

          {/* 标签页内容 */}
          {activeTab === 'history' && (
            <div className="bg-white rounded-lg shadow-sm overflow-hidden">
              <div className="p-6 border-b border-gray-200">
                <h3 className="font-semibold text-lg">我的学习历史</h3>
              </div>
              <div className="divide-y divide-gray-200">
                {learningHistory.map((item) => (
                  <div key={item.id} className="p-6 hover:bg-gray-50 transition-colors">
                    <div className="flex flex-col md:flex-row md:items-center justify-between mb-4">
                      <h4 className="font-semibold text-lg mb-2 md:mb-0">{item.course}</h4>
                      <span className={`px-3 py-1 rounded-full text-sm ${item.status === '已完成' ? 'bg-green-100 text-green-600' : 'bg-blue-100 text-blue-600'}`}>
                        {item.status}
                      </span>
                    </div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-gray-600 text-sm">上次学习: {item.lastAccessed}</span>
                      <span className="text-gray-600 text-sm">完成度: {item.progress}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2 mb-4">
                      <div className="bg-blue-600 h-2 rounded-full transition-all duration-500" style={{ width: `${item.progress}%` }}></div>
                    </div>
                    <div className="flex justify-end">
                      <button className="text-blue-600 font-semibold flex items-center hover:underline">
                        继续学习
                        <ChevronRight size={16} className="ml-1" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'profile' && (
            <div className="bg-white rounded-lg shadow-sm overflow-hidden">
              <div className="p-6 border-b border-gray-200">
                <h3 className="font-semibold text-lg">个人资料</h3>
              </div>
              <div className="p-6">
                <form className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                        姓名
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={userInfo.name}
                        onChange={handleInputChange}
                        disabled={!isEditing}
                        className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-50"
                      />
                    </div>
                    <div>
                      <label htmlFor="studentId" className="block text-sm font-medium text-gray-700 mb-2">
                        学号
                      </label>
                      <input
                        type="text"
                        id="studentId"
                        name="studentId"
                        value={userInfo.studentId}
                        onChange={handleInputChange}
                        disabled={!isEditing}
                        className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-50"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                        邮箱
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={userInfo.email}
                        onChange={handleInputChange}
                        disabled={!isEditing}
                        className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-50"
                      />
                    </div>
                    <div>
                      <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                        电话
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={userInfo.phone}
                        onChange={handleInputChange}
                        disabled={!isEditing}
                        className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-50"
                      />
                    </div>
                    <div className="md:col-span-2">
                      <label htmlFor="major" className="block text-sm font-medium text-gray-700 mb-2">
                        专业
                      </label>
                      <input
                        type="text"
                        id="major"
                        name="major"
                        value={userInfo.major}
                        onChange={handleInputChange}
                        disabled={!isEditing}
                        className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-50"
                      />
                    </div>
                  </div>
                  {isEditing && (
                    <div className="flex justify-end">
                      <button 
                        type="button"
                        onClick={() => setIsEditing(false)}
                        className="px-6 py-2 border border-gray-300 text-gray-700 font-semibold rounded-md hover:bg-gray-50 transition-colors mr-3"
                      >
                        取消
                      </button>
                      <button 
                        type="button"
                        onClick={() => setIsEditing(false)}
                        className="px-6 py-2 bg-blue-600 text-white font-semibold rounded-md hover:bg-blue-700 transition-colors flex items-center gap-2"
                      >
                        <Save size={16} />
                        保存修改
                      </button>
                    </div>
                  )}
                </form>
              </div>
            </div>
          )}

          {activeTab === 'settings' && (
            <div className="bg-white rounded-lg shadow-sm overflow-hidden">
              <div className="p-6 border-b border-gray-200">
                <h3 className="font-semibold text-lg">设置</h3>
              </div>
              <div className="divide-y divide-gray-200">
                <div className="p-6 hover:bg-gray-50 transition-colors">
                  <h4 className="font-medium mb-4">账号设置</h4>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">修改密码</span>
                      <button className="text-blue-600 font-semibold hover:underline">
                        点击修改
                      </button>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">绑定手机号</span>
                      <span className="text-gray-500">已绑定</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">绑定邮箱</span>
                      <span className="text-gray-500">已绑定</span>
                    </div>
                  </div>
                </div>
                <div className="p-6 hover:bg-gray-50 transition-colors">
                  <h4 className="font-medium mb-4">通知设置</h4>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">课程更新通知</span>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" value="" className="sr-only peer" defaultChecked />
                        <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                      </label>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">练习提醒</span>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" value="" className="sr-only peer" defaultChecked />
                        <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                      </label>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">测评提醒</span>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" value="" className="sr-only peer" />
                        <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                      </label>
                    </div>
                  </div>
                </div>
                <div className="p-6 hover:bg-gray-50 transition-colors">
                  <h4 className="font-medium mb-4">其他设置</h4>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">清除缓存</span>
                      <button className="text-blue-600 font-semibold hover:underline">
                        清除
                      </button>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">关于我们</span>
                      <button className="text-blue-600 font-semibold hover:underline">
                        查看
                      </button>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">退出登录</span>
                      <button className="text-red-600 font-semibold hover:underline flex items-center gap-1">
                        <LogOut size={16} />
                        退出
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Profile;