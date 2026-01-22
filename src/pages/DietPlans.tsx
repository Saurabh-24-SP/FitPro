import React, { useState } from 'react';
import { Apple, Utensils, Coffee, Cookie, Flame, Leaf } from 'lucide-react';
import { getDietPlan, getVegDietPlan } from '@/lib/fitness';
import { DietPlan } from '@/types';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { cn } from '@/lib/utils';

const DietPlans: React.FC = () => {
  const [goal, setGoal] = useState<'weight-loss' | 'muscle-gain' | 'fitness'>('fitness');
  const [gender, setGender] = useState<'male' | 'female' | 'other'>('male');
  const [dietType, setDietType] = useState<'vegetarian' | 'non-vegetarian'>('non-vegetarian');

  const dietPlan: DietPlan = dietType === 'vegetarian' 
    ? getVegDietPlan(goal, gender)
    : getDietPlan(goal, gender);

  const mealIcons = {
    breakfast: Coffee,
    lunch: Utensils,
    dinner: Apple,
    snacks: Cookie,
  };

  const mealColors = {
    breakfast: 'text-neon-orange',
    lunch: 'text-primary',
    dinner: 'text-accent',
    snacks: 'text-neon-purple',
  };

  const goalDescriptions = {
    'weight-loss': 'Calorie deficit diet with high protein and fiber to support fat loss while maintaining muscle.',
    'muscle-gain': 'High calorie, protein-rich diet to support muscle growth and recovery.',
    'fitness': 'Balanced macronutrients to maintain optimal health and energy levels.',
  };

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
        <h1 className="font-display text-3xl font-bold">Diet Plans</h1>
        <p className="text-muted-foreground">Personalized nutrition plans for your fitness goals</p>
      </div>

      {/* Filters */}
      <div className="glass-card p-6">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <Label className="mb-2 block">Diet Type</Label>
            <Select value={dietType} onValueChange={(v: typeof dietType) => setDietType(v)}>
              <SelectTrigger className="input-dark">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="vegetarian">
                  <div className="flex items-center gap-2">
                    <Leaf className="w-4 h-4 text-primary" />
                    Vegetarian
                  </div>
                </SelectItem>
                <SelectItem value="non-vegetarian">
                  <div className="flex items-center gap-2">
                    <Utensils className="w-4 h-4" />
                    Non-Vegetarian
                  </div>
                </SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label className="mb-2 block">Fitness Goal</Label>
            <Select value={goal} onValueChange={(v: typeof goal) => setGoal(v)}>
              <SelectTrigger className="input-dark">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="weight-loss">Weight Loss</SelectItem>
                <SelectItem value="muscle-gain">Muscle Gain</SelectItem>
                <SelectItem value="fitness">General Fitness</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label className="mb-2 block">Gender</Label>
            <Select value={gender} onValueChange={(v: typeof gender) => setGender(v)}>
              <SelectTrigger className="input-dark">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="male">Male</SelectItem>
                <SelectItem value="female">Female</SelectItem>
                <SelectItem value="other">Other</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      {/* Plan Overview */}
      <div className="glass-card p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center neon-glow">
              <Flame className="w-6 h-6 text-primary-foreground" />
            </div>
            <div>
              <h2 className="font-display font-bold text-xl capitalize">
                {goal.replace('-', ' ')} Plan
              </h2>
              <p className="text-muted-foreground text-sm">
                {dietPlan.totalCalories} calories per day
              </p>
            </div>
          </div>
          <div className={`px-4 py-2 rounded-lg flex items-center gap-2 ${
            dietType === 'vegetarian' ? 'bg-primary/20 text-primary' : 'bg-secondary/50'
          }`}>
            {dietType === 'vegetarian' && <Leaf className="w-4 h-4" />}
            <span className="text-sm font-medium capitalize">{dietType}</span>
          </div>
        </div>
        <p className="text-muted-foreground">{goalDescriptions[goal]}</p>
      </div>

      {/* Meal Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {(['breakfast', 'lunch', 'dinner', 'snacks'] as const).map((mealType, index) => {
          const Icon = mealIcons[mealType];
          const meals = dietPlan[mealType];
          
          return (
            <div 
              key={mealType} 
              className="glass-card-hover p-6 animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex items-center gap-3 mb-4">
                <div className={cn(
                  "w-10 h-10 rounded-lg flex items-center justify-center",
                  mealType === 'breakfast' && "bg-neon-orange/20",
                  mealType === 'lunch' && "bg-primary/20",
                  mealType === 'dinner' && "bg-accent/20",
                  mealType === 'snacks' && "bg-neon-purple/20",
                )}>
                  <Icon className={cn("w-5 h-5", mealColors[mealType])} />
                </div>
                <h3 className="font-display font-semibold text-lg capitalize">{mealType}</h3>
              </div>
              
              <ul className="space-y-3">
                {meals.map((item, idx) => (
                  <li 
                    key={idx}
                    className="flex items-center gap-3 p-3 rounded-lg bg-secondary/30"
                  >
                    <div className={cn(
                      "w-2 h-2 rounded-full",
                      mealType === 'breakfast' && "bg-neon-orange",
                      mealType === 'lunch' && "bg-primary",
                      mealType === 'dinner' && "bg-accent",
                      mealType === 'snacks' && "bg-neon-purple",
                    )} />
                    <span className="text-sm">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>

      {/* Nutrition Tips */}
      <div className="glass-card p-6">
        <h3 className="font-display font-semibold text-lg mb-4">Nutrition Tips</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="p-4 rounded-lg bg-secondary/30 border border-border/50">
            <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center mb-3">
              <span className="text-primary text-lg">💧</span>
            </div>
            <h4 className="font-medium mb-1">Stay Hydrated</h4>
            <p className="text-sm text-muted-foreground">Drink at least 8 glasses of water daily</p>
          </div>
          <div className="p-4 rounded-lg bg-secondary/30 border border-border/50">
            <div className="w-8 h-8 rounded-lg bg-accent/20 flex items-center justify-center mb-3">
              <span className="text-accent text-lg">🥗</span>
            </div>
            <h4 className="font-medium mb-1">Eat Vegetables</h4>
            <p className="text-sm text-muted-foreground">Include vegetables in every meal</p>
          </div>
          <div className="p-4 rounded-lg bg-secondary/30 border border-border/50">
            <div className="w-8 h-8 rounded-lg bg-neon-orange/20 flex items-center justify-center mb-3">
              <span className="text-neon-orange text-lg">⏰</span>
            </div>
            <h4 className="font-medium mb-1">Meal Timing</h4>
            <p className="text-sm text-muted-foreground">Eat every 3-4 hours to maintain energy</p>
          </div>
        </div>
      </div>
      </div>
    </div>
  );
};

export default DietPlans;
