export interface Member {
  id: string;
  name: string;
  email: string;
  phone: string;
  password?: string;
  age: number;
  height: number; // in cm
  weight: number; // in kg
  gender: 'male' | 'female' | 'other';
  fitnessGoal: 'weight-loss' | 'muscle-gain' | 'fitness';
  membershipPlan: 'basic' | 'standard' | 'premium';
  joiningDate: string;
  isActive: boolean;
  avatar?: string;
}

export interface User {
  id: string;
  email: string;
  name: string;
  role: 'admin' | 'member';
  memberId?: string;
}

export interface WorkoutLog {
  id: string;
  memberId: string;
  date: string;
  workoutType: string;
  duration: number; // in minutes
  caloriesBurned: number;
  exercises: Exercise[];
}

export interface Exercise {
  name: string;
  sets: number;
  reps: number;
  weight?: number;
}

export interface WeightLog {
  id: string;
  memberId: string;
  date: string;
  weight: number;
}

export interface DietPlan {
  id: string;
  goal: 'weight-loss' | 'muscle-gain' | 'fitness';
  gender: 'male' | 'female' | 'other';
  breakfast: string[];
  lunch: string[];
  dinner: string[];
  snacks: string[];
  totalCalories: number;
}

export interface TrainingPlan {
  id: string;
  level: 'beginner' | 'intermediate' | 'advanced';
  goal: 'weight-loss' | 'muscle-gain' | 'fitness';
  weeklySchedule: DayPlan[];
}

export interface DayPlan {
  day: string;
  focus: string;
  exercises: PlanExercise[];
  cardio?: CardioSession;
}

export interface PlanExercise {
  name: string;
  sets: number;
  reps: string;
  rest: string;
}

export interface CardioSession {
  type: string;
  duration: number;
  intensity: 'low' | 'medium' | 'high';
}

export interface DashboardStats {
  totalMembers: number;
  activeMembers: number;
  monthlyRevenue: number;
  averageBMI: number;
}
