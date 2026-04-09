import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Code, BarChart2, ChevronRight, Clock, Award } from 'lucide-react';

const Practice = () => {
  const [filter, setFilter] = useState('all');
  const [difficulty, setDifficulty] = useState('all');

  // 模拟练习数据
  const practices = [
    {
      id: 1,
      title: 'Python基础语法练习',
      description: '练习Python的基本语法，包括变量、数据类型、运算符等',
      type: '编程练习',
      difficulty: '初级',
      duration: 45,
      course: 'Python数据分析入门',
      points: 100
    },
    {
      id: 2,
      title: 'NumPy数组操作',
      description: '练习使用NumPy库进行数组操作和科学计算',
      type: '编程练习',
      difficulty: '中级',
      duration: 60,
      course: 'Python数据分析入门',
      points: 150
    },
    {
      id: 3,
      title: 'Pandas数据清洗',
      description: '使用Pandas库进行数据清洗和预处理',
      type: '编程练习',
      difficulty: '中级',
      duration: 75,
      course: 'Python数据分析入门',
      points: 200
    },
    {
      id: 4,
      title: '销售数据分析案例',
      description: '分析真实的销售数据集，提取有价值的 insights',
      type: '数据分析案例',
      difficulty: '高级',
      duration: 90,
      course: 'Python数据分析入门',
      points: 300
    },
    {
      id: 5,
      title: 'Matplotlib数据可视化',
      description: '使用Matplotlib创建各种数据可视化图表',
      type: '编程练习',
      difficulty: '中级',
      duration: 60,
      course: 'Python数据分析入门',
      points: 150
    },
    {
      id: 6,
      title: '客户行为分析案例',
      description: '分析客户行为数据，识别客户群体和购买模式',
      type: '数据分析案例',
      difficulty: '高级',
      duration: 120,
      course: 'Python数据分析入门',
      points: 350
    }
  ];

  // 过滤练习
  const filteredPractices = practices.filter(practice => {
    const matchesFilter = filter === 'all' || practice.type === filter;
    const matchesDifficulty = difficulty === 'all' || practice.difficulty === difficulty;
    return matchesFilter && matchesDifficulty;
  });

  const types = ['all', '编程练习', '数据分析案例'];
  const difficultyLevels = ['all', '初级', '中级', '高级'];

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-8">练习中心</h1>

      {/* 筛选器 */}
      <div className="bg-white p-6 rounded-lg shadow-sm mb-8">
        <div className="flex flex-col md:flex-row gap-4">
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {types.map((type) => (
              <option key={type} value={type}>
                {type === 'all' ? '所有类型' : type}
              </option>
            ))}
          </select>
          <select
            value={difficulty}
            onChange={(e) => setDifficulty(e.target.value)}
            className="px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {difficultyLevels.map((level) => (
              <option key={level} value={level}>
                {level === 'all' ? '全部难度' : level}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* 练习列表 */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredPractices.length > 0 ? (
          filteredPractices.map((practice) => (
            <Link 
              key={practice.id} 
              to={`/practice/${practice.id}`} 
              className="bg-white rounded-lg shadow-sm overflow-hidden hover:shadow-md transition-shadow"
            >
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <div className={`px-3 py-1 rounded-full text-sm ${practice.type === '编程练习' ? 'bg-blue-100 text-blue-600' : 'bg-green-100 text-green-600'}`}>
                    {practice.type}
                  </div>
                  <div className={`px-3 py-1 rounded-full text-sm ${practice.difficulty === '初级' ? 'bg-green-100 text-green-600' : practice.difficulty === '中级' ? 'bg-yellow-100 text-yellow-600' : 'bg-red-100 text-red-600'}`}>
                    {practice.difficulty}
                  </div>
                </div>
                <h3 className="font-semibold text-xl mb-2">{practice.title}</h3>
                <p className="text-gray-600 text-sm mb-4 line-clamp-2">{practice.description}</p>
                <div className="space-y-2 mb-4">
                  <div className="flex items-center gap-2 text-gray-600 text-sm">
                    <Clock size={16} />
                    <span>{practice.duration} 分钟</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-600 text-sm">
                    <Award size={16} />
                    <span>{practice.points} 积分</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-600 text-sm">
                    <Code size={16} />
                    <span>{practice.course}</span>
                  </div>
                </div>
                <div className="flex justify-end">
                  <span className="text-blue-600 font-semibold flex items-center">
                    开始练习
                    <ChevronRight size={16} className="ml-1" />
                  </span>
                </div>
              </div>
            </Link>
          ))
        ) : (
          <div className="col-span-full text-center py-12">
            <p className="text-gray-600 text-lg">没有找到符合条件的练习</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Practice;