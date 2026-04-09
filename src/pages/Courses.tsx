import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Filter, ChevronRight } from 'lucide-react';

const Courses = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filter, setFilter] = useState('all');
  const [difficulty, setDifficulty] = useState('all');

  // 模拟课程数据
  const courses = [
    {
      id: 1,
      title: 'Python数据分析入门',
      description: '掌握Python基础语法和数据分析库的使用',
      cover: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Python%20data%20analysis%20course%20cover&image_size=landscape_4_3',
      difficulty: '初级',
      duration: 12,
      students: 1200,
      category: 'Python基础'
    },
    {
      id: 2,
      title: 'Pandas数据处理',
      description: '深入学习Pandas库进行数据清洗和处理',
      cover: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Pandas%20data%20processing%20course&image_size=landscape_4_3',
      difficulty: '中级',
      duration: 16,
      students: 980,
      category: '数据分析'
    },
    {
      id: 3,
      title: 'Matplotlib数据可视化',
      description: '学习使用Matplotlib创建各种数据可视化图表',
      cover: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Matplotlib%20data%20visualization%20course&image_size=landscape_4_3',
      difficulty: '中级',
      duration: 10,
      students: 850,
      category: '数据可视化'
    },
    {
      id: 4,
      title: 'NumPy科学计算',
      description: '掌握NumPy库进行高效的科学计算',
      cover: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=NumPy%20scientific%20computing%20course&image_size=landscape_4_3',
      difficulty: '初级',
      duration: 8,
      students: 720,
      category: 'Python基础'
    },
    {
      id: 5,
      title: 'Seaborn数据可视化进阶',
      description: '使用Seaborn创建更美观、更专业的数据可视化',
      cover: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Seaborn%20data%20visualization%20course&image_size=landscape_4_3',
      difficulty: '高级',
      duration: 14,
      students: 650,
      category: '数据可视化'
    },
    {
      id: 6,
      title: '机器学习基础',
      description: '入门机器学习算法和模型训练',
      cover: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=machine%20learning%20basics%20course&image_size=landscape_4_3',
      difficulty: '中级',
      duration: 20,
      students: 1100,
      category: '机器学习'
    }
  ];

  // 过滤课程
  const filteredCourses = courses.filter(course => {
    const matchesSearch = course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                        course.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filter === 'all' || course.category === filter;
    const matchesDifficulty = difficulty === 'all' || course.difficulty === difficulty;
    return matchesSearch && matchesFilter && matchesDifficulty;
  });

  // 课程分类
  const categories = ['all', 'Python基础', '数据分析', '数据可视化', '机器学习'];
  const difficultyLevels = ['all', '初级', '中级', '高级'];

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-8">课程中心</h1>

      {/* 搜索和筛选 */}
      <div className="bg-white p-6 rounded-lg shadow-sm mb-8">
        <div className="flex flex-col md:flex-row gap-4 mb-4">
          <div className="flex-1">
            <div className="relative">
              <input
                type="text"
                placeholder="搜索课程..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-4 py-3 pl-10 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <Search size={20} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            </div>
          </div>
          <div className="flex gap-4">
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat === 'all' ? '全部分类' : cat}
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
      </div>

      {/* 课程列表 */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCourses.length > 0 ? (
          filteredCourses.map((course) => (
            <Link 
              key={course.id} 
              to={`/courses/${course.id}`} 
              className="bg-white rounded-lg shadow-sm overflow-hidden hover:shadow-md transition-shadow"
            >
              <img 
                src={course.cover} 
                alt={course.title} 
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <div className="flex justify-between items-center mb-3">
                  <span className="px-3 py-1 bg-blue-100 text-blue-600 text-sm rounded-full">
                    {course.difficulty}
                  </span>
                  <span className="text-gray-600 text-sm">{course.duration} 小时</span>
                </div>
                <h3 className="font-semibold text-xl mb-2">{course.title}</h3>
                <p className="text-gray-600 text-sm mb-4 line-clamp-2">{course.description}</p>
                <div className="flex justify-between items-center">
                  <span className="text-gray-500 text-sm">
                    {course.students} 人学习
                  </span>
                  <span className="text-blue-600 font-semibold flex items-center">
                    查看详情
                    <ChevronRight size={16} className="ml-1" />
                  </span>
                </div>
              </div>
            </Link>
          ))
        ) : (
          <div className="col-span-full text-center py-12">
            <p className="text-gray-600 text-lg">没有找到符合条件的课程</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Courses;