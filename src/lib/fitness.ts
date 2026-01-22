import { DietPlan, TrainingPlan } from '@/types';

// BMI Calculation
export const calculateBMI = (weight: number, height: number): number => {
  const heightInMeters = height / 100;
  return Number((weight / (heightInMeters * heightInMeters)).toFixed(1));
};

export const getBMIStatus = (bmi: number): { status: string; color: string } => {
  if (bmi < 18.5) return { status: 'Underweight', color: 'text-neon-cyan' };
  if (bmi < 25) return { status: 'Normal', color: 'text-primary' };
  if (bmi < 30) return { status: 'Overweight', color: 'text-neon-orange' };
  return { status: 'Obese', color: 'text-destructive' };
};

// Calorie calculations
export const calculateBMR = (weight: number, height: number, age: number, gender: 'male' | 'female' | 'other'): number => {
  // Mifflin-St Jeor Equation
  const base = 10 * weight + 6.25 * height - 5 * age;
  if (gender === 'male') return Math.round(base + 5);
  if (gender === 'female') return Math.round(base - 161);
  return Math.round(base - 78); // Average for other
};

export const calculateDailyCalories = (
  bmr: number,
  goal: 'weight-loss' | 'muscle-gain' | 'fitness'
): number => {
  const activityMultiplier = 1.55; // Moderate exercise
  const tdee = bmr * activityMultiplier;
  
  switch (goal) {
    case 'weight-loss':
      return Math.round(tdee - 500);
    case 'muscle-gain':
      return Math.round(tdee + 300);
    default:
      return Math.round(tdee);
  }
};

// Diet Plans
export const getDietPlan = (
  goal: 'weight-loss' | 'muscle-gain' | 'fitness',
  gender: 'male' | 'female' | 'other'
): DietPlan => {
  const plans: Record<string, DietPlan> = {
    'weight-loss': {
      id: 'diet-wl',
      goal: 'weight-loss',
      gender,
      breakfast: [
        'Egg white omelette with spinach',
        'Whole grain toast',
        'Green tea',
        'Fresh berries'
      ],
      lunch: [
        'Grilled chicken salad',
        'Quinoa (1/2 cup)',
        'Mixed vegetables',
        'Lemon dressing'
      ],
      dinner: [
        'Baked salmon (150g)',
        'Steamed broccoli',
        'Brown rice (1/2 cup)',
        'Side salad'
      ],
      snacks: [
        'Greek yogurt (low-fat)',
        'Almonds (10-12)',
        'Apple slices',
        'Protein shake'
      ],
      totalCalories: gender === 'male' ? 1800 : 1500,
    },
    'muscle-gain': {
      id: 'diet-mg',
      goal: 'muscle-gain',
      gender,
      breakfast: [
        'Whole eggs (3) with cheese',
        'Oatmeal with banana',
        'Whole milk',
        'Peanut butter toast'
      ],
      lunch: [
        'Grilled chicken breast (200g)',
        'Brown rice (1 cup)',
        'Sweet potato',
        'Avocado'
      ],
      dinner: [
        'Lean beef steak (200g)',
        'Pasta (1 cup)',
        'Mixed vegetables',
        'Olive oil dressing'
      ],
      snacks: [
        'Mass gainer shake',
        'Cottage cheese',
        'Trail mix',
        'Banana with almond butter'
      ],
      totalCalories: gender === 'male' ? 3000 : 2400,
    },
    'fitness': {
      id: 'diet-fit',
      goal: 'fitness',
      gender,
      breakfast: [
        'Scrambled eggs (2)',
        'Whole grain cereal',
        'Fresh fruit',
        'Orange juice'
      ],
      lunch: [
        'Turkey sandwich',
        'Mixed salad',
        'Hummus with veggies',
        'Water'
      ],
      dinner: [
        'Grilled fish (180g)',
        'Quinoa',
        'Roasted vegetables',
        'Light soup'
      ],
      snacks: [
        'Protein bar',
        'Mixed nuts',
        'Fruit smoothie',
        'Rice cakes'
      ],
      totalCalories: gender === 'male' ? 2200 : 1800,
    },
  };

  return plans[goal];
};

