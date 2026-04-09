import { useState } from 'react';
import { Award, Trophy, Medal, Users, ChevronRight } from 'lucide-react';

const Achievements = () => {
  const [activeTab, setActiveTab] = useState('badges');

  // 模拟徽章数据
  const badges = [
    {
      id: 1,
      name: 'Python初学者',
      description: '完成Python基础语法课程',
      icon: '🐍',
      earnedAt: '2026-04-01',
      unlocked: true
    },
    {
      id: 2,
      name: '数据分析入门',
      description: '完成Pandas数据处理课程',
      icon: '📊',
      earnedAt: '2026-04-05',
      unlocked: true
    },
    {
      id: 3,
      name: '可视化大师',
      description: '完成Matplotlib数据可视化课程',
      icon: '🎨',
      earnedAt: null,
      unlocked: false
    },
    {
      id: 4,
      name: '机器学习新手',
      description: '完成机器学习基础课程',
      icon: '🤖',
      earnedAt: null,
      unlocked: false
    },
    {
      id: 5,
      name: '练习达人',
      description: '完成10个编程练习',
      icon: '💪',
      earnedAt: '2026-04-08',
      unlocked: true
    },
    {
      id: 6,
      name: '测评高手',
      description: '通过5个测评',
      icon: '🏆',
      earnedAt: null,
      unlocked: false
    }
  ];

  // 模拟排行榜数据
  const leaderboard = [
    {
      id: 1,
      name: '张三',
      score: 1250,
      rank: 1
    },
    {
      id: 2,
      name: '李四',
      score: 1120,
      rank: 2
    },
    {
      id: 3,
      name: '王五',
      score: 980,
      rank: 3
    },
    {
      id: 4,
      name: '赵六',
      score: 850,
      rank: 4
    },
    {
      id: 5,
      name: '你',
      score: 720,
      rank: 5
    }
  ];

  // 模拟认证数据
  const certifications = [
    {
      id: 1,
      title: 'Python数据分析基础认证',
      issueDate: '2026-04-01',
      expiryDate: '2029-04-01',
      certificateId: 'DATA-2026-0001'
    },
    {
      id: 2,
      title: 'Pandas数据处理认证',
      issueDate: '2026-04-05',
      expiryDate: '2029-04-05',
      certificateId: 'DATA-2026-0002'
    }
  ];

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-8">成就系统</h1>

      {/* 标签页 */}
      <div className="border-b border-gray-200 mb-8">
        <div className="flex space-x-8">
          <button 
            onClick={() => setActiveTab('badges')}
            className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${activeTab === 'badges' ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-600 hover:text-gray-900'}`}
          >
            我的徽章
          </button>
          <button 
            onClick={() => setActiveTab('leaderboard')}
            className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${activeTab === 'leaderboard' ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-600 hover:text-gray-900'}`}
          >
            排行榜
          </button>
          <button 
            onClick={() => setActiveTab('certifications')}
            className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${activeTab === 'certifications' ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-600 hover:text-gray-900'}`}
          >
            学习认证
          </button>
        </div>
      </div>

      {/* 标签页内容 */}
      {activeTab === 'badges' && (
        <div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {badges.map((badge) => (
              <div key={badge.id} className={`rounded-lg p-6 flex flex-col items-center text-center ${badge.unlocked ? 'bg-white shadow-sm' : 'bg-gray-100 opacity-50'}`}>
                <div className="w-16 h-16 rounded-full flex items-center justify-center text-2xl mb-4">
                  {badge.icon}
                </div>
                <h3 className="font-semibold text-lg mb-2">{badge.name}</h3>
                <p className="text-gray-600 text-sm mb-3">{badge.description}</p>
                {badge.unlocked ? (
                  <span className="text-xs text-gray-500">获得于 {badge.earnedAt}</span>
                ) : (
                  <span className="text-xs text-gray-500">未解锁</span>
                )}
              </div>
            ))}
          </div>
          <div className="mt-8 bg-white rounded-lg shadow-sm p-6">
            <h3 className="font-semibold text-lg mb-4">徽章进度</h3>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-sm font-medium">Python初学者</span>
                  <span className="text-sm text-gray-600">100%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-blue-600 h-2 rounded-full" style={{ width: '100%' }}></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-sm font-medium">数据分析入门</span>
                  <span className="text-sm text-gray-600">100%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-blue-600 h-2 rounded-full" style={{ width: '100%' }}></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-sm font-medium">可视化大师</span>
                  <span className="text-sm text-gray-600">60%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-blue-600 h-2 rounded-full" style={{ width: '60%' }}></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-sm font-medium">机器学习新手</span>
                  <span className="text-sm text-gray-600">20%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-blue-600 h-2 rounded-full" style={{ width: '20%' }}></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'leaderboard' && (
        <div className="bg-white rounded-lg shadow-sm overflow-hidden">
          <div className="p-6 border-b border-gray-200">
            <h3 className="font-semibold text-lg">学习排行榜</h3>
            <p className="text-gray-600 text-sm">基于学习积分排名</p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">排名</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">用户</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">积分</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">操作</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {leaderboard.map((user) => (
                  <tr key={user.id} className={user.name === '你' ? 'bg-blue-50' : ''}>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        {user.rank === 1 && <Trophy size={16} className="text-yellow-500 mr-2" />}
                        {user.rank === 2 && <Medal size={16} className="text-gray-400 mr-2" />}
                        {user.rank === 3 && <Award size={16} className="text-orange-700 mr-2" />}
                        <span className="font-medium">{user.rank}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="w-8 h-8 rounded-full bg-gray-300 flex items-center justify-center mr-3">
                          {user.name.charAt(0)}
                        </div>
                        <span className={user.name === '你' ? 'font-semibold text-blue-600' : 'font-medium'}>
                          {user.name}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="font-semibold">{user.score}</span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-blue-600">
                      {user.name !== '你' && (
                        <button className="flex items-center hover:underline">
                          查看详情
                          <ChevronRight size={14} className="ml-1" />
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === 'certifications' && (
        <div className="space-y-6">
          {certifications.map((cert) => (
            <div key={cert.id} className="bg-white rounded-lg shadow-sm overflow-hidden">
              <div className="p-6 border-b border-gray-200">
                <h3 className="font-semibold text-lg">{cert.title}</h3>
              </div>
              <div className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <p className="text-gray-500 text-sm mb-1">证书编号</p>
                    <p className="font-medium">{cert.certificateId}</p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-sm mb-1">颁发日期</p>
                    <p className="font-medium">{cert.issueDate}</p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-sm mb-1">有效期至</p>
                    <p className="font-medium">{cert.expiryDate}</p>
                  </div>
                  <div className="flex items-end">
                    <button className="px-4 py-2 bg-blue-600 text-white font-semibold rounded-md hover:bg-blue-700 transition-colors">
                      查看证书
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
          <div className="bg-white rounded-lg shadow-sm p-6 text-center">
            <h3 className="font-semibold text-lg mb-4">即将获得的认证</h3>
            <p className="text-gray-600 mb-6">完成以下课程即可获得相应认证</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="border border-gray-200 rounded-md p-4">
                <h4 className="font-medium mb-2">Matplotlib数据可视化认证</h4>
                <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
                  <div className="bg-blue-600 h-2 rounded-full" style={{ width: '60%' }}></div>
                </div>
                <p className="text-sm text-gray-600">完成进度: 60%</p>
              </div>
              <div className="border border-gray-200 rounded-md p-4">
                <h4 className="font-medium mb-2">机器学习基础认证</h4>
                <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
                  <div className="bg-blue-600 h-2 rounded-full" style={{ width: '20%' }}></div>
                </div>
                <p className="text-sm text-gray-600">完成进度: 20%</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Achievements;