import { motion } from 'motion/react';
import { Heart, Smile, User, Sparkles } from 'lucide-react';

const factors = [
  {
    title: '가심비 극대화',
    description: "실용성을 초월한 '정서적 위안'과 '재미'가 구매의 핵심 준거가 됩니다. 불확실한 미래보다 현재의 소소한 행복을 중시합니다.",
    icon: Heart,
    color: 'from-pink-400 to-rose-500',
    tag: 'Emotional Value'
  },
  {
    title: '디지털 페르소나',
    description: '이모티콘은 현대인의 복잡한 감정의 결을 재치 있게 대변하는 수단입니다. 정교하지 않은 캐릭터에 자신의 감정을 투사합니다.',
    icon: User,
    color: 'from-blue-400 to-indigo-500',
    tag: 'Self Expression'
  },
  {
    title: '키덜트 × 덕심',
    description: "어린 시절의 향수를 현대적 감각으로 재해석한 '키덜트' 문화와 좋아하는 대상에 깊이 몰입하는 '덕질'이 결합되었습니다.",
    icon: Sparkles,
    color: 'from-purple-400 to-fuchsia-500',
    tag: 'Duk-Sim'
  },
  {
    title: '정서적 결합',
    description: '단순한 구매 행위를 넘어 캐릭터와의 정서적 유대감을 형성하며, 이는 강력한 브랜드 충성도로 이어집니다.',
    icon: Smile,
    color: 'from-yellow-400 to-orange-500',
    tag: 'Connection'
  }
];

export function PsychologyCards() {
  return (
    <section id="psychology" className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-black font-display mb-4">MZ세대의 심리적 소비 요인</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            캐릭터 소비는 단순한 구매 행위를 넘어 정서적 결합과 자아 투사라는 복합적 동기에서 기인합니다.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {factors.map((factor, i) => (
            <motion.div
              key={factor.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className="group relative bg-white p-8 rounded-[2rem] border border-black/5 shadow-sm overflow-hidden"
            >
              <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${factor.color} opacity-0 group-hover:opacity-10 transition-opacity rounded-bl-full`} />
              
              <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${factor.color} flex items-center justify-center text-white mb-6 shadow-lg shadow-gray-200`}>
                <factor.icon size={28} />
              </div>

              <span className="inline-block px-3 py-1 rounded-full bg-gray-100 text-[10px] font-bold uppercase tracking-wider text-gray-500 mb-4">
                {factor.tag}
              </span>

              <h3 className="text-2xl font-black mb-4">{factor.title}</h3>
              <p className="text-gray-600 leading-relaxed text-sm">
                {factor.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
