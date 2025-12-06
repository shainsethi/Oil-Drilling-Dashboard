'use client';

import { WellDataPoint } from '@/types';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface GRChartProps {
  data: WellDataPoint[];
}

export default function GRChart({ data }: GRChartProps) {
  const chartData = data
    .filter(point => point.gr !== undefined && point.gr !== null)
    .map(point => ({
      depth: point.depth,
      GR: point.gr,
    }));

  if (chartData.length === 0) {
    return (
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', color: 'var(--text-secondary)' }}>
        No GR data available
      </div>
    );
  }

  return (
    <ResponsiveContainer width="100%" height="100%">
      <LineChart
        data={chartData}
        layout="vertical"
        margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
      >
        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
        <XAxis
          type="number"
          stroke="#a0aec0"
          tick={{ fill: '#a0aec0' , fontSize: 12 }}
        />
        <YAxis
          type="number"
          dataKey="depth"
          stroke="#a0aec0"
          tick={{ fill: '#a0aec0' , fontSize: 11 }}
         
          reversed
        />
        <Tooltip
          contentStyle={{
            backgroundColor: '#1a1f3a',
            border: '1px solid rgba(255,255,255,0.1)',
            borderRadius: '8px',
            color: '#ffffff'
          }}
        />
        <Line
          type="monotone"
          dataKey="GR"
          stroke="#4299e1"
          strokeWidth={2}
          dot={false}
        />
      </LineChart>
    </ResponsiveContainer>
  );
}
