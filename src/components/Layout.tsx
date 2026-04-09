import { Outlet, Link, useLocation } from 'react-router-dom';
import { Menu, X, User, Book, Code, Award, UserCircle } from 'lucide-react';
import { useState } from 'react';

const Layout = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { path: '/', label: '首页', icon: <HomeIcon /> },
    { path: '/courses', label: '课程', icon: <Book size={18} /> },
    { path: '/practice', label: '练习', icon: <Code size={18} /> },
    { path: '/assessment', label: '测评', icon: <TestIcon /> },
    { path: '/achievements', label: '成就', icon: <Award size={18} /> },
    { path: '/profile', label: '个人中心', icon: <UserCircle size={18} /> },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      {/* 导航栏 */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <Link to="/" className="flex items-center gap-2">
            <div className="h-8 w-8 text-blue-600">
              <DataIcon />
            </div>
            <span className="text-xl font-bold text-blue-600">DataLearn</span>
          </Link>

          {/* 桌面导航 */}
          <nav className="hidden md:flex items-center space-x-6">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`flex items-center gap-1 px-3 py-2 rounded-md transition-colors ${location.pathname === link.path ? 'bg-blue-50 text-blue-600' : 'text-gray-700 hover:bg-gray-100'}`}
              >
                {link.icon}
                <span>{link.label}</span>
              </Link>
            ))}
            <Link to="/login" className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors">
              登录
            </Link>
          </nav>

          {/* 移动端菜单按钮 */}
          <button
            className="md:hidden text-gray-700"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* 移动端导航菜单 */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t">
            <div className="container mx-auto px-4 py-4 flex flex-col space-y-3">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`flex items-center gap-2 px-4 py-3 rounded-md ${location.pathname === link.path ? 'bg-blue-50 text-blue-600' : 'text-gray-700'}`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {link.icon}
                  <span>{link.label}</span>
                </Link>
              ))}
              <Link to="/login" className="px-4 py-3 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors text-center">
                登录
              </Link>
            </div>
          </div>
        )}
      </header>

      {/* 主内容 */}
      <main className="flex-grow">
        <Outlet />
      </main>

      {/* 页脚 */}
      <footer className="bg-gray-50 border-t py-8">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="h-6 w-6 text-blue-600">
                  <DataIcon />
                </div>
                <span className="text-lg font-bold text-blue-600">DataLearn</span>
              </div>
              <p className="text-gray-600 text-sm">
                基于Python的数据分析在线教育平台，为商务数据分析与应用专业学生提供完整的学习体验。
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-4">课程中心</h3>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><Link to="/courses" className="hover:text-blue-600">所有课程</Link></li>
                <li><Link to="/courses" className="hover:text-blue-600">热门课程</Link></li>
                <li><Link to="/courses" className="hover:text-blue-600">新课推荐</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">学习资源</h3>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><Link to="/practice" className="hover:text-blue-600">练习中心</Link></li>
                <li><Link to="/assessment" className="hover:text-blue-600">测评中心</Link></li>
                <li><Link to="/achievements" className="hover:text-blue-600">成就系统</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">关于我们</h3>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><a href="#" className="hover:text-blue-600">联系我们</a></li>
                <li><a href="#" className="hover:text-blue-600">隐私政策</a></li>
                <li><a href="#" className="hover:text-blue-600">使用条款</a></li>
              </ul>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t text-center text-sm text-gray-500">
            © 2026 DataLearn. 保留所有权利。
          </div>
        </div>
      </footer>
    </div>
  );
};

// 自定义图标组件
const HomeIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
    <polyline points="9 22 9 12 15 12 15 22"/>
  </svg>
);

const TestIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 12h6"/>
    <path d="M12 9v6"/>
    <path d="M19.4 15a1 1 0 0 0 .6-1.6L13.6 6a1 1 0 0 0-1.2 0L4 13.4a1 1 0 0 0 .6 1.6l1.4.3a1 1 0 0 1 .8.8l.3 1.4a1 1 0 0 0 1.6.6l6.8-5.8a1 1 0 0 0 0-1.2z"/>
  </svg>
);

const DataIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M2 12h20"/>
    <path d="M2 6h20"/>
    <path d="M2 18h20"/>
  </svg>
);

export default Layout;