// Vegetarian Diet Plans
export const getVegDietPlan = (
  goal: 'weight-loss' | 'muscle-gain' | 'fitness',
  gender: 'male' | 'female' | 'other'
): DietPlan => {
  const vegPlans: Record<string, DietPlan> = {
    'weight-loss': {
      id: 'diet-veg-wl',
      goal: 'weight-loss',
      gender,
      breakfast: [
        'Moong dal cheela (2)',
        'Low-fat paneer (50g)',
        'Green tea',
        'Fresh berries'
      ],
      lunch: [
        'Mixed vegetable salad',
        'Quinoa pulao (1/2 cup)',
        'Sautéed mushrooms',
        'Lemon-herb dressing'
      ],
      dinner: [
        'Grilled tofu (150g)',
        'Steamed broccoli & carrots',
        'Brown rice (1/2 cup)',
        'Cucumber raita'
      ],
      snacks: [
        'Greek yogurt (low-fat)',
        'Roasted chickpeas',
        'Apple slices',
        'Soy protein shake'
      ],
      totalCalories: gender === 'male' ? 1800 : 1500,
    },
    'muscle-gain': {
      id: 'diet-veg-mg',
      goal: 'muscle-gain',
      gender,
      breakfast: [
        'Whole grain paratha (2) with paneer',
        'Oatmeal with almonds & banana',
        'Whole milk',
        'Peanut butter toast'
      ],
      lunch: [
        'Rajma curry (1 cup)',
        'Brown rice (1 cup)',
        'Mixed dal (1 cup)',
        'Avocado salad'
      ],
      dinner: [
        'Paneer tikka (200g)',
        'Whole wheat pasta (1 cup)',
        'Sautéed vegetables',
        'Olive oil dressing'
      ],
      snacks: [
        'Soy protein shake',
        'Cottage cheese (paneer)',
        'Mixed nuts & dry fruits',
        'Banana with almond butter'
      ],
      totalCalories: gender === 'male' ? 3000 : 2400,
    },
    'fitness': {
      id: 'diet-veg-fit',
      goal: 'fitness',
      gender,
      breakfast: [
        'Vegetable upma',
        'Boiled eggs (2) or tofu scramble',
        'Fresh fruit bowl',
        'Orange juice'
      ],
      lunch: [
        'Vegetable sandwich (whole grain)',
        'Mixed salad with beans',
        'Hummus with veggie sticks',
        'Buttermilk'
      ],
      dinner: [
        'Grilled paneer (180g)',
        'Quinoa & vegetable stir-fry',
        'Roasted vegetables',
        'Tomato soup'
      ],
      snacks: [
        'Protein bar',
        'Mixed nuts',
        'Fruit smoothie (soy/almond milk)',
        'Multigrain crackers'
      ],
      totalCalories: gender === 'male' ? 2200 : 1800,
    },
  };

  return vegPlans[goal];
};

