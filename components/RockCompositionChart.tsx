'use client';

import { WellDataPoint } from '@/types';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';

interface RockCompositionChartProps {
  data: WellDataPoint[];
}

export default function RockCompositionChart({ data }: RockCompositionChartProps) {
  // Smooth sampling for performance
  const samplingRate = data.length > 300 ? 6 : data.length > 150 ? 4 : 1;
  const sampled = data.filter((_, i) => i % samplingRate === 0);

  const chartData = sampled.map((p) => ({
    depth: p.depth,
    SAND: (p.sand || 0) * 100,
    SHAL: (p.shal || 0) * 100,
    LS: (p.ls || 0) * 100,
    DOL: (p.dol || 0) * 100,
  }));

  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart
        data={chartData}
        layout="vertical"
        barSize={10}
        margin={{ top: 10, right: 20, left: 0, bottom: 10 }}
      >
        {/* Soft grid lines */}
        <CartesianGrid stroke="#e6e6e6" horizontal={false} />

        {/* X Axis (Percentage) */}
        <XAxis
          type="number"
          domain={[0, 100]}
          stroke="#8A8A8A"
          tick={{ fill: '#8A8A8A', fontSize: 12 }}
         
        />

        {/* Y Axis (Depth) */}
        <YAxis
          type="number"
          dataKey="depth"
          reversed
          stroke="#8A8A8A"
          tick={{ fill: '#8A8A8A', fontSize: 11 }}
          width={55}
        />

        {/* Tooltip that matches your screenshot */}
        <Tooltip
          cursor={{ fill: 'rgba(0,0,0,0.04)' }}
          contentStyle={{
            backgroundColor: '#111827',
            borderRadius: '8px',
            border: '1px solid rgba(255,255,255,0.05)',
            color: '#fff',
            padding: '8px 10px',
            fontSize: 12,
          }}
          formatter={(v: number) => `${v.toFixed(1)}%`}
          labelFormatter={(depth) => `Depth: ${depth} ft`}
        />

        {/* Clean legend matching screenshot */}
        <Legend
          wrapperStyle={{
            paddingTop: 5,
            fontSize: 12,
            color: '#6B7280',
          }}
        />

        {/* Bar Colors (muted pastel tones like your screenshot) */}
        <Bar dataKey="SAND" stackId="a" fill="#60A5FA" radius={[0, 4, 4, 0]} />
        <Bar dataKey="SHAL" stackId="a" fill="#A78BFA" radius={[0, 4, 4, 0]} />
        <Bar dataKey="LS" stackId="a" fill="#34D399" radius={[0, 4, 4, 0]} />
        <Bar dataKey="DOL" stackId="a" fill="#FBBF24" radius={[0, 4, 4, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
}
