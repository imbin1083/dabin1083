import { motion } from 'motion/react';
import { Database, Users, Map, ShieldCheck } from 'lucide-react';

const strategies = [
  {
    title: '1st-Party 데이터 확보',
    desc: '캐릭터 IP를 활용해 고객의 직접적인 데이터를 확보하고 CRM을 강화합니다.',
    icon: Database,
    color: 'text-blue-500',
    bg: 'bg-blue-50'
  },
  {
    title: '창작자 플랫폼 활용',
    desc: '카카오 미니 이모티콘 스튜디오 등 플랫폼을 통한 브랜드 고유 페르소나 구축.',
    icon: Users,
    color: 'text-purple-500',
    bg: 'bg-purple-50'
  },
  {
    title: '오프라인 세계관 몰입',
    desc: '희소성 있는 오프라인 경험을 통해 브랜드 장기 충성도를 확보합니다.',
    icon: Map,
    color: 'text-pink-500',
    bg: 'bg-pink-50'
  },
  {
    title: 'Authenticity Marketing',
    desc: "정교한 미학보다 '진정성 있는 감정 공명'으로 승부하는 전략적 접근.",
    icon: ShieldCheck,
    color: 'text-orange-500',
    bg: 'bg-orange-50'
  }
];

export function StrategyGrid() {
  return (
    <section id="strategy" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div className="max-w-2xl">
            <h2 className="text-4xl font-black mb-4">캐릭터 IP 활용 전략</h2>
            <p className="text-gray-600">
              다양한 산업군에서 캐릭터 IP를 활용해 데이터 확보 및 브랜드 가치 제고를 꾀하고 있습니다.
              미래 캐릭터 산업의 핵심은 '단순 구매'가 아닌 '세계관의 공유'입니다.
            </p>
          </div>
          <div className="hidden md:block">
            <div className="px-6 py-3 bg-gray-100 rounded-2xl font-bold text-sm">
              Strategic Insights 2024
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {strategies.map((strategy, i) => (
            <motion.div
              key={strategy.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="group p-8 rounded-[2.5rem] border border-black/5 hover:border-black/10 hover:shadow-xl hover:shadow-gray-100 transition-all"
            >
              <div className="flex gap-6 items-start">
                <div className={`${strategy.bg} ${strategy.color} w-16 h-16 rounded-2xl flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform`}>
                  <strategy.icon size={32} />
                </div>
                <div>
                  <h3 className="text-2xl font-black mb-3">{strategy.title}</h3>
                  <p className="text-gray-600 leading-relaxed">
                    {strategy.desc}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
