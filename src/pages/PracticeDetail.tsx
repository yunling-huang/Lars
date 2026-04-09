import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ChevronLeft, Code, Save, Award, Clock } from 'lucide-react';
import Editor from '@monaco-editor/react';

const PracticeDetail = () => {
  const { id } = useParams<{ id: string }>();
  const [code, setCode] = useState('');
  const [output, setOutput] = useState('');
  const [isRunning, setIsRunning] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState('');

  // 模拟练习数据
  const practice = {
    id: 1,
    title: 'Python基础语法练习',
    description: '练习Python的基本语法，包括变量、数据类型、运算符等',
    type: '编程练习',
    difficulty: '初级',
    duration: 45,
    course: 'Python数据分析入门',
    points: 100,
    problem: '请编写一个Python程序，实现以下功能：\n\n1. 定义一个函数 `calculate_average`，接收一个数字列表作为参数，返回列表的平均值。\n2. 定义一个函数 `find_max`，接收一个数字列表作为参数，返回列表中的最大值。\n3. 编写主程序，创建一个包含10个随机整数的列表，调用上述两个函数并打印结果。\n\n要求：\n- 函数必须按照指定的名称和参数定义\n- 主程序必须生成10个随机整数（范围1-100）\n- 程序必须打印出原始列表、平均值和最大值\n- 代码必须有适当的注释',
    testCases: [
      {
        input: '[1, 2, 3, 4, 5]',
        expected: '平均值: 3.0\n最大值: 5'
      },
      {
        input: '[10, 20, 30, 40, 50]',
        expected: '平均值: 30.0\n最大值: 50'
      }
    ]
  };

  // 模拟运行代码
  const runCode = () => {
    setIsRunning(true);
    // 模拟代码运行延迟
    setTimeout(() => {
      setOutput('原始列表: [42, 17, 89, 36, 55, 23, 71, 9, 64, 38]\n平均值: 44.4\n最大值: 89');
      setIsRunning(false);
    }, 1000);
  };

  // 模拟提交代码
  const submitCode = () => {
    setIsRunning(true);
    // 模拟代码提交延迟
    setTimeout(() => {
      setScore(100);
      setFeedback('代码运行正确！所有测试用例都通过了。');
      setIsSubmitted(true);
      setIsRunning(false);
    }, 1500);
  };

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* 导航 */}
      <div className="bg-white shadow-sm sticky top-16 z-40">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link to="/practice" className="flex items-center text-gray-600 hover:text-blue-600">
              <ChevronLeft size={20} />
              <span>返回练习中心</span>
            </Link>
            <div className="flex items-center gap-3">
              <button className="p-2 text-gray-600 hover:bg-gray-100 rounded-md">
                <Save size={20} />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* 左侧题目描述 */}
          <div className="lg:w-1/3">
            <div className="sticky top-24 bg-white rounded-lg shadow-sm overflow-hidden">
              <div className="p-6 border-b border-gray-200">
                <div className="flex justify-between items-start mb-4">
                  <div className={`px-3 py-1 rounded-full text-sm ${practice.type === '编程练习' ? 'bg-blue-100 text-blue-600' : 'bg-green-100 text-green-600'}`}>
                    {practice.type}
                  </div>
                  <div className={`px-3 py-1 rounded-full text-sm ${practice.difficulty === '初级' ? 'bg-green-100 text-green-600' : practice.difficulty === '中级' ? 'bg-yellow-100 text-yellow-600' : 'bg-red-100 text-red-600'}`}>
                    {practice.difficulty}
                  </div>
                </div>
                <h1 className="text-2xl font-bold mb-4">{practice.title}</h1>
                <div className="space-y-2 mb-6">
                  <div className="flex items-center gap-2 text-gray-600">
                    <Clock size={16} />
                    <span>{practice.duration} 分钟</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-600">
                    <Award size={16} />
                    <span>{practice.points} 积分</span>
                  </div>
                </div>
              </div>
              <div className="p-6">
                <h3 className="font-semibold text-lg mb-3">题目描述</h3>
                <div className="prose max-w-none text-gray-600">
                  {practice.problem.split('\n').map((line, index) => (
                    <p key={index}>{line}</p>
                  ))}
                </div>
                <h3 className="font-semibold text-lg mt-6 mb-3">测试用例</h3>
                <div className="space-y-4">
                  {practice.testCases.map((testCase, index) => (
                    <div key={index} className="border border-gray-200 rounded-md p-4">
                      <h4 className="font-medium mb-2">测试用例 {index + 1}</h4>
                      <div className="mb-2">
                        <p className="text-sm text-gray-500">输入:</p>
                        <p className="font-mono text-sm bg-gray-50 p-2 rounded">{testCase.input}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">预期输出:</p>
                        <p className="font-mono text-sm bg-gray-50 p-2 rounded">{testCase.expected}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* 右侧代码编辑器 */}
          <div className="lg:w-2/3">
            <div className="bg-white rounded-lg shadow-sm overflow-hidden">
              <div className="p-6 border-b border-gray-200">
                <h3 className="font-semibold text-lg">代码编辑器</h3>
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <Code size={18} className="text-blue-600" />
                    <span className="font-medium">Python</span>
                  </div>
                  <div className="flex gap-3">
                    <button 
                      onClick={runCode}
                      disabled={isRunning}
                      className="px-4 py-2 bg-gray-100 text-gray-700 font-semibold rounded-md hover:bg-gray-200 transition-colors disabled:bg-gray-200"
                    >
                      {isRunning ? '运行中...' : '运行代码'}
                    </button>
                    <button 
                      onClick={submitCode}
                      disabled={isRunning || isSubmitted}
                      className="px-4 py-2 bg-blue-600 text-white font-semibold rounded-md hover:bg-blue-700 transition-colors disabled:bg-gray-400"
                    >
                      {isRunning ? '提交中...' : isSubmitted ? '已提交' : '提交代码'}
                    </button>
                  </div>
                </div>
                <div className="border border-gray-300 rounded-md overflow-hidden mb-4">
                  <Editor
                    height="500px"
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
                {isSubmitted && (
                  <div className="mt-6 p-4 bg-green-50 border border-green-200 rounded-md">
                    <h3 className="font-semibold text-green-700 mb-2">提交结果</h3>
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-green-700 font-semibold">得分: {score} / 100</span>
                      <span className="text-green-700 font-semibold">获得: {practice.points} 积分</span>
                    </div>
                    <p className="text-green-700">{feedback}</p>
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

export default PracticeDetail;