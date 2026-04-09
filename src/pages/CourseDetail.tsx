import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Play, Book, Code, ChevronRight, Clock, Users, Award, Star } from 'lucide-react';

const CourseDetail = () => {
  const { id } = useParams<{ id: string }>();
  const [activeTab, setActiveTab] = useState('chapters');

  // 模拟课程详情数据
  const course = {
    id: 1,
    title: 'Python数据分析入门',
    description: '本课程旨在帮助学生掌握Python基础语法和数据分析库的使用，为商务数据分析与应用专业的学生提供坚实的基础。课程内容包括Python基础、NumPy、Pandas、Matplotlib等核心库的使用，以及实际数据分析案例的实践。',
    cover: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Python%20data%20analysis%20course%20cover&image_size=landscape_16_9',
    difficulty: '初级',
    duration: 12,
    students: 1200,
    rating: 4.8,
    instructor: '张教授',
    instructorTitle: '数据分析专家',
    instructorAvatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=professional%20instructor%20avatar&image_size=square',
    chapters: [
      {
        id: 1,
        title: 'Python基础语法',
        lessons: [
          { id: 1, title: 'Python简介', type: 'video', duration: '20分钟' },
          { id: 2, title: '变量和数据类型', type: 'video', duration: '25分钟' },
          { id: 3, title: '运算符和表达式', type: 'video', duration: '20分钟' },
          { id: 4, title: '控制流', type: 'video', duration: '30分钟' },
          { id: 5, title: 'Python基础练习', type: 'practice', duration: '45分钟' }
        ]
      },
      {
        id: 2,
        title: 'NumPy科学计算',
        lessons: [
          { id: 6, title: 'NumPy简介', type: 'video', duration: '20分钟' },
          { id: 7, title: 'NumPy数组', type: 'video', duration: '25分钟' },
          { id: 8, title: 'NumPy操作', type: 'video', duration: '30分钟' },
          { id: 9, title: 'NumPy练习', type: 'practice', duration: '40分钟' }
        ]
      },
      {
        id: 3,
        title: 'Pandas数据处理',
        lessons: [
          { id: 10, title: 'Pandas简介', type: 'video', duration: '20分钟' },
          { id: 11, title: 'Series和DataFrame', type: 'video', duration: '30分钟' },
          { id: 12, title: '数据清洗', type: 'video', duration: '35分钟' },
          { id: 13, title: '数据聚合', type: 'video', duration: '30分钟' },
          { id: 14, title: 'Pandas练习', type: 'practice', duration: '50分钟' }
        ]
      },
      {
        id: 4,
        title: 'Matplotlib数据可视化',
        lessons: [
          { id: 15, title: 'Matplotlib简介', type: 'video', duration: '20分钟' },
          { id: 16, title: '基本图表', type: 'video', duration: '25分钟' },
          { id: 17, title: '图表定制', type: 'video', duration: '30分钟' },
          { id: 18, title: 'Matplotlib练习', type: 'practice', duration: '45分钟' }
        ]
      }
    ],
    requirements: [
      '基本的计算机操作能力',
      '对编程有兴趣',
      '无需编程经验'
    ],
    whatYouWillLearn: [
      '掌握Python基础语法',
      '熟练使用NumPy进行科学计算',
      '使用Pandas进行数据处理和分析',
      '使用Matplotlib创建数据可视化图表',
      '能够独立完成简单的数据分析任务'
    ]
  };

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* 课程封面 */}
      <div className="relative h-64 md:h-80 bg-gray-900">
        <img 
          src={course.cover} 
          alt={course.title} 
          className="w-full h-full object-cover opacity-70"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent"></div>
        <div className="container mx-auto px-4 absolute bottom-0 left-0 right-0 pb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">{course.title}</h1>
          <div className="flex flex-wrap gap-4 text-white text-sm">
            <div className="flex items-center gap-1">
              <Clock size={16} />
              <span>{course.duration} 小时</span>
            </div>
            <div className="flex items-center gap-1">
              <Users size={16} />
              <span>{course.students} 人学习</span>
            </div>
            <div className="flex items-center gap-1">
              <Award size={16} />
              <span>{course.difficulty}</span>
            </div>
            <div className="flex items-center gap-1">
              <Star size={16} className="text-yellow-400" />
              <span>{course.rating} 分</span>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* 左侧内容 */}
          <div className="lg:w-3/4">
            {/* 标签页 */}
            <div className="border-b border-gray-200 mb-6">
              <div className="flex space-x-8">
                <button 
                  onClick={() => setActiveTab('chapters')}
                  className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${activeTab === 'chapters' ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-600 hover:text-gray-900'}`}
                >
                  课程章节
                </button>
                <button 
                  onClick={() => setActiveTab('description')}
                  className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${activeTab === 'description' ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-600 hover:text-gray-900'}`}
                >
                  课程介绍
                </button>
                <button 
                  onClick={() => setActiveTab('instructor')}
                  className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${activeTab === 'instructor' ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-600 hover:text-gray-900'}`}
                >
                  讲师介绍
                </button>
              </div>
            </div>

            {/* 标签页内容 */}
            {activeTab === 'chapters' && (
              <div className="space-y-6">
                {course.chapters.map((chapter) => (
                  <div key={chapter.id} className="bg-white rounded-lg shadow-sm overflow-hidden">
                    <div className="p-4 border-b border-gray-200">
                      <h3 className="font-semibold text-lg">第{chapter.id}章：{chapter.title}</h3>
                    </div>
                    <div className="divide-y divide-gray-100">
                      {chapter.lessons.map((lesson) => (
                        <div key={lesson.id} className="p-4 hover:bg-gray-50 transition-colors">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                              {lesson.type === 'video' && <Play size={18} className="text-blue-600" />}
                              {lesson.type === 'practice' && <Code size={18} className="text-green-600" />}
                              <span>{lesson.title}</span>
                            </div>
                            <div className="flex items-center gap-4">
                              <span className="text-gray-500 text-sm">{lesson.duration}</span>
                              <Link to={`/learn/${course.id}/${chapter.id}?lesson=${lesson.id}`} className="text-blue-600 hover:text-blue-800 flex items-center">
                                学习
                                <ChevronRight size={16} className="ml-1" />
                              </Link>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'description' && (
              <div className="bg-white rounded-lg shadow-sm p-6">
                <h3 className="font-semibold text-xl mb-4">课程介绍</h3>
                <p className="text-gray-600 mb-6">{course.description}</p>
                
                <h4 className="font-semibold text-lg mb-3">课程要求</h4>
                <ul className="list-disc pl-5 mb-6 space-y-1 text-gray-600">
                  {course.requirements.map((req, index) => (
                    <li key={index}>{req}</li>
                  ))}
                </ul>
                
                <h4 className="font-semibold text-lg mb-3">你将学到</h4>
                <ul className="list-disc pl-5 space-y-1 text-gray-600">
                  {course.whatYouWillLearn.map((item, index) => (
                    <li key={index}>{item}</li>
                  ))}
                </ul>
              </div>
            )}

            {activeTab === 'instructor' && (
              <div className="bg-white rounded-lg shadow-sm p-6">
                <div className="flex flex-col md:flex-row gap-6">
                  <div className="md:w-1/4">
                    <img 
                      src={course.instructorAvatar} 
                      alt={course.instructor} 
                      className="w-32 h-32 rounded-full object-cover mx-auto"
                    />
                  </div>
                  <div className="md:w-3/4">
                    <h3 className="font-semibold text-xl mb-1">{course.instructor}</h3>
                    <p className="text-gray-600 mb-4">{course.instructorTitle}</p>
                    <p className="text-gray-600">
                      张教授拥有10年以上的数据分析教学经验，曾在多家知名企业担任数据分析师，
                      擅长Python数据分析、机器学习等领域。他的教学风格深入浅出，注重实践，
                      深受学生喜爱。
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* 右侧边栏 */}
          <div className="lg:w-1/4">
            <div className="sticky top-24 space-y-6">
              {/* 课程信息卡 */}
              <div className="bg-white rounded-lg shadow-sm overflow-hidden">
                <div className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-2xl font-bold">免费</span>
                    <span className="px-3 py-1 bg-blue-100 text-blue-600 text-sm rounded-full">
                      {course.difficulty}
                    </span>
                  </div>
                  <div className="space-y-3 mb-6">
                    <div className="flex items-center gap-2 text-gray-600">
                      <Clock size={16} />
                      <span>{course.duration} 小时</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-600">
                      <Users size={16} />
                      <span>{course.students} 人学习</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-600">
                      <Star size={16} className="text-yellow-400" />
                      <span>{course.rating} 分</span>
                    </div>
                  </div>
                  <Link to={`/learn/${course.id}/1`} className="block w-full py-3 bg-blue-600 text-white font-semibold rounded-md text-center hover:bg-blue-700 transition-colors">
                    开始学习
                  </Link>
                  <button className="mt-3 w-full py-3 border border-gray-300 text-gray-700 font-semibold rounded-md text-center hover:bg-gray-50 transition-colors">
                    加入收藏
                  </button>
                </div>
              </div>

              {/* 课程特色 */}
              <div className="bg-white rounded-lg shadow-sm p-6">
                <h3 className="font-semibold text-lg mb-4">课程特色</h3>
                <ul className="space-y-3">
                  <li className="flex items-center gap-2 text-gray-600">
                    <div className="w-6 h-6 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center">1</div>
                    <span>系统化的课程体系</span>
                  </li>
                  <li className="flex items-center gap-2 text-gray-600">
                    <div className="w-6 h-6 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center">2</div>
                    <span>丰富的实践案例</span>
                  </li>
                  <li className="flex items-center gap-2 text-gray-600">
                    <div className="w-6 h-6 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center">3</div>
                    <span>实时互动练习</span>
                  </li>
                  <li className="flex items-center gap-2 text-gray-600">
                    <div className="w-6 h-6 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center">4</div>
                    <span>专业的讲师指导</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseDetail;