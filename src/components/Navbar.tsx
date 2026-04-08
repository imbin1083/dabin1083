import { motion } from 'motion/react';
import { Menu, X, BarChart2, Heart, Zap, Target, BookOpen } from 'lucide-react';
import { useState } from 'react';
import { cn } from '@/src/lib/utils';

const navItems = [
  { name: '시장 현황', href: '#market', icon: BarChart2 },
  { name: '소비 심리', href: '#psychology', icon: Heart },
  { name: '트렌드', href: '#trends', icon: Zap },
  { name: '전략', href: '#strategy', icon: Target },
  { name: '사례', href: '#cases', icon: BookOpen },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-black/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">M</span>
            </div>
            <span className="font-bold text-xl tracking-tight hidden sm:block">MZ Character Insight</span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="text-sm font-medium text-gray-600 hover:text-black transition-colors"
              >
                {item.name}
              </a>
            ))}
            <button className="bg-black text-white px-4 py-2 rounded-full text-sm font-medium hover:bg-gray-800 transition-colors">
              분석 리포트 다운로드
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="p-2">
              {isOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-white border-b border-black/5 px-4 py-4 space-y-2"
        >
          {navItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              onClick={() => setIsOpen(false)}
              className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 text-gray-700 font-medium"
            >
              <item.icon size={20} />
              {item.name}
            </a>
          ))}
        </motion.div>
      )}
    </nav>
  );
}