// Training Plans
export const getTrainingPlan = (
  level: 'beginner' | 'intermediate' | 'advanced',
  goal: 'weight-loss' | 'muscle-gain' | 'fitness'
): TrainingPlan => {
  const beginnerPlan: TrainingPlan = {
    id: 'tp-beginner',
    level: 'beginner',
    goal,
    weeklySchedule: [
      {
        day: 'Monday',
        focus: 'Full Body',
        exercises: [
          { name: 'Bodyweight Squats', sets: 3, reps: '12-15', rest: '60s' },
          { name: 'Push-ups', sets: 3, reps: '8-12', rest: '60s' },
          { name: 'Dumbbell Rows', sets: 3, reps: '10-12', rest: '60s' },
          { name: 'Plank', sets: 3, reps: '30s hold', rest: '45s' },
        ],
        cardio: { type: 'Walking', duration: 20, intensity: 'low' },
      },
      {
        day: 'Tuesday',
        focus: 'Rest & Recovery',
        exercises: [],
        cardio: { type: 'Light Stretching', duration: 15, intensity: 'low' },
      },
      {
        day: 'Wednesday',
        focus: 'Cardio Focus',
        exercises: [
          { name: 'Jumping Jacks', sets: 3, reps: '30s', rest: '30s' },
          { name: 'Mountain Climbers', sets: 3, reps: '20', rest: '45s' },
          { name: 'Burpees', sets: 2, reps: '8-10', rest: '60s' },
        ],
        cardio: { type: 'Cycling', duration: 25, intensity: 'medium' },
      },
      {
        day: 'Thursday',
        focus: 'Rest & Recovery',
        exercises: [],
      },
      {
        day: 'Friday',
        focus: 'Full Body',
        exercises: [
          { name: 'Lunges', sets: 3, reps: '10 each leg', rest: '60s' },
          { name: 'Dumbbell Press', sets: 3, reps: '10-12', rest: '60s' },
          { name: 'Lat Pulldown', sets: 3, reps: '10-12', rest: '60s' },
          { name: 'Crunches', sets: 3, reps: '15-20', rest: '45s' },
        ],
        cardio: { type: 'Treadmill', duration: 15, intensity: 'medium' },
      },
      {
        day: 'Saturday',
        focus: 'Active Recovery',
        exercises: [],
        cardio: { type: 'Swimming/Walking', duration: 30, intensity: 'low' },
      },
      {
        day: 'Sunday',
        focus: 'Rest',
        exercises: [],
      },
    ],
  };

  const intermediatePlan: TrainingPlan = {
    id: 'tp-intermediate',
    level: 'intermediate',
    goal,
    weeklySchedule: [
      {
        day: 'Monday',
        focus: 'Push (Chest, Shoulders, Triceps)',
        exercises: [
          { name: 'Bench Press', sets: 4, reps: '8-10', rest: '90s' },
          { name: 'Overhead Press', sets: 3, reps: '8-10', rest: '90s' },
          { name: 'Incline Dumbbell Press', sets: 3, reps: '10-12', rest: '75s' },
          { name: 'Tricep Dips', sets: 3, reps: '10-12', rest: '60s' },
          { name: 'Lateral Raises', sets: 3, reps: '12-15', rest: '60s' },
        ],
      },
      {
        day: 'Tuesday',
        focus: 'Pull (Back, Biceps)',
        exercises: [
          { name: 'Deadlift', sets: 4, reps: '6-8', rest: '120s' },
          { name: 'Barbell Rows', sets: 4, reps: '8-10', rest: '90s' },
          { name: 'Pull-ups', sets: 3, reps: '8-12', rest: '90s' },
          { name: 'Bicep Curls', sets: 3, reps: '10-12', rest: '60s' },
          { name: 'Face Pulls', sets: 3, reps: '12-15', rest: '60s' },
        ],
      },
      {
        day: 'Wednesday',
        focus: 'Legs & Core',
        exercises: [
          { name: 'Squats', sets: 4, reps: '8-10', rest: '120s' },
          { name: 'Romanian Deadlift', sets: 3, reps: '10-12', rest: '90s' },
          { name: 'Leg Press', sets: 3, reps: '12-15', rest: '90s' },
          { name: 'Leg Curls', sets: 3, reps: '10-12', rest: '60s' },
          { name: 'Hanging Leg Raises', sets: 3, reps: '12-15', rest: '60s' },
        ],
        cardio: { type: 'HIIT', duration: 15, intensity: 'high' },
      },
      {
        day: 'Thursday',
        focus: 'Rest & Recovery',
        exercises: [],
        cardio: { type: 'Light Yoga', duration: 30, intensity: 'low' },
      },
      {
        day: 'Friday',
        focus: 'Upper Body',
        exercises: [
          { name: 'Incline Bench Press', sets: 4, reps: '8-10', rest: '90s' },
          { name: 'Cable Rows', sets: 3, reps: '10-12', rest: '75s' },
          { name: 'Arnold Press', sets: 3, reps: '10-12', rest: '75s' },
          { name: 'Skull Crushers', sets: 3, reps: '10-12', rest: '60s' },
          { name: 'Hammer Curls', sets: 3, reps: '10-12', rest: '60s' },
        ],
      },
      {
        day: 'Saturday',
        focus: 'Lower Body & Cardio',
        exercises: [
          { name: 'Front Squats', sets: 4, reps: '8-10', rest: '90s' },
          { name: 'Walking Lunges', sets: 3, reps: '12 each', rest: '75s' },
          { name: 'Calf Raises', sets: 4, reps: '15-20', rest: '60s' },
        ],
        cardio: { type: 'Steady State Cardio', duration: 30, intensity: 'medium' },
      },
      {
        day: 'Sunday',
        focus: 'Rest',
        exercises: [],
      },
    ],
  };

  const advancedPlan: TrainingPlan = {
    id: 'tp-advanced',
    level: 'advanced',
    goal,
    weeklySchedule: [
      {
        day: 'Monday',
        focus: 'Chest & Triceps',
        exercises: [
          { name: 'Barbell Bench Press', sets: 5, reps: '5-8', rest: '120s' },
          { name: 'Incline Dumbbell Press', sets: 4, reps: '8-10', rest: '90s' },
          { name: 'Cable Crossovers', sets: 4, reps: '12-15', rest: '60s' },
          { name: 'Close Grip Bench', sets: 4, reps: '8-10', rest: '90s' },
          { name: 'Tricep Pushdowns', sets: 3, reps: '12-15', rest: '60s' },
          { name: 'Overhead Extensions', sets: 3, reps: '10-12', rest: '60s' },
        ],
      },
      {
        day: 'Tuesday',
        focus: 'Back & Biceps',
        exercises: [
          { name: 'Deadlift', sets: 5, reps: '3-5', rest: '180s' },
          { name: 'Weighted Pull-ups', sets: 4, reps: '6-8', rest: '120s' },
          { name: 'T-Bar Rows', sets: 4, reps: '8-10', rest: '90s' },
          { name: 'Seated Cable Rows', sets: 3, reps: '10-12', rest: '75s' },
          { name: 'Barbell Curls', sets: 4, reps: '8-10', rest: '75s' },
          { name: 'Preacher Curls', sets: 3, reps: '10-12', rest: '60s' },
        ],
      },
      {
        day: 'Wednesday',
        focus: 'Legs - Quad Focus',
        exercises: [
          { name: 'Back Squats', sets: 5, reps: '5-8', rest: '180s' },
          { name: 'Front Squats', sets: 4, reps: '8-10', rest: '120s' },
          { name: 'Hack Squats', sets: 3, reps: '10-12', rest: '90s' },
          { name: 'Leg Extensions', sets: 4, reps: '12-15', rest: '60s' },
          { name: 'Standing Calf Raises', sets: 5, reps: '12-15', rest: '60s' },
        ],
        cardio: { type: 'Stair Climber', duration: 15, intensity: 'high' },
      },
      {
        day: 'Thursday',
        focus: 'Shoulders & Abs',
        exercises: [
          { name: 'Military Press', sets: 5, reps: '5-8', rest: '120s' },
          { name: 'Dumbbell Lateral Raises', sets: 4, reps: '12-15', rest: '60s' },
          { name: 'Rear Delt Flyes', sets: 4, reps: '12-15', rest: '60s' },
          { name: 'Shrugs', sets: 4, reps: '10-12', rest: '75s' },
          { name: 'Cable Crunches', sets: 4, reps: '15-20', rest: '45s' },
          { name: 'Hanging Leg Raises', sets: 4, reps: '12-15', rest: '60s' },
        ],
      },
      {
        day: 'Friday',
        focus: 'Legs - Hamstring Focus',
        exercises: [
          { name: 'Romanian Deadlift', sets: 5, reps: '6-8', rest: '120s' },
          { name: 'Good Mornings', sets: 4, reps: '8-10', rest: '90s' },
          { name: 'Lying Leg Curls', sets: 4, reps: '10-12', rest: '75s' },
          { name: 'Walking Lunges', sets: 3, reps: '12 each', rest: '90s' },
          { name: 'Seated Calf Raises', sets: 4, reps: '15-20', rest: '60s' },
        ],
        cardio: { type: 'HIIT Sprints', duration: 20, intensity: 'high' },
      },
      {
        day: 'Saturday',
        focus: 'Arms & Weak Points',
        exercises: [
          { name: 'EZ Bar Curls', sets: 4, reps: '8-10', rest: '75s' },
          { name: 'Skull Crushers', sets: 4, reps: '8-10', rest: '75s' },
          { name: 'Concentration Curls', sets: 3, reps: '10-12', rest: '60s' },
          { name: 'Diamond Push-ups', sets: 3, reps: '12-15', rest: '60s' },
          { name: 'Wrist Curls', sets: 3, reps: '15-20', rest: '45s' },
        ],
        cardio: { type: 'Steady State', duration: 25, intensity: 'medium' },
      },
      {
        day: 'Sunday',
        focus: 'Active Recovery',
        exercises: [],
        cardio: { type: 'Light Swimming/Yoga', duration: 45, intensity: 'low' },
      },
    ],
  };

  switch (level) {
    case 'beginner':
      return beginnerPlan;
    case 'advanced':
      return advancedPlan;
    default:
      return intermediatePlan;
  }
};

// Calculate calories burned based on exercise
export const calculateCaloriesBurned = (
  exerciseType: string,
  duration: number,
  weight: number
): number => {
  // MET values for different exercises (approximations)
  const metValues: Record<string, number> = {
    'running': 9.8,
    'cycling': 7.5,
    'swimming': 8.0,
    'weight_training': 5.0,
    'hiit': 8.0,
    'yoga': 2.5,
    'walking': 3.5,
    'cardio': 6.0,
  };

  const met = metValues[exerciseType.toLowerCase()] || 5.0;
  // Calories = MET × weight (kg) × time (hours)
  return Math.round(met * weight * (duration / 60));
};
