import React, { useState, useEffect } from 'react';
import { Activity, Scale, TrendingUp, Flame, Calculator } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { getMembers, initializeSampleData } from '@/lib/storage';
import { calculateBMI, getBMIStatus, calculateBMR, calculateDailyCalories } from '@/lib/fitness';
import { Member } from '@/types';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { cn } from '@/lib/utils';

const FitnessTracker: React.FC = () => {
  const [members, setMembers] = useState<Member[]>([]);
  const [selectedMember, setSelectedMember] = useState<Member | null>(null);
  
  // BMI Calculator State
  const [calcWeight, setCalcWeight] = useState('');
  const [calcHeight, setCalcHeight] = useState('');
  const [calcResult, setCalcResult] = useState<{ bmi: number; status: string; color: string } | null>(null);

  // Mock weight progress data
  const weightProgress = [
    { week: 'Week 1', weight: 85 },
    { week: 'Week 2', weight: 84 },
    { week: 'Week 3', weight: 83.5 },
    { week: 'Week 4', weight: 82.8 },
    { week: 'Week 5', weight: 82 },
    { week: 'Week 6', weight: 81.5 },
    { week: 'Week 7', weight: 81 },
    { week: 'Week 8', weight: 80.2 },
  ];

  useEffect(() => {
    initializeSampleData();
    const allMembers = getMembers();
    setMembers(allMembers);
    if (allMembers.length > 0) {
      setSelectedMember(allMembers[0]);
    }
  }, []);

  const handleCalculateBMI = () => {
    const weight = parseFloat(calcWeight);
    const height = parseFloat(calcHeight);
    
    if (weight > 0 && height > 0) {
      const bmi = calculateBMI(weight, height);
      const { status, color } = getBMIStatus(bmi);
      setCalcResult({ bmi, status, color });
    }
  };

  const memberBMI = selectedMember ? calculateBMI(selectedMember.weight, selectedMember.height) : 0;
  const memberBMIStatus = selectedMember ? getBMIStatus(memberBMI) : null;
  const memberBMR = selectedMember 
    ? calculateBMR(selectedMember.weight, selectedMember.height, selectedMember.age, selectedMember.gender)
    : 0;
  const memberDailyCalories = selectedMember
    ? calculateDailyCalories(memberBMR, selectedMember.fitnessGoal)
    : 0;

  return (
    <div className="space-y-6 relative">
      {/* Background Image */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop')",
            opacity: 0.15
          }}
        />
      </div>

      <div className="relative z-10 space-y-6">
      {/* Header */}
      <div>
        <h1 className="font-display text-3xl font-bold">Fitness Tracker</h1>
        <p className="text-muted-foreground">Monitor your fitness progress and health metrics</p>
      </div>

      {/* Member Selector */}
      <div className="glass-card p-6">
        <Label className="text-muted-foreground mb-2 block">Select Member</Label>
        <Select
          value={selectedMember?.id || ''}
          onValueChange={(id) => setSelectedMember(members.find(m => m.id === id) || null)}
        >
          <SelectTrigger className="w-full sm:w-80 input-dark">
            <SelectValue placeholder="Select a member" />
          </SelectTrigger>
          <SelectContent>
            {members.map((member) => (
              <SelectItem key={member.id} value={member.id}>
                {member.name} - {member.email}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {selectedMember && (
        <>
          {/* Quick Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="stat-card">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center">
                  <Scale className="w-5 h-5 text-primary" />
                </div>
                <span className="text-muted-foreground text-sm">Current Weight</span>
              </div>
              <p className="text-2xl font-bold">{selectedMember.weight} <span className="text-base text-muted-foreground">kg</span></p>
            </div>

            <div className="stat-card">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-lg bg-accent/20 flex items-center justify-center">
                  <Activity className="w-5 h-5 text-accent" />
                </div>
                <span className="text-muted-foreground text-sm">BMI</span>
              </div>
              <p className={cn("text-2xl font-bold", memberBMIStatus?.color)}>
                {memberBMI} <span className="text-base">({memberBMIStatus?.status})</span>
              </p>
            </div>

            <div className="stat-card">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-lg bg-neon-orange/20 flex items-center justify-center">
                  <Flame className="w-5 h-5 text-neon-orange" />
                </div>
                <span className="text-muted-foreground text-sm">BMR</span>
              </div>
              <p className="text-2xl font-bold">{memberBMR} <span className="text-base text-muted-foreground">cal/day</span></p>
            </div>

            <div className="stat-card">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-lg bg-neon-purple/20 flex items-center justify-center">
                  <TrendingUp className="w-5 h-5 text-neon-purple" />
                </div>
                <span className="text-muted-foreground text-sm">Daily Target</span>
              </div>
              <p className="text-2xl font-bold">{memberDailyCalories} <span className="text-base text-muted-foreground">cal</span></p>
            </div>
          </div>

          {/* Weight Progress Chart */}
          <div className="glass-card p-6">
            <h3 className="font-display font-semibold text-lg mb-6">Weight Progress</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={weightProgress}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 15%, 20%)" />
                  <XAxis 
                    dataKey="week" 
                    stroke="hsl(220, 10%, 55%)"
                    tick={{ fill: 'hsl(220, 10%, 55%)', fontSize: 12 }}
                  />
                  <YAxis 
                    stroke="hsl(220, 10%, 55%)"
                    tick={{ fill: 'hsl(220, 10%, 55%)', fontSize: 12 }}
                    domain={['dataMin - 2', 'dataMax + 2']}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'hsl(220, 20%, 10%)',
                      border: '1px solid hsl(220, 15%, 20%)',
                      borderRadius: '8px',
                    }}
                  />
                  <Line
                    type="monotone"
                    dataKey="weight"
                    stroke="hsl(142, 76%, 50%)"
                    strokeWidth={3}
                    dot={{ fill: 'hsl(142, 76%, 50%)', strokeWidth: 2 }}
                    activeDot={{ r: 6, fill: 'hsl(142, 76%, 50%)' }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Member Details Card */}
          <div className="glass-card p-6">
            <h3 className="font-display font-semibold text-lg mb-4">Member Profile</h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div>
                <p className="text-xs text-muted-foreground">Height</p>
                <p className="font-medium">{selectedMember.height} cm</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Age</p>
                <p className="font-medium">{selectedMember.age} years</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Gender</p>
                <p className="font-medium capitalize">{selectedMember.gender}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Goal</p>
                <p className="font-medium capitalize">{selectedMember.fitnessGoal.replace('-', ' ')}</p>
              </div>
            </div>
          </div>
        </>
      )}

      {/* BMI Calculator */}
      <div className="glass-card p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-lg gradient-primary flex items-center justify-center">
            <Calculator className="w-5 h-5 text-primary-foreground" />
          </div>
          <h3 className="font-display font-semibold text-lg">Quick BMI Calculator</h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-end">
          <div>
            <Label htmlFor="calc-weight">Weight (kg)</Label>
            <Input
              id="calc-weight"
              type="number"
              value={calcWeight}
              onChange={(e) => setCalcWeight(e.target.value)}
              className="input-dark mt-1"
              placeholder="70"
            />
          </div>
          <div>
            <Label htmlFor="calc-height">Height (cm)</Label>
            <Input
              id="calc-height"
              type="number"
              value={calcHeight}
              onChange={(e) => setCalcHeight(e.target.value)}
              className="input-dark mt-1"
              placeholder="175"
            />
          </div>
          <Button onClick={handleCalculateBMI} className="btn-primary">
            Calculate BMI
          </Button>
        </div>

        {calcResult && (
          <div className="mt-6 p-4 rounded-lg bg-secondary/50 border border-border">
            <div className="flex items-center gap-4">
              <div className={cn("text-4xl font-display font-bold", calcResult.color)}>
                {calcResult.bmi}
              </div>
              <div>
                <p className="font-medium">Your BMI</p>
                <p className={cn("text-sm", calcResult.color)}>{calcResult.status}</p>
              </div>
            </div>
            
            {/* BMI Scale */}
            <div className="mt-4">
              <div className="flex justify-between text-xs text-muted-foreground mb-1">
                <span>Underweight</span>
                <span>Normal</span>
                <span>Overweight</span>
                <span>Obese</span>
              </div>
              <div className="h-2 rounded-full overflow-hidden flex">
                <div className="flex-1 bg-accent" />
                <div className="flex-1 bg-primary" />
                <div className="flex-1 bg-neon-orange" />
                <div className="flex-1 bg-destructive" />
              </div>
              <div 
                className="w-3 h-3 bg-foreground rounded-full -mt-2.5 border-2 border-background transition-all duration-300"
                style={{ 
                  marginLeft: `calc(${Math.min(Math.max((calcResult.bmi - 15) / 25 * 100, 0), 100)}% - 6px)` 
                }}
              />
            </div>
          </div>
        )}
      </div>
      </div>
    </div>
  );
};

export default FitnessTracker;
