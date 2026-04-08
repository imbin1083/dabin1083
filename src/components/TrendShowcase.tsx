import { motion } from 'motion/react';
import { Palette, Scissors, Zap, Star } from 'lucide-react';

export function TrendShowcase() {
  return (
    <section id="trends" className="py-24 bg-black text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-white text-xs font-bold uppercase tracking-widest mb-6">
              <Zap size={14} className="text-yellow-400" />
              New Trend
            </div>
            <h2 className="text-5xl md:text-6xl font-black font-display mb-8 leading-tight">
              인디 캐릭터 & <br />
              <span className="text-yellow-400">채꾸 문화</span>
            </h2>
            <p className="text-gray-400 text-lg mb-10 leading-relaxed">
              완벽한 미학보다 창작자의 독립적 세계관과 '솔직함'이 돋보이는 인디 캐릭터가 시장을 주도하고 있습니다. 
              '채꾸(소지품 꾸미기)'는 굿즈를 단순 소장품에서 '표현의 재료'로 확장시킨 새로운 문화입니다.
            </p>

            <div className="space-y-6">
              {[
                { title: '솔직함의 미학', desc: '정교하지 않은 드로잉과 하찮은 귀여움', icon: Palette },
                { title: '커스터마이징', desc: '자신만의 개성을 표현하는 소지품 꾸미기', icon: Scissors },
                { title: '독립적 세계관', desc: '거대 자본이 아닌 창작자의 고유한 스토리', icon: Star },
              ].map((item, i) => (
                <motion.div 
                  key={item.title}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  viewport={{ once: true }}
                  className="flex gap-4 items-start"
                >
                  <div className="mt-1 w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-yellow-400 shrink-0">
                    <item.icon size={20} />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg">{item.title}</h4>
                    <p className="text-gray-500 text-sm">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotate: 5 }}
            whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            {/* Decorative elements */}
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-purple-500/20 rounded-full blur-3xl" />
            <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-yellow-500/20 rounded-full blur-3xl" />
            
            <div className="relative grid grid-cols-2 gap-4">
              <div className="space-y-4 pt-12">
                <div className="aspect-[4/5] bg-gray-800 rounded-3xl overflow-hidden border border-white/10">
                  <img 
                    src="https://picsum.photos/seed/character1/400/500" 
                    alt="Character Trend" 
                    className="w-full h-full object-cover opacity-80 hover:opacity-100 transition-opacity"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="aspect-square bg-gray-800 rounded-3xl overflow-hidden border border-white/10">
                  <img 
                    src="https://picsum.photos/seed/character2/400/400" 
                    alt="Character Trend" 
                    className="w-full h-full object-cover opacity-80 hover:opacity-100 transition-opacity"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
              <div className="space-y-4">
                <div className="aspect-square bg-gray-800 rounded-3xl overflow-hidden border border-white/10">
                  <img 
                    src="https://picsum.photos/seed/character3/400/400" 
                    alt="Character Trend" 
                    className="w-full h-full object-cover opacity-80 hover:opacity-100 transition-opacity"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="aspect-[4/5] bg-gray-800 rounded-3xl overflow-hidden border border-white/10">
                  <img 
                    src="https://picsum.photos/seed/character4/400/500" 
                    alt="Character Trend" 
                    className="w-full h-full object-cover opacity-80 hover:opacity-100 transition-opacity"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
