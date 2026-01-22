import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';
import { Member } from '@/types';
import { calculateBMI, getBMIStatus } from '@/lib/fitness';

interface BMIChartProps {
  members: Member[];
}

const BMIChart: React.FC<BMIChartProps> = ({ members }) => {
  const bmiCategories = members.reduce((acc, member) => {
    const bmi = calculateBMI(member.weight, member.height);
    const { status } = getBMIStatus(bmi);
    acc[status] = (acc[status] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const data = [
    { name: 'Underweight', value: bmiCategories['Underweight'] || 0, color: 'hsl(187, 92%, 55%)' },
    { name: 'Normal', value: bmiCategories['Normal'] || 0, color: 'hsl(142, 76%, 50%)' },
    { name: 'Overweight', value: bmiCategories['Overweight'] || 0, color: 'hsl(25, 95%, 55%)' },
    { name: 'Obese', value: bmiCategories['Obese'] || 0, color: 'hsl(0, 72%, 51%)' },
  ].filter(d => d.value > 0);

  return (
    <div className="glass-card p-6 h-80">
      <h3 className="font-display font-semibold text-lg mb-4">BMI Distribution</h3>
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="45%"
            innerRadius={50}
            outerRadius={80}
            paddingAngle={5}
            dataKey="value"
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip 
            contentStyle={{ 
              backgroundColor: 'hsl(220, 20%, 10%)',
              border: '1px solid hsl(220, 15%, 20%)',
              borderRadius: '8px',
            }}
          />
          <Legend 
            verticalAlign="bottom"
            height={36}
            formatter={(value) => <span className="text-foreground text-sm">{value}</span>}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};

export default BMIChart;
