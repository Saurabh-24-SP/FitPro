import React, { useState } from 'react';
import { Dumbbell, Clock, Flame, Zap, CheckCircle2 } from 'lucide-react';
import { getTrainingPlan } from '@/lib/fitness';
import { TrainingPlan, DayPlan } from '@/types';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { cn } from '@/lib/utils';

const TrainingPlans: React.FC = () => {
  const [level, setLevel] = useState<'beginner' | 'intermediate' | 'advanced'>('intermediate');
  const [goal, setGoal] = useState<'weight-loss' | 'muscle-gain' | 'fitness'>('fitness');
  const [selectedDay, setSelectedDay] = useState<string>('Monday');

  const trainingPlan: TrainingPlan = getTrainingPlan(level, goal);
  const dayPlan = trainingPlan.weeklySchedule.find(d => d.day === selectedDay);

  const levelDescriptions = {
    beginner: '3 days/week, full body workouts with lower intensity',
    intermediate: '5-6 days/week, push/pull/legs split with moderate intensity',
    advanced: '6 days/week, high volume with progressive overload',
  };

  const levelColors = {
    beginner: 'text-primary bg-primary/20',
    intermediate: 'text-accent bg-accent/20',
    advanced: 'text-neon-orange bg-neon-orange/20',
  };

  const isRestDay = !dayPlan?.exercises?.length && !dayPlan?.cardio;

  return (
    <div className="space-y-6 relative">
      {/* Background Image */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1534438327276-14e5300c3a48?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80')",
            opacity: 0.15
          }}
        />
      </div>

      <div className="relative z-10 space-y-6">
      {/* Header */}
      <div>
        <h1 className="font-display text-3xl font-bold">Training Plans</h1>
        <p className="text-muted-foreground">Structured workout programs for every fitness level</p>
      </div>

      {/* Filters */}
      <div className="glass-card p-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <Label className="mb-2 block">Experience Level</Label>
            <Select value={level} onValueChange={(v: typeof level) => setLevel(v)}>
              <SelectTrigger className="input-dark">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="beginner">Beginner</SelectItem>
                <SelectItem value="intermediate">Intermediate</SelectItem>
                <SelectItem value="advanced">Advanced</SelectItem>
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
        </div>
      </div>

      {/* Plan Overview */}
      <div className="glass-card p-6">
        <div className="flex items-center gap-4 mb-4">
          <div className={cn(
            "w-12 h-12 rounded-xl flex items-center justify-center",
            levelColors[level]
          )}>
            <Dumbbell className="w-6 h-6" />
          </div>
          <div>
            <h2 className="font-display font-bold text-xl capitalize">
              {level} Program
            </h2>
            <p className="text-muted-foreground text-sm">{levelDescriptions[level]}</p>
          </div>
        </div>
      </div>

      {/* Weekly Schedule */}
      <div className="glass-card p-6">
        <h3 className="font-display font-semibold text-lg mb-4">Weekly Schedule</h3>
        <div className="grid grid-cols-7 gap-2">
          {trainingPlan.weeklySchedule.map((day) => {
            const isSelected = day.day === selectedDay;
            const isRest = !day.exercises?.length && !day.cardio;
            
            return (
              <button
                key={day.day}
                onClick={() => setSelectedDay(day.day)}
                className={cn(
                  "p-3 rounded-lg text-center transition-all duration-200",
                  isSelected 
                    ? "bg-primary text-primary-foreground neon-glow" 
                    : "bg-secondary/50 hover:bg-secondary",
                  isRest && !isSelected && "opacity-60"
                )}
              >
                <p className="text-xs font-medium">{day.day.slice(0, 3)}</p>
                <p className="text-xs mt-1 truncate opacity-80">{day.focus}</p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Day Details */}
      {dayPlan && (
        <div className="glass-card p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="font-display font-bold text-xl">{dayPlan.day}</h3>
              <p className="text-primary">{dayPlan.focus}</p>
            </div>
            {!isRestDay && (
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Dumbbell className="w-4 h-4" />
                  <span>{dayPlan.exercises?.length || 0} exercises</span>
                </div>
                {dayPlan.cardio && (
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Flame className="w-4 h-4" />
                    <span>{dayPlan.cardio.duration} min cardio</span>
                  </div>
                )}
              </div>
            )}
          </div>

          {isRestDay ? (
            <div className="text-center py-12">
              <div className="w-16 h-16 mx-auto rounded-full bg-primary/20 flex items-center justify-center mb-4">
                <Zap className="w-8 h-8 text-primary" />
              </div>
              <h4 className="font-display font-semibold text-lg mb-2">Rest Day</h4>
              <p className="text-muted-foreground max-w-md mx-auto">
                Take time to recover and let your muscles repair. Light stretching or a short walk is fine.
              </p>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Exercises */}
              {dayPlan.exercises && dayPlan.exercises.length > 0 && (
                <div>
                  <h4 className="font-medium mb-4 flex items-center gap-2">
                    <Dumbbell className="w-4 h-4 text-primary" />
                    Strength Training
                  </h4>
                  <div className="space-y-3">
                    {dayPlan.exercises.map((exercise, idx) => (
                      <div
                        key={idx}
                        className="flex items-center justify-between p-4 rounded-lg bg-secondary/30 border border-border/50 hover:border-primary/30 transition-colors"
                      >
                        <div className="flex items-center gap-4">
                          <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center">
                            <span className="text-sm font-bold text-primary">{idx + 1}</span>
                          </div>
                          <div>
                            <p className="font-medium">{exercise.name}</p>
                            <p className="text-sm text-muted-foreground">
                              {exercise.sets} sets × {exercise.reps}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Clock className="w-4 h-4" />
                          <span>{exercise.rest}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Cardio */}
              {dayPlan.cardio && (
                <div>
                  <h4 className="font-medium mb-4 flex items-center gap-2">
                    <Flame className="w-4 h-4 text-neon-orange" />
                    Cardio Session
                  </h4>
                  <div className="p-4 rounded-lg bg-neon-orange/10 border border-neon-orange/30">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">{dayPlan.cardio.type}</p>
                        <p className="text-sm text-muted-foreground">
                          {dayPlan.cardio.duration} minutes
                        </p>
                      </div>
                      <span className={cn(
                        "px-3 py-1 rounded-full text-xs font-medium capitalize",
                        dayPlan.cardio.intensity === 'low' && "bg-primary/20 text-primary",
                        dayPlan.cardio.intensity === 'medium' && "bg-accent/20 text-accent",
                        dayPlan.cardio.intensity === 'high' && "bg-neon-orange/20 text-neon-orange",
                      )}>
                        {dayPlan.cardio.intensity} intensity
                      </span>
                    </div>
                  </div>
                </div>
              )}

              {/* Tips */}
              <div className="p-4 rounded-lg bg-secondary/30 border border-border/50">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-primary mt-0.5" />
                  <div>
                    <p className="font-medium mb-1">Pro Tips</p>
                    <ul className="text-sm text-muted-foreground space-y-1">
                      <li>• Warm up for 5-10 minutes before starting</li>
                      <li>• Focus on proper form over heavy weights</li>
                      <li>• Stay hydrated throughout your workout</li>
                      <li>• Cool down and stretch after finishing</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
      </div>
    </div>
  );
};

export default TrainingPlans;
