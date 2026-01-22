import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';

const mockData = [
  { name: 'Mon', burned: 420, consumed: 2100 },
  { name: 'Tue', burned: 550, consumed: 2200 },
  { name: 'Wed', burned: 380, consumed: 1900 },
  { name: 'Thu', burned: 620, consumed: 2300 },
  { name: 'Fri', burned: 700, consumed: 2400 },
  { name: 'Sat', burned: 480, consumed: 2000 },
  { name: 'Sun', burned: 350, consumed: 2500 },
];

interface CaloriesChartProps {
  title?: string;
}

const CaloriesChart: React.FC<CaloriesChartProps> = ({ title = 'Calories Overview' }) => {
  return (
    <div className="glass-card p-6 h-80">
      <h3 className="font-display font-semibold text-lg mb-4">{title}</h3>
      <ResponsiveContainer width="100%" height="85%">
        <BarChart data={mockData}>
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 15%, 20%)" />
          <XAxis 
            dataKey="name" 
            stroke="hsl(220, 10%, 55%)"
            tick={{ fill: 'hsl(220, 10%, 55%)', fontSize: 12 }}
          />
          <YAxis 
            stroke="hsl(220, 10%, 55%)"
            tick={{ fill: 'hsl(220, 10%, 55%)', fontSize: 12 }}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: 'hsl(220, 20%, 10%)',
              border: '1px solid hsl(220, 15%, 20%)',
              borderRadius: '8px',
            }}
          />
          <Bar 
            dataKey="burned" 
            fill="hsl(142, 76%, 50%)" 
            radius={[4, 4, 0, 0]}
            name="Burned"
          />
          <Bar 
            dataKey="consumed" 
            fill="hsl(187, 92%, 55%)" 
            radius={[4, 4, 0, 0]}
            opacity={0.6}
            name="Consumed"
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default CaloriesChart;
