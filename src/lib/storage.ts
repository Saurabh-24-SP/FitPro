import { Member, User, WorkoutLog, WeightLog } from '@/types';

const STORAGE_KEYS = {
  MEMBERS: 'gym_members',
  USERS: 'gym_users',
  CURRENT_USER: 'gym_current_user',
  WORKOUT_LOGS: 'gym_workout_logs',
  WEIGHT_LOGS: 'gym_weight_logs',
};

// Generic storage helpers
const getItem = <T>(key: string, defaultValue: T): T => {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : defaultValue;
  } catch {
    return defaultValue;
  }
};

const setItem = <T>(key: string, value: T): void => {
  localStorage.setItem(key, JSON.stringify(value));
};

// Members
export const getMembers = (): Member[] => getItem(STORAGE_KEYS.MEMBERS, []);

export const saveMember = (member: Member): void => {
  const members = getMembers();
  const existingIndex = members.findIndex(m => m.id === member.id);
  
  if (existingIndex >= 0) {
    members[existingIndex] = member;
  } else {
    members.push(member);
  }
  
  setItem(STORAGE_KEYS.MEMBERS, members);
};

export const deleteMember = (id: string): void => {
  const members = getMembers().filter(m => m.id !== id);
  setItem(STORAGE_KEYS.MEMBERS, members);
};

export const getMemberById = (id: string): Member | undefined => {
  return getMembers().find(m => m.id === id);
};

// Users & Auth
export const getUsers = (): User[] => {
  const defaultUsers: User[] = [
    { id: '1', email: 'admin@gym.com', name: 'Admin', role: 'admin' },
  ];
  return getItem(STORAGE_KEYS.USERS, defaultUsers);
};

export const getCurrentUser = (): User | null => getItem(STORAGE_KEYS.CURRENT_USER, null);

export const setCurrentUser = (user: User | null): void => {
  if (user) {
    setItem(STORAGE_KEYS.CURRENT_USER, user);
  } else {
    localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
  }
};

export const login = (email: string, password: string): User | null => {
  // Admin auth
  if (email === 'admin@gym.com' && password === 'admin123') {
    const user: User = { id: '1', email, name: 'Admin', role: 'admin' };
    setCurrentUser(user);
    return user;
  }
  
  // Check if member exists with correct password
  const members = getMembers();
  const member = members.find(m => m.email === email);
  if (member) {
    // Check if member has password stored or use default for legacy members
    const memberPassword = member.password || 'member123';
    if (password === memberPassword) {
      const user: User = { id: member.id, email, name: member.name, role: 'member', memberId: member.id };
      setCurrentUser(user);
      return user;
    }
  }
  
  return null;
};

export const logout = (): void => {
  setCurrentUser(null);
};

// Workout Logs
export const getWorkoutLogs = (memberId?: string): WorkoutLog[] => {
  const logs = getItem<WorkoutLog[]>(STORAGE_KEYS.WORKOUT_LOGS, []);
  return memberId ? logs.filter(l => l.memberId === memberId) : logs;
};

export const saveWorkoutLog = (log: WorkoutLog): void => {
  const logs = getWorkoutLogs();
  logs.push(log);
  setItem(STORAGE_KEYS.WORKOUT_LOGS, logs);
};

// Weight Logs
export const getWeightLogs = (memberId?: string): WeightLog[] => {
  const logs = getItem<WeightLog[]>(STORAGE_KEYS.WEIGHT_LOGS, []);
  return memberId ? logs.filter(l => l.memberId === memberId) : logs;
};

export const saveWeightLog = (log: WeightLog): void => {
  const logs = getWeightLogs();
  logs.push(log);
  setItem(STORAGE_KEYS.WEIGHT_LOGS, logs);
};

// Initialize with sample data
export const initializeSampleData = (): void => {
  const members = getMembers();
  
  if (members.length === 0) {
    const sampleMembers: Member[] = [
      {
        id: '1',
        name: 'John Doe',
        email: 'john@example.com',
        phone: '+1234567890',
        age: 28,
        height: 180,
        weight: 82,
        gender: 'male',
        fitnessGoal: 'muscle-gain',
        membershipPlan: 'premium',
        joiningDate: '2024-01-15',
        isActive: true,
      },
      {
        id: '2',
        name: 'Sarah Johnson',
        email: 'sarah@example.com',
        phone: '+1234567891',
        age: 25,
        height: 165,
        weight: 62,
        gender: 'female',
        fitnessGoal: 'fitness',
        membershipPlan: 'standard',
        joiningDate: '2024-02-20',
        isActive: true,
      },
      {
        id: '3',
        name: 'Mike Chen',
        email: 'mike@example.com',
        phone: '+1234567892',
        age: 32,
        height: 175,
        weight: 90,
        gender: 'male',
        fitnessGoal: 'weight-loss',
        membershipPlan: 'basic',
        joiningDate: '2024-03-01',
        isActive: true,
      },
      {
        id: '4',
        name: 'Emily Davis',
        email: 'emily@example.com',
        phone: '+1234567893',
        age: 29,
        height: 170,
        weight: 58,
        gender: 'female',
        fitnessGoal: 'muscle-gain',
        membershipPlan: 'premium',
        joiningDate: '2024-01-10',
        isActive: false,
      },
      {
        id: '5',
        name: 'Alex Rivera',
        email: 'alex@example.com',
        phone: '+1234567894',
        age: 27,
        height: 178,
        weight: 75,
        gender: 'male',
        fitnessGoal: 'fitness',
        membershipPlan: 'standard',
        joiningDate: '2024-02-05',
        isActive: true,
      },
    ];
    
    setItem(STORAGE_KEYS.MEMBERS, sampleMembers);
  }
};
