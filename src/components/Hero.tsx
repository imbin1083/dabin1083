import { motion } from 'motion/react';
import { ArrowRight, Sparkles } from 'lucide-react';

export function Hero() {
  return (
    <section className="relative pt-32 pb-20 overflow-hidden">
      {/* Background Accents */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full -z-10">
        <div className="absolute top-20 left-10 w-64 h-64 bg-yellow-200 rounded-full blur-3xl opacity-30 animate-pulse" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-200 rounded-full blur-3xl opacity-30 animate-pulse delay-700" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-black text-white text-xs font-bold uppercase tracking-widest mb-8"
        >
          <Sparkles size={14} className="text-yellow-400" />
          2024 Industry Report
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-6xl md:text-8xl font-black font-display tracking-tighter leading-[0.9] mb-8"
        >
          MZ세대 캐릭터 IP <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-500">
            산업 생태계 분석
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="max-w-2xl mx-auto text-xl text-gray-600 mb-12 leading-relaxed"
        >
          팬덤 경제와 디지털 자아 표현이 만들어낸 16.2조 원 규모의 <br className="hidden md:block" />
          독자적 캐릭터 생태계를 탐구합니다.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href="#market"
            className="group relative px-8 py-4 bg-black text-white rounded-2xl font-bold text-lg overflow-hidden transition-all hover:scale-105 active:scale-95"
          >
            <span className="relative z-10 flex items-center gap-2">
              분석 시작하기 <ArrowRight className="group-hover:translate-x-1 transition-transform" />
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-500 opacity-0 group-hover:opacity-100 transition-opacity" />
          </a>
          <button className="px-8 py-4 bg-white border-2 border-black text-black rounded-2xl font-bold text-lg hover:bg-gray-50 transition-colors">
            주요 지표 보기
          </button>
        </motion.div>
      </div>

      {/* Marquee-like element */}
      <div className="mt-24 border-y border-black/5 py-8 overflow-hidden whitespace-nowrap">
        <motion.div
          animate={{ x: [0, -1000] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="flex gap-20 items-center"
        >
          {[...Array(10)].map((_, i) => (
            <div key={i} className="flex gap-20 items-center">
              <span className="text-4xl font-black text-gray-200 uppercase">Fandom Economy</span>
              <span className="text-4xl font-black text-gray-200 uppercase">Digital Persona</span>
              <span className="text-4xl font-black text-gray-200 uppercase">IP Strategy</span>
              <span className="text-4xl font-black text-gray-200 uppercase">MZ Generation</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
