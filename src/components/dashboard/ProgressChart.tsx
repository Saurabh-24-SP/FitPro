import React from 'react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';

const mockData = [
  { name: 'Mon', workouts: 45, calories: 320 },
  { name: 'Tue', workouts: 52, calories: 410 },
  { name: 'Wed', workouts: 38, calories: 280 },
  { name: 'Thu', workouts: 65, calories: 520 },
  { name: 'Fri', workouts: 72, calories: 580 },
  { name: 'Sat', workouts: 85, calories: 650 },
  { name: 'Sun', workouts: 40, calories: 300 },
];

interface ProgressChartProps {
  title?: string;
}

const ProgressChart: React.FC<ProgressChartProps> = ({ title = 'Weekly Workout Progress' }) => {
  return (
    <div className="glass-card p-6 h-80">
      <h3 className="font-display font-semibold text-lg mb-4">{title}</h3>
      <ResponsiveContainer width="100%" height="85%">
        <AreaChart data={mockData}>
          <defs>
            <linearGradient id="colorWorkouts" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="hsl(142, 76%, 50%)" stopOpacity={0.3} />
              <stop offset="95%" stopColor="hsl(142, 76%, 50%)" stopOpacity={0} />
            </linearGradient>
          </defs>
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
          <Area
            type="monotone"
            dataKey="workouts"
            stroke="hsl(142, 76%, 50%)"
            strokeWidth={2}
            fillOpacity={1}
            fill="url(#colorWorkouts)"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};

export default ProgressChart;
