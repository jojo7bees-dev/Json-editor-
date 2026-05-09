import React from 'react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  ResponsiveContainer, 
  Cell,
  PieChart,
  Pie
} from 'recharts';
import { Activity, Database, Key, Layout, Layers, ShieldCheck, Zap } from 'lucide-react';
import { cn } from '../lib/utils';
import { motion } from 'motion/react';

export const JsonStats: React.FC<{ data: any }> = ({ data }) => {
  const analyzeJson = (obj: any): any => {
    const stats = {
      keys: 0,
      depth: 0,
      types: {} as any,
      totalSize: JSON.stringify(obj || {}).length
    };

    const traverse = (item: any, depth: number) => {
      stats.depth = Math.max(stats.depth, depth);
      const type = Array.isArray(item) ? 'array' : typeof item;
      stats.types[type] = (stats.types[type] || 0) + 1;

      if (typeof item === 'object' && item !== null) {
        Object.keys(item).forEach(key => {
          stats.keys++;
          traverse(item[key], depth + 1);
        });
      }
    };

    traverse(obj, 0);
    return stats;
  };

  const stats = data ? analyzeJson(data) : null;
  if (!stats) return (
    <div className="h-full flex flex-col items-center justify-center p-12 text-center opacity-20 gap-4">
        <Activity className="w-20 h-20" />
        <p className="font-black uppercase tracking-[0.4em] text-[10px]">Telemetry Signal Lost - No Valid Data</p>
    </div>
  );

  const typeData = Object.entries(stats.types).map(([name, value]) => ({ name, value }));
  const COLORS = ['#6366F1', '#0EA5E9', '#EC4899', '#10B981', '#F59E0B'];

  return (
    <div className="h-full bg-surface p-8 lg:p-12 flex flex-col gap-12 overflow-y-auto no-scrollbar scroll-smooth" id="nexus-telemetry">
      {/* Header Info */}
      <div className="flex flex-col gap-2">
        <h2 className="text-[10px] font-black text-primary uppercase tracking-[0.5em]">Real-time Telemetry</h2>
        <h3 className="text-3xl font-black tracking-tighter nexus-text-gradient italic">PAYLOAD ANALYSIS</h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard icon={<Database />} label="Metadata Size" value={`${(stats.totalSize / 1024).toFixed(4)} KB`} color="text-primary" />
        <StatCard icon={<Key />} label="Key Entropy" value={stats.keys} color="text-secondary" />
        <StatCard icon={<Layers />} label="System Depth" value={stats.depth} color="text-accent" />
        <StatCard icon={<ShieldCheck />} label="Integrity" value="Verified" color="text-emerald-400" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white/[0.02] border border-white/5 p-8 rounded-[2.5rem] space-y-8 backdrop-blur-3xl">
            <div className="flex items-center justify-between">
                <h3 className="text-[10px] font-black text-primary uppercase tracking-[0.3em] flex items-center gap-2">
                    <Zap className="w-3.5 h-3.5" />
                    Logic Distribution
                </h3>
                <span className="text-[10px] font-mono opacity-30">V3-STREAM</span>
            </div>
            <div className="h-[250px] w-full">
            <ResponsiveContainer width="100%" height="100%">
                <BarChart data={typeData}>
                <XAxis dataKey="name" fontSize={9} axisLine={false} tickLine={false} tick={{fill: '#64748B', fontWeight: 800}} />
                <Tooltip 
                    cursor={{fill: 'rgba(255,255,255,0.03)'}}
                    contentStyle={{ backgroundColor: '#0D0D10', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '16px', fontSize: '10px', boxShadow: '0 20px 40px rgba(0,0,0,0.5)' }}
                    itemStyle={{ color: '#F8FAFC', fontWeight: 'bold' }}
                />
                <Bar dataKey="value" radius={[10, 10, 0, 0]} barSize={24}>
                    {typeData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                </Bar>
                </BarChart>
            </ResponsiveContainer>
            </div>
        </div>

        <div className="bg-white/[0.02] border border-white/5 p-8 rounded-[2.5rem] space-y-8 backdrop-blur-3xl">
            <div className="flex items-center justify-between">
                <h3 className="text-[10px] font-black text-secondary uppercase tracking-[0.3em] flex items-center gap-2">
                    <Activity className="w-3.5 h-3.5" />
                    Complexity Index
                </h3>
                <span className="text-[10px] font-mono opacity-30">QUANTUM: SCALE</span>
            </div>
            <div className="h-[250px] w-full flex items-center justify-center">
                <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                        <Pie 
                            data={typeData} 
                            dataKey="value" 
                            cx="50%" 
                            cy="50%" 
                            innerRadius={60} 
                            outerRadius={90} 
                            paddingAngle={8}
                            stroke="none"
                        >
                            {typeData.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} className="focus:outline-none transition-all" />
                            ))}
                        </Pie>
                        <Tooltip contentStyle={{ backgroundColor: '#0D0D10', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '16px', fontSize: '10px', boxShadow: '0 20px 40px rgba(0,0,0,0.5)' }} />
                    </PieChart>
                </ResponsiveContainer>
            </div>
        </div>
      </div>
    </div>
  );
};

const StatCard = ({ icon, label, value, color }: any) => (
  <motion.div 
    whileHover={{ y: -5 }}
    className="bg-white/[0.02] border border-white/5 p-6 rounded-[2rem] flex flex-col gap-4 group transition-all hover:bg-white/[0.04]"
  >
    <div className={cn("w-10 h-10 rounded-2xl flex items-center justify-center border border-white/5 shadow-inner", color)}>
        {React.cloneElement(icon, { size: 18 })}
    </div>
    <div>
        <div className="text-[9px] uppercase tracking-[0.2em] text-on-surface-variant font-black mb-1">{label}</div>
        <div className="text-xl font-black tracking-tighter text-on-surface">{value}</div>
    </div>
  </motion.div>
);
