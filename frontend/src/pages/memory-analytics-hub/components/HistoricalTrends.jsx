import React, { useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

import Button from '../../../components/ui/Button';

const HistoricalTrends = ({ data, title }) => {
  const [timeRange, setTimeRange] = useState('24h');

  const timeRanges = [
    { value: '1h', label: '1 Hour' },
    { value: '24h', label: '24 Hours' },
    { value: '7d', label: '7 Days' },
    { value: '30d', label: '30 Days' }
  ];

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload?.length) {
      return (
        <div className="bg-card border border-primary/20 rounded-lg p-3 shadow-lg">
          <p className="text-sm text-foreground font-semibold mb-2">{label}</p>
          {payload?.map((entry, index) => (
            <p key={index} className="text-xs" style={{ color: entry?.color }}>
              {entry?.name}: {entry?.value}%
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="neon-border rounded-lg p-6 bg-card glow-effect">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-bold text-foreground font-headline">{title}</h3>
          <p className="text-xs text-muted-foreground mt-1">Historical performance analysis</p>
        </div>
        <div className="flex gap-2">
          {timeRanges?.map((range) => (
            <Button
              key={range?.value}
              variant={timeRange === range?.value ? 'default' : 'outline'}
              size="xs"
              onClick={() => setTimeRange(range?.value)}
            >
              {range?.label}
            </Button>
          ))}
        </div>
      </div>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
          <defs>
            <linearGradient id="colorCpu" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="var(--color-primary)" stopOpacity={0.3} />
              <stop offset="95%" stopColor="var(--color-primary)" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="colorMemory" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="var(--color-accent)" stopOpacity={0.3} />
              <stop offset="95%" stopColor="var(--color-accent)" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="colorCache" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="var(--color-success)" stopOpacity={0.3} />
              <stop offset="95%" stopColor="var(--color-success)" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" opacity={0.1} />
          <XAxis dataKey="time" stroke="var(--color-muted-foreground)" style={{ fontSize: '12px' }} />
          <YAxis stroke="var(--color-muted-foreground)" style={{ fontSize: '12px' }} />
          <Tooltip content={<CustomTooltip />} />
          <Legend wrapperStyle={{ fontSize: '12px' }} />
          <Line
            type="monotone"
            dataKey="cpu"
            stroke="var(--color-primary)"
            strokeWidth={2}
            dot={{ fill: 'var(--color-primary)', r: 3 }}
            activeDot={{ r: 5 }}
            fill="url(#colorCpu)"
          />
          <Line
            type="monotone"
            dataKey="memory"
            stroke="var(--color-accent)"
            strokeWidth={2}
            dot={{ fill: 'var(--color-accent)', r: 3 }}
            activeDot={{ r: 5 }}
            fill="url(#colorMemory)"
          />
          <Line
            type="monotone"
            dataKey="cache"
            stroke="var(--color-success)"
            strokeWidth={2}
            dot={{ fill: 'var(--color-success)', r: 3 }}
            activeDot={{ r: 5 }}
            fill="url(#colorCache)"
          />
        </LineChart>
      </ResponsiveContainer>
      <div className="mt-6 grid grid-cols-3 gap-4">
        <div className="p-3 rounded-lg bg-primary/5 border border-primary/20">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-3 h-3 rounded-full bg-primary" />
            <span className="text-xs text-muted-foreground">CPU Usage</span>
          </div>
          <p className="text-lg font-bold text-foreground">Avg: 67.3%</p>
          <p className="text-xs text-muted-foreground">Peak: 89.2%</p>
        </div>
        <div className="p-3 rounded-lg bg-accent/5 border border-accent/20">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-3 h-3 rounded-full bg-accent" />
            <span className="text-xs text-muted-foreground">Memory Usage</span>
          </div>
          <p className="text-lg font-bold text-foreground">Avg: 54.8%</p>
          <p className="text-xs text-muted-foreground">Peak: 78.5%</p>
        </div>
        <div className="p-3 rounded-lg bg-success/5 border border-success/20">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-3 h-3 rounded-full bg-success" />
            <span className="text-xs text-muted-foreground">Cache Hit Rate</span>
          </div>
          <p className="text-lg font-bold text-foreground">Avg: 94.2%</p>
          <p className="text-xs text-muted-foreground">Peak: 98.7%</p>
        </div>
      </div>
    </div>
  );
};

export default HistoricalTrends;