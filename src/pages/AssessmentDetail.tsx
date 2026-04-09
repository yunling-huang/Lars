import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ChevronLeft, Clock, BookOpen, Award } from 'lucide-react';

const AssessmentDetail = () => {
  const { id } = useParams<{ id: string }>();
  const [timeLeft, setTimeLeft] = useState(30 * 60); // 30分钟
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const [passed, setPassed] = useState(false);

  // 模拟测评数据
  const assessment = {
    id: 1,
    title: 'Python基础语法测试',
    description: '测试Python基础语法知识，包括变量、数据类型、运算符等',
    type: '章节测试',
    difficulty: '初级',
    duration: 30,
    course: 'Python数据分析入门',
    passingScore: 60,
    questions: 20,
    questionsList: [
      {
        id: 1,
        type: 'multiple-choice',
        question: 'Python中以下哪种数据类型是不可变的？',
        options: ['列表', '字典', '字符串', '集合'],
        correctAnswer: 2
      },
      {
        id: 2,
        type: 'multiple-choice',
        question: '以下哪个不是Python的关键字？',
        options: ['if', 'elif', 'else', 'then'],
        correctAnswer: 3
      },
      {
        id: 3,
        type: 'true-false',
        question: 'Python是一种编译型语言。',
        options: ['正确', '错误'],
        correctAnswer: 1
      },
      {
        id: 4,
        type: 'multiple-choice',
        question: '以下哪个函数用于获取用户输入？',
        options: ['input()', 'get()', 'read()', 'scan()'],
        correctAnswer: 0
      },
      {
        id: 5,
        type: 'multiple-choice',
        question: 'Python中注释使用什么符号？',
        options: ['//', '#', '/* */', '<!-- -->'],
        correctAnswer: 1
      }
    ]
  };

  // 倒计时
  useEffect(() => {
    if (timeLeft > 0 && !isSubmitted) {
      const timer = setInterval(() => {
        setTimeLeft(timeLeft - 1);
      }, 1000);
      return () => clearInterval(timer);
    } else if (timeLeft === 0 && !isSubmitted) {
      handleSubmit();
    }
  }, [timeLeft, isSubmitted]);

  // 格式化时间
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  // 处理答案选择
  const handleAnswerChange = (questionIndex: number, answerIndex: number) => {
    const newAnswers = [...answers];
    newAnswers[questionIndex] = answerIndex;
    setAnswers(newAnswers);
  };

  // 处理提交
  const handleSubmit = () => {
    // 计算得分
    let totalScore = 0;
    assessment.questionsList.forEach((question, index) => {
      if (answers[index] === question.correctAnswer) {
        totalScore += 100 / assessment.questionsList.length;
      }
    });
    setScore(Math.round(totalScore));
    setPassed(totalScore >= assessment.passingScore);
    setIsSubmitted(true);
  };

  // 切换题目
  const handleNextQuestion = () => {
    if (currentQuestion < assessment.questionsList.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    }
  };

  const handlePrevQuestion = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* 导航 */}
      <div className="bg-white shadow-sm sticky top-16 z-40">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link to="/assessment" className="flex items-center text-gray-600 hover:text-blue-600">
              <ChevronLeft size={20} />
              <span>返回测评中心</span>
            </Link>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 text-gray-600">
                <Clock size={16} />
                <span className={`font-semibold ${timeLeft < 300 ? 'text-red-600' : ''}`}>
                  {formatTime(timeLeft)}
                </span>
              </div>
              <div className="flex items-center gap-2 text-gray-600">
                <BookOpen size={16} />
                <span>{currentQuestion + 1} / {assessment.questionsList.length}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="bg-white rounded-lg shadow-sm overflow-hidden">
          {/* 测评信息 */}
          <div className="p-6 border-b border-gray-200">
            <div className="flex justify-between items-start mb-4">
              <div className={`px-3 py-1 rounded-full text-sm ${assessment.type === '章节测试' ? 'bg-blue-100 text-blue-600' : 'bg-purple-100 text-purple-600'}`}>
                {assessment.type}
              </div>
              <div className={`px-3 py-1 rounded-full text-sm ${assessment.difficulty === '初级' ? 'bg-green-100 text-green-600' : assessment.difficulty === '中级' ? 'bg-yellow-100 text-yellow-600' : 'bg-red-100 text-red-600'}`}>
                {assessment.difficulty}
              </div>
            </div>
            <h1 className="text-2xl font-bold mb-4">{assessment.title}</h1>
            <div className="space-y-2 mb-6">
              <div className="flex items-center gap-2 text-gray-600">
                <Clock size={16} />
                <span>{assessment.duration} 分钟</span>
              </div>
              <div className="flex items-center gap-2 text-gray-600">
                <BookOpen size={16} />
                <span>{assessment.questions} 道题目</span>
              </div>
              <div className="flex items-center gap-2 text-gray-600">
                <Award size={16} />
                <span>及格分数: {assessment.passingScore}分</span>
              </div>
            </div>
          </div>

          {/* 测评内容 */}
          <div className="p-6">
            {!isSubmitted ? (
              <div>
                {/* 题目 */}
                <div className="mb-8">
                  <h3 className="font-semibold text-lg mb-4">
                    第 {currentQuestion + 1} 题
                  </h3>
                  <p className="text-gray-800 mb-6">
                    {assessment.questionsList[currentQuestion].question}
                  </p>
                  <div className="space-y-3">
                    {assessment.questionsList[currentQuestion].options.map((option, index) => (
                      <div key={index} className="flex items-center">
                        <input
                          type="radio"
                          id={`option-${index}`}
                          name={`question-${currentQuestion}`}
                          checked={answers[currentQuestion] === index}
                          onChange={() => handleAnswerChange(currentQuestion, index)}
                          className="mr-3"
                        />
                        <label htmlFor={`option-${index}`} className="text-gray-700 cursor-pointer">
                          {option}
                        </label>
                      </div>
                    ))}
                  </div>
                </div>

                {/* 导航按钮 */}
                <div className="flex justify-between">
                  <button
                    onClick={handlePrevQuestion}
                    disabled={currentQuestion === 0}
                    className="px-6 py-2 border border-gray-300 text-gray-700 font-semibold rounded-md hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    上一题
                  </button>
                  {currentQuestion === assessment.questionsList.length - 1 ? (
                    <button
                      onClick={handleSubmit}
                      className="px-6 py-2 bg-blue-600 text-white font-semibold rounded-md hover:bg-blue-700 transition-colors"
                    >
                      提交测评
                    </button>
                  ) : (
                    <button
                      onClick={handleNextQuestion}
                      className="px-6 py-2 bg-blue-600 text-white font-semibold rounded-md hover:bg-blue-700 transition-colors"
                    >
                      下一题
                    </button>
                  )}
                </div>
              </div>
            ) : (
              /* 测评结果 */
              <div className="text-center py-12">
                <div className={`w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6 ${passed ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'}`}>
                  <Award size={48} />
                </div>
                <h2 className="text-3xl font-bold mb-4">
                  {passed ? '恭喜通过！' : '未通过'}
                </h2>
                <p className="text-xl mb-2">
                  你的得分：<span className="font-bold">{score}</span> / 100
                </p>
                <p className="text-gray-600 mb-8">
                  及格分数：{assessment.passingScore}分
                </p>
                <div className="flex justify-center gap-4">
                  <Link to="/assessment" className="px-6 py-2 border border-gray-300 text-gray-700 font-semibold rounded-md hover:bg-gray-50 transition-colors">
                    返回测评中心
                  </Link>
                  <Link to="/courses" className="px-6 py-2 bg-blue-600 text-white font-semibold rounded-md hover:bg-blue-700 transition-colors">
                    继续学习
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AssessmentDetail;