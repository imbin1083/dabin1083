import { motion } from 'motion/react';
import { ExternalLink, TrendingUp } from 'lucide-react';

const cases = [
  {
    name: '카카오 미니 이모티콘',
    category: 'Platform Strategy',
    result: '창작자 생태계 확장 및 1st-party 데이터 확보',
    growth: '+120%',
    image: 'https://picsum.photos/seed/kakao/600/400'
  },
  {
    name: '최고심 (Choigosim)',
    category: 'Indie Character',
    result: '솔직하고 하찮은 귀여움으로 MZ세대 팬덤 확보',
    growth: '+350%',
    image: 'https://picsum.photos/seed/choi/600/400'
  },
  {
    name: '팝업스토어 희소성 전략',
    category: 'Offline Experience',
    result: '오프라인 몰입 경험을 통한 브랜드 충성도 강화',
    growth: '+85%',
    image: 'https://picsum.photos/seed/popup/600/400'
  }
];

export function CaseStudyList() {
  return (
    <section id="cases" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-black mb-4">주요 성공 사례</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            캐릭터 IP 전략의 실제 성과를 수치로 확인하세요.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {cases.map((item, i) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="bg-white rounded-[2rem] overflow-hidden border border-black/5 shadow-sm group"
            >
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={item.image} 
                  alt={item.name} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 left-4 px-3 py-1 bg-white/90 backdrop-blur-sm rounded-full text-[10px] font-bold uppercase tracking-wider">
                  {item.category}
                </div>
              </div>
              <div className="p-8">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-2xl font-black">{item.name}</h3>
                  <div className="flex items-center gap-1 text-green-600 font-bold">
                    <TrendingUp size={16} />
                    {item.growth}
                  </div>
                </div>
                <p className="text-gray-600 text-sm mb-6 leading-relaxed">
                  {item.result}
                </p>
                <button className="w-full py-3 border-2 border-black rounded-xl font-bold text-sm flex items-center justify-center gap-2 hover:bg-black hover:text-white transition-all">
                  상세 분석 보기 <ExternalLink size={14} />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="bg-black text-white py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
          <div>
            <h2 className="text-4xl font-black mb-6 leading-tight">
              캐릭터 IP는 <br />
              <span className="text-yellow-400">브랜드의 감정 언어</span>입니다.
            </h2>
            <p className="text-gray-400 max-w-md leading-relaxed">
              MZ세대가 캐릭터를 소비하는 것은 제품이 아니라 세계관을 구매하는 행위입니다. 
              브랜드는 '완벽한 디자인'보다 '진정성 있는 감정 공명'으로 승부해야 합니다.
            </p>
          </div>
          <div className="flex flex-col justify-end items-start md:items-end">
            <div className="space-y-4 text-left md:text-right">
              <p className="text-sm font-bold text-gray-500 uppercase tracking-widest">Contact for Insight</p>
              <p className="text-2xl font-black">dabin06030@gmail.com</p>
              <div className="flex gap-4 md:justify-end">
                {['LinkedIn', 'Twitter', 'Instagram'].map(social => (
                  <a key={social} href="#" className="text-gray-500 hover:text-white transition-colors text-sm font-bold">
                    {social}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-gray-500 text-xs font-medium">
          <p>© 2024 MZ Character IP Insight Report. All rights reserved.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
