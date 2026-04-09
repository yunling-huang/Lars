import { Link } from 'react-router-dom';
import { Book, Code, BarChart2, Award, ChevronRight } from 'lucide-react';

const Home = () => {
  // 模拟课程分类数据
  const categories = [
    { id: 1, name: 'Python基础', icon: <Code size={24} />, color: 'bg-blue-100 text-blue-600' },
    { id: 2, name: '数据分析', icon: <BarChart2 size={24} />, color: 'bg-green-100 text-green-600' },
    { id: 3, name: '数据可视化', icon: <BarChart2 size={24} />, color: 'bg-purple-100 text-purple-600' },
    { id: 4, name: '机器学习', icon: <Award size={24} />, color: 'bg-orange-100 text-orange-600' },
  ];

  // 模拟热门课程数据
  const courses = [
    {
      id: 1,
      title: 'Python数据分析入门',
      description: '掌握Python基础语法和数据分析库的使用',
      cover: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Python%20data%20analysis%20course%20cover&image_size=landscape_4_3',
      difficulty: '初级',
      duration: 12,
      students: 1200
    },
    {
      id: 2,
      title: 'Pandas数据处理',
      description: '深入学习Pandas库进行数据清洗和处理',
      cover: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Pandas%20data%20processing%20course&image_size=landscape_4_3',
      difficulty: '中级',
      duration: 16,
      students: 980
    },
    {
      id: 3,
      title: 'Matplotlib数据可视化',
      description: '学习使用Matplotlib创建各种数据可视化图表',
      cover: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Matplotlib%20data%20visualization%20course&image_size=landscape_4_3',
      difficulty: '中级',
      duration: 10,
      students: 850
    }
  ];

  // 模拟学习进度数据
  const learningProgress = {
    course: 'Python数据分析入门',
    progress: 65,
    chapters: 8,
    completed: 5
  };

  return (
    <div className="space-y-16">
      {/* 英雄区 */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center gap-8">
            <div className="md:w-1/2 space-y-6">
              <h1 className="text-4xl md:text-5xl font-bold leading-tight">
                掌握数据分析技能，开启职场新篇章
              </h1>
              <p className="text-lg opacity-90">
                专为商务数据分析与应用专业学生设计的在线学习平台，提供系统化的课程体系和实践机会
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/courses" className="px-6 py-3 bg-white text-blue-600 font-semibold rounded-md hover:bg-opacity-90 transition-colors">
                  浏览课程
                </Link>
                <Link to="/register" className="px-6 py-3 bg-transparent border border-white text-white font-semibold rounded-md hover:bg-white hover:bg-opacity-10 transition-colors">
                  免费注册
                </Link>
              </div>
            </div>
            <div className="md:w-1/2">
              <img 
                src="https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=data%20analysis%20education%20platform%20hero%20image&image_size=landscape_16_9" 
                alt="数据分析学习" 
                className="w-full h-auto rounded-lg shadow-xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 课程分类 */}
      <section className="container mx-auto px-4">
        <h2 className="text-3xl font-bold mb-8 text-center">课程分类</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {categories.map((category) => (
            <Link 
              key={category.id} 
              to="/courses" 
              className="flex flex-col items-center p-6 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow"
            >
              <div className={`p-4 rounded-full ${category.color} mb-4`}>
                {category.icon}
              </div>
              <h3 className="font-semibold text-lg">{category.name}</h3>
            </Link>
          ))}
        </div>
      </section>

      {/* 学习进度 */}
      <section className="bg-gray-50 py-12">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold mb-8 text-center">我的学习进度</h2>
          <div className="bg-white p-6 rounded-lg shadow-sm">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-4">
              <div>
                <h3 className="font-semibold text-xl">{learningProgress.course}</h3>
                <p className="text-gray-600">
                  已完成 {learningProgress.completed} / {learningProgress.chapters} 章节
                </p>
              </div>
              <Link to="/learn/1/1" className="mt-4 md:mt-0 flex items-center text-blue-600 hover:text-blue-800">
                继续学习
                <ChevronRight size={16} className="ml-1" />
              </Link>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-4">
              <div 
                className="bg-blue-600 h-4 rounded-full transition-all duration-500"
                style={{ width: `${learningProgress.progress}%` }}
              ></div>
            </div>
            <p className="mt-2 text-right text-sm text-gray-600">
              完成度: {learningProgress.progress}%
            </p>
          </div>
        </div>
      </section>

      {/* 热门课程 */}
      <section className="container mx-auto px-4">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-bold">热门课程</h2>
          <Link to="/courses" className="text-blue-600 hover:text-blue-800 flex items-center">
            查看全部
            <ChevronRight size={16} className="ml-1" />
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {courses.map((course) => (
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
                  <span className="text-blue-600 font-semibold">开始学习</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 平台特色 */}
      <section className="bg-gray-50 py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold mb-12 text-center">平台特色</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-lg shadow-sm text-center">
              <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <Book size={24} />
              </div>
              <h3 className="font-semibold text-xl mb-3">完整的课程体系</h3>
              <p className="text-gray-600">
                从基础到进阶的系统化课程，覆盖Python数据分析的各个领域
              </p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-sm text-center">
              <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <Code size={24} />
              </div>
              <h3 className="font-semibold text-xl mb-3">互动式学习</h3>
              <p className="text-gray-600">
                在线代码编辑器，实时运行结果，提供即时反馈
              </p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-sm text-center">
              <div className="w-16 h-16 bg-purple-100 text-purple-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <Award size={24} />
              </div>
              <h3 className="font-semibold text-xl mb-3">成就激励系统</h3>
              <p className="text-gray-600">
                徽章、排行榜、学习认证，激发学习动力
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;