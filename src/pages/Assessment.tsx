import { useState } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Clock, Award, ChevronRight } from 'lucide-react';

const Assessment = () => {
  const [filter, setFilter] = useState('all');
  const [difficulty, setDifficulty] = useState('all');

  // 模拟测评数据
  const assessments = [
    {
      id: 1,
      title: 'Python基础语法测试',
      description: '测试Python基础语法知识，包括变量、数据类型、运算符等',
      type: '章节测试',
      difficulty: '初级',
      duration: 30,
      course: 'Python数据分析入门',
      passingScore: 60,
      questions: 20
    },
    {
      id: 2,
      title: 'NumPy科学计算测试',
      description: '测试NumPy库的使用，包括数组操作和科学计算',
      type: '章节测试',
      difficulty: '中级',
      duration: 40,
      course: 'Python数据分析入门',
      passingScore: 60,
      questions: 25
    },
    {
      id: 3,
      title: 'Pandas数据处理测试',
      description: '测试Pandas库的使用，包括数据清洗和处理',
      type: '章节测试',
      difficulty: '中级',
      duration: 45,
      course: 'Python数据分析入门',
      passingScore: 60,
      questions: 30
    },
    {
      id: 4,
      title: 'Python数据分析综合考试',
      description: '综合测试Python数据分析的各项技能',
      type: '综合考试',
      difficulty: '高级',
      duration: 90,
      course: 'Python数据分析入门',
      passingScore: 65,
      questions: 50
    }
  ];

  // 过滤测评
  const filteredAssessments = assessments.filter(assessment => {
    const matchesFilter = filter === 'all' || assessment.type === filter;
    const matchesDifficulty = difficulty === 'all' || assessment.difficulty === difficulty;
    return matchesFilter && matchesDifficulty;
  });

  const types = ['all', '章节测试', '综合考试'];
  const difficultyLevels = ['all', '初级', '中级', '高级'];

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-8">测评中心</h1>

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

      {/* 测评列表 */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredAssessments.length > 0 ? (
          filteredAssessments.map((assessment) => (
            <Link 
              key={assessment.id} 
              to={`/assessment/${assessment.id}`} 
              className="bg-white rounded-lg shadow-sm overflow-hidden hover:shadow-md transition-shadow"
            >
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <div className={`px-3 py-1 rounded-full text-sm ${assessment.type === '章节测试' ? 'bg-blue-100 text-blue-600' : 'bg-purple-100 text-purple-600'}`}>
                    {assessment.type}
                  </div>
                  <div className={`px-3 py-1 rounded-full text-sm ${assessment.difficulty === '初级' ? 'bg-green-100 text-green-600' : assessment.difficulty === '中级' ? 'bg-yellow-100 text-yellow-600' : 'bg-red-100 text-red-600'}`}>
                    {assessment.difficulty}
                  </div>
                </div>
                <h3 className="font-semibold text-xl mb-2">{assessment.title}</h3>
                <p className="text-gray-600 text-sm mb-4 line-clamp-2">{assessment.description}</p>
                <div className="space-y-2 mb-4">
                  <div className="flex items-center gap-2 text-gray-600 text-sm">
                    <Clock size={16} />
                    <span>{assessment.duration} 分钟</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-600 text-sm">
                    <BookOpen size={16} />
                    <span>{assessment.questions} 道题目</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-600 text-sm">
                    <Award size={16} />
                    <span>及格分数: {assessment.passingScore}分</span>
                  </div>
                </div>
                <div className="flex justify-end">
                  <span className="text-blue-600 font-semibold flex items-center">
                    开始测评
                    <ChevronRight size={16} className="ml-1" />
                  </span>
                </div>
              </div>
            </Link>
          ))
        ) : (
          <div className="col-span-full text-center py-12">
            <p className="text-gray-600 text-lg">没有找到符合条件的测评</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Assessment;