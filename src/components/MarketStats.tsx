import { motion } from 'motion/react';
import { TrendingUp, Users, ShoppingBag, Globe } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

const data = [
  { year: '2018', value: 12.2 },
  { year: '2019', value: 13.1 },
  { year: '2020', value: 13.6 },
  { year: '2021', value: 14.5 },
  { year: '2022', value: 15.3 },
  { year: '2023', value: 16.2 },
];

const stats = [
  { label: '시장 규모', value: '16.2조', suffix: '원', icon: TrendingUp, color: 'bg-blue-500' },
  { label: 'MZ세대 비중', value: '85', suffix: '%', icon: Users, color: 'bg-purple-500' },
  { label: '연평균 성장률', value: '7.8', suffix: '%', icon: ShoppingBag, color: 'bg-pink-500' },
  { label: '글로벌 확장성', value: 'High', suffix: '', icon: Globe, color: 'bg-orange-500' },
];

export function MarketStats() {
  return (
    <section id="market" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-16">
          <h2 className="text-4xl font-black font-display mb-4">시장 성장 지표</h2>
          <p className="text-gray-600 max-w-2xl">
            국내 캐릭터 IP 산업은 MZ세대의 강력한 팬덤과 디지털 자아 표현 욕구를 동력으로 독자적 거대 생태계로 진화했습니다.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Stats Grid */}
          <div className="lg:col-span-1 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="bg-white p-6 rounded-3xl border border-black/5 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className={stat.color + " w-10 h-10 rounded-xl flex items-center justify-center text-white mb-4"}>
                  <stat.icon size={20} />
                </div>
                <p className="text-sm font-medium text-gray-500 mb-1">{stat.label}</p>
                <div className="flex items-baseline gap-1">
                  <span className="text-3xl font-black">{stat.value}</span>
                  <span className="text-lg font-bold text-gray-400">{stat.suffix}</span>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Chart Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="lg:col-span-2 bg-white p-8 rounded-[2.5rem] border border-black/5 shadow-sm"
          >
            <div className="flex justify-between items-center mb-8">
              <div>
                <h3 className="text-xl font-bold">연도별 시장 규모 추이</h3>
                <p className="text-sm text-gray-500">(단위: 조 원)</p>
              </div>
              <div className="flex gap-2">
                <div className="flex items-center gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-purple-500" />
                  <span className="text-xs font-medium text-gray-500">Market Size</span>
                </div>
              </div>
            </div>

            <div className="h-[350px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data} margin={{ top: 20, right: 30, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                  <XAxis 
                    dataKey="year" 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fontSize: 12, fontWeight: 600, fill: '#999' }}
                    dy={10}
                  />
                  <YAxis 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fontSize: 12, fontWeight: 600, fill: '#999' }}
                  />
                  <Tooltip 
                    cursor={{ fill: '#f8f8f8' }}
                    contentStyle={{ 
                      borderRadius: '16px', 
                      border: 'none', 
                      boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)',
                      padding: '12px'
                    }}
                  />
                  <Bar dataKey="value" radius={[10, 10, 0, 0]} barSize={40}>
                    {data.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={index === data.length - 1 ? '#8b5cf6' : '#e5e7eb'} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
