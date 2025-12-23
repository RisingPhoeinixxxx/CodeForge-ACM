import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, Cell } from 'recharts';
import Icon from '../../../components/AppIcon';

const PerformanceComparison = ({ data, title, metric }) => {
  const colors = ['var(--color-primary)', 'var(--color-accent)', 'var(--color-success)', 'var(--color-warning)'];

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload?.length) {
      return (
        <div className="bg-card border border-primary/20 rounded-lg p-3 shadow-lg">
          <p className="text-sm text-foreground font-semibold mb-1">{payload?.[0]?.payload?.name}</p>
          <p className="text-xs text-primary">
            {metric}: {payload?.[0]?.value}
          </p>
          <p className="text-xs text-muted-foreground mt-1">
            Improvement: {payload?.[0]?.payload?.improvement}
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="neon-border rounded-lg p-6 bg-card glow-effect">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-bold text-foreground font-headline">{title}</h3>
        <div className="flex items-center gap-2 px-3 py-1 rounded-lg bg-primary/10">
          <Icon name="TrendingUp" size={16} color="var(--color-primary)" />
          <span className="text-xs font-semibold text-primary">Performance Metrics</span>
        </div>
      </div>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" opacity={0.1} />
          <XAxis dataKey="name" stroke="var(--color-muted-foreground)" style={{ fontSize: '12px' }} />
          <YAxis stroke="var(--color-muted-foreground)" style={{ fontSize: '12px' }} />
          <Tooltip content={<CustomTooltip />} />
          <Legend wrapperStyle={{ fontSize: '12px' }} />
          <Bar dataKey="value" radius={[8, 8, 0, 0]}>
            {data?.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={colors?.[index % colors?.length]} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
      <div className="mt-4 grid grid-cols-2 gap-3">
        {data?.map((item, index) => (
          <div key={index} className="flex items-center gap-2 p-2 rounded-lg bg-muted/5">
            <div className="w-3 h-3 rounded" style={{ backgroundColor: colors?.[index % colors?.length] }} />
            <span className="text-xs text-muted-foreground">{item?.name}: {item?.improvement}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PerformanceComparison;