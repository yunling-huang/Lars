import { useState, useEffect } from 'react';
import { useParams, useSearchParams, Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Play, Book, Code, Save, Download, Clock } from 'lucide-react';
import Editor from '@monaco-editor/react';

const Learn = () => {
  const { courseId, chapterId } = useParams<{ courseId: string; chapterId: string }>();
  const [searchParams, setSearchParams] = useSearchParams();
  const [activeLesson, setActiveLesson] = useState<string>(searchParams.get('lesson') || '1');
  const [activeTab, setActiveTab] = useState('video');
  const [code, setCode] = useState('print("Hello, DataLearn!")\n\n# 请在此处编写代码\n# 示例：计算斐波那契数列\ndef fibonacci(n):\n    if n <= 1:\n        return n\n    else:\n        return fibonacci(n-1) + fibonacci(n-2)\n\n# 测试函数\nfor i in range(10):\n    print(f"F({i}) = {fibonacci(i)}")');
  const [output, setOutput] = useState('');
  const [isRunning, setIsRunning] = useState(false);

  // 模拟课程数据
  const course = {
    id: 1,
    title: 'Python数据分析入门',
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
      }
    ]
  };

  // 找到当前章节
  const currentChapter = course.chapters.find(ch => ch.id === parseInt(chapterId));
  // 找到当前课时
  const currentLesson = currentChapter?.lessons.find(lesson => lesson.id === parseInt(activeLesson));

  // 模拟运行代码
  const runCode = () => {
    setIsRunning(true);
    // 模拟代码运行延迟
    setTimeout(() => {
      setOutput('Hello, DataLearn!\nF(0) = 0\nF(1) = 1\nF(2) = 1\nF(3) = 2\nF(4) = 3\nF(5) = 5\nF(6) = 8\nF(7) = 13\nF(8) = 21\nF(9) = 34');
      setIsRunning(false);
    }, 1000);
  };

  // 当课时变化时更新URL
  useEffect(() => {
    setSearchParams({ lesson: activeLesson });
  }, [activeLesson, setSearchParams]);

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* 课程导航 */}
      <div className="bg-white shadow-sm sticky top-16 z-40">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link to={`/courses/${courseId}`} className="flex items-center text-gray-600 hover:text-blue-600">
                <ChevronLeft size={20} />
                <span>返回课程</span>
              </Link>
              <div className="flex items-center gap-2">
                <span className="text-gray-600">{course.title}</span>
                <span className="text-gray-400">/</span>
                <span className="font-semibold">{currentChapter?.title}</span>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button className="p-2 text-gray-600 hover:bg-gray-100 rounded-md">
                <Save size={20} />
              </button>
              <button className="p-2 text-gray-600 hover:bg-gray-100 rounded-md">
                <Download size={20} />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* 左侧章节列表 */}
          <div className="lg:w-1/4">
            <div className="sticky top-24 bg-white rounded-lg shadow-sm overflow-hidden">
              <div className="p-4 border-b border-gray-200">
                <h3 className="font-semibold text-lg">章节列表</h3>
              </div>
              <div className="divide-y divide-gray-100">
                {course.chapters.map((chapter) => (
                  <div key={chapter.id}>
                    <div className={`p-4 ${chapter.id === parseInt(chapterId) ? 'bg-blue-50' : 'hover:bg-gray-50'}`}>
                      <h4 className="font-medium">第{chapter.id}章：{chapter.title}</h4>
                    </div>
                    {chapter.id === parseInt(chapterId) && (
                      <div className="pl-4 divide-y divide-gray-100">
                        {chapter.lessons.map((lesson) => (
                          <div 
                            key={lesson.id} 
                            className={`p-3 flex items-center justify-between cursor-pointer ${lesson.id === parseInt(activeLesson) ? 'bg-blue-100' : 'hover:bg-gray-50'}`}
                            onClick={() => setActiveLesson(lesson.id.toString())}
                          >
                            <div className="flex items-center gap-2">
                              {lesson.type === 'video' && <Play size={16} className="text-blue-600" />}
                              {lesson.type === 'practice' && <Code size={16} className="text-green-600" />}
                              <span className="text-sm">{lesson.title}</span>
                            </div>
                            <span className="text-xs text-gray-500">{lesson.duration}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* 右侧学习内容 */}
          <div className="lg:w-3/4">
            <div className="bg-white rounded-lg shadow-sm overflow-hidden">
              {/* 课时标题 */}
              <div className="p-6 border-b border-gray-200">
                <h2 className="text-2xl font-bold mb-2">{currentLesson?.title}</h2>
                <div className="flex items-center gap-3 text-gray-600">
                  <Clock size={16} />
                  <span>{currentLesson?.duration}</span>
                  <span className="text-gray-400">•</span>
                  <span>{currentLesson?.type === 'video' ? '视频' : '练习'}</span>
                </div>
              </div>

              {/* 学习内容 */}
              <div className="p-6">
                {/* 标签页 */}
                <div className="border-b border-gray-200 mb-6">
                  <div className="flex space-x-6">
                    <button 
                      onClick={() => setActiveTab('video')}
                      className={`py-3 px-1 border-b-2 font-medium text-sm transition-colors ${activeTab === 'video' ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-600 hover:text-gray-900'}`}
                    >
                      视频学习
                    </button>
                    <button 
                      onClick={() => setActiveTab('document')}
                      className={`py-3 px-1 border-b-2 font-medium text-sm transition-colors ${activeTab === 'document' ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-600 hover:text-gray-900'}`}
                    >
                      文档阅读
                    </button>
                    <button 
                      onClick={() => setActiveTab('code')}
                      className={`py-3 px-1 border-b-2 font-medium text-sm transition-colors ${activeTab === 'code' ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-600 hover:text-gray-900'}`}
                    >
                      代码实践
                    </button>
                  </div>
                </div>

                {/* 标签页内容 */}
                {activeTab === 'video' && (
                  <div className="aspect-video bg-gray-900 rounded-lg overflow-hidden mb-6">
                    {/* 视频播放器 */}
                    <div className="w-full h-full flex items-center justify-center">
                      <img 
                        src="https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Python%20programming%20tutorial%20video%20placeholder&image_size=landscape_16_9" 
                        alt="视频教程" 
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-20 h-20 bg-blue-600 bg-opacity-80 rounded-full flex items-center justify-center cursor-pointer hover:bg-opacity-100 transition-colors">
                          <Play size={40} className="text-white ml-2" />
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'document' && (
                  <div className="prose max-w-none mb-6">
                    <h3>Python简介</h3>
                    <p>Python是一种高级编程语言，它的设计哲学强调代码的可读性和简洁的语法。Python支持多种编程范式，包括面向对象、命令式、函数式和过程式编程。</p>
                    <p>Python的主要特点包括：</p>
                    <ul>
                      <li>简单易学的语法</li>
                      <li>丰富的标准库</li>
                      <li>强大的第三方库生态系统</li>
                      <li>跨平台兼容性</li>
                      <li>动态类型系统</li>
                      <li>自动内存管理</li>
                    </ul>
                    <p>在数据分析领域，Python拥有许多强大的库，如NumPy、Pandas、Matplotlib等，这些库使得Python成为数据分析的首选语言之一。</p>
                    <p>本课程将从Python基础语法开始，逐步引导你掌握数据分析所需的各项技能。</p>
                  </div>
                )}

                {activeTab === 'code' && (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-semibold">代码编辑器</h3>
                      <button 
                        onClick={runCode}
                        disabled={isRunning}
                        className="px-4 py-2 bg-blue-600 text-white font-semibold rounded-md hover:bg-blue-700 transition-colors disabled:bg-gray-400"
                      >
                        {isRunning ? '运行中...' : '运行代码'}
                      </button>
                    </div>
                    <div className="border border-gray-300 rounded-md overflow-hidden">
                      <Editor
                        height="400px"
                        language="python"
                        value={code}
                        onChange={(value) => value && setCode(value)}
                        theme="vs-light"
                        options={{
                          minimap: { enabled: false },
                          scrollBeyondLastLine: false,
                          fontSize: 14,
                          tabSize: 4,
                          wordWrap: 'on'
                        }}
                      />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-2">运行结果</h3>
                      <div className="border border-gray-300 rounded-md p-4 bg-gray-50 font-mono text-sm h-40 overflow-auto">
                        {output || '请运行代码查看结果...'}
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* 底部导航 */}
              <div className="p-6 border-t border-gray-200 flex justify-between items-center">
                {parseInt(activeLesson) > 1 ? (
                  <Link to={`/learn/${courseId}/${chapterId}?lesson=${parseInt(activeLesson) - 1}`} className="flex items-center text-blue-600 hover:text-blue-800">
                    <ChevronLeft size={20} className="mr-1" />
                    <span>上一课</span>
                  </Link>
                ) : (
                  <div className="flex items-center text-gray-400 cursor-not-allowed">
                    <ChevronLeft size={20} className="mr-1" />
                    <span>上一课</span>
                  </div>
                )}
                {parseInt(activeLesson) < (currentChapter?.lessons.length || 0) ? (
                  <Link to={`/learn/${courseId}/${chapterId}?lesson=${parseInt(activeLesson) + 1}`} className="flex items-center text-blue-600 hover:text-blue-800">
                    <span>下一课</span>
                    <ChevronRight size={20} className="ml-1" />
                  </Link>
                ) : (
                  <div className="flex items-center text-gray-400 cursor-not-allowed">
                    <span>下一课</span>
                    <ChevronRight size={20} className="ml-1" />
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Learn;