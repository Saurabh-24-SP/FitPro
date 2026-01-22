import React, { useEffect, useState } from 'react';
import { Activity, TrendingUp, Calendar, Target, Dumbbell, Apple, Flame, Award, CheckCircle, Clock, User, Lock, Mail, Phone, Ruler, Weight } from 'lucide-react';
import { Member } from '@/types';
import { getMemberById } from '@/lib/storage';
import { calculateBMI, getTrainingPlan, getDietPlan } from '@/lib/fitness';
import ProgressChart from '@/components/dashboard/ProgressChart';
import CaloriesChart from '@/components/dashboard/CaloriesChart';
import { useAuth } from '@/contexts/AuthContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

const MemberDashboard: React.FC = () => {
  const { user, logout } = useAuth();
  const [member, setMember] = useState<Member | null>(null);
  const [activeTab, setActiveTab] = useState('home');

  useEffect(() => {
    if (user?.memberId) {
      const memberData = getMemberById(user.memberId);
      setMember(memberData || null);
    }
  }, [user]);

  if (!member) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-muted-foreground">Loading your profile...</p>
        </div>
      </div>
    );
  }

  const bmi = calculateBMI(member.weight, member.height);
  const bmiCategory = 
    bmi < 18.5 ? 'Underweight' :
    bmi < 25 ? 'Normal' :
    bmi < 30 ? 'Overweight' : 'Obese';

  const membershipDuration = Math.floor(
    (new Date().getTime() - new Date(member.joiningDate).getTime()) / (1000 * 60 * 60 * 24)
  );

  const planDetails = {
    basic: { name: 'Basic', price: '₹2,407/month', color: 'bg-blue-500', duration: '3 months' },
    standard: { name: 'Standard', price: '₹4,067/month', color: 'bg-purple-500', duration: '6 months' },
    premium: { name: 'Premium', price: '₹6,557/month', color: 'bg-primary', duration: '12 months' },
  };

  const currentPlan = planDetails[member.membershipPlan];
  
  // Calculate membership end date based on plan duration
  const membershipEndDate = new Date(member.joiningDate);
  const durationMonths = parseInt(currentPlan.duration.split(' ')[0]);
  membershipEndDate.setMonth(membershipEndDate.getMonth() + durationMonths);
  
  // Display the plan duration directly (no calculation needed)
  const actualDuration = currentPlan.duration;

  const trainingPlan = getTrainingPlan('beginner', member.fitnessGoal);
  const dietPlan = getDietPlan(member.fitnessGoal, member.gender);

  const todayCalories = 450; // Mock data
  const lastWorkout = 'Yesterday';
  const totalActiveDays = membershipDuration;

  return (
    <div className="space-y-6 relative">
      {/* Background Image */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1571902943202-507ec2618e8f?q=80&w=2075&auto=format&fit=crop')",
            opacity: 0.15
          }}
        />
      </div>

      <div className="relative z-10">
      {/* Header with Tabs */}
      <div className="animate-fade-in-up">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="font-display text-3xl font-bold mb-1">
              Welcome back, <span className="text-primary font-bold">{member.name}</span>
            </h1>
            <p className="text-muted-foreground">
              Track your fitness journey and stay motivated!
            </p>
          </div>
          <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center overflow-hidden border-2 border-primary">
            {member.avatar ? (
              <img src={member.avatar} alt={member.name} className="w-full h-full object-cover" />
            ) : (
              <span className="text-primary font-bold text-2xl">{member.name.charAt(0)}</span>
            )}
          </div>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-4 lg:grid-cols-8 gap-2 h-auto p-1 bg-secondary/30">
            <TabsTrigger value="home" className="text-xs sm:text-sm">🏠 Home</TabsTrigger>
            <TabsTrigger value="workout" className="text-xs sm:text-sm">🏋️ Workout</TabsTrigger>
            <TabsTrigger value="diet" className="text-xs sm:text-sm">🥗 Diet</TabsTrigger>
            <TabsTrigger value="tracker" className="text-xs sm:text-sm">📊 Tracker</TabsTrigger>
            <TabsTrigger value="activity" className="text-xs sm:text-sm">📅 Activity</TabsTrigger>
            <TabsTrigger value="membership" className="text-xs sm:text-sm">🧾 Plan</TabsTrigger>
            <TabsTrigger value="profile" className="text-xs sm:text-sm">⚙️ Profile</TabsTrigger>
            <TabsTrigger value="logout" onClick={logout} className="text-xs sm:text-sm text-destructive">🔐 Logout</TabsTrigger>
          </TabsList>

          {/* 🏠 HOME TAB */}
          <TabsContent value="home" className="space-y-6 mt-6">
            {/* Quick Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <Card className="glass-card">
                <CardContent className="p-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center">
                      <Activity className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Current BMI</p>
                      <p className="text-2xl font-bold">{bmi.toFixed(1)}</p>
                      <p className="text-xs text-muted-foreground">{bmiCategory}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="glass-card">
                <CardContent className="p-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-accent/20 flex items-center justify-center">
                      <Weight className="w-5 h-5 text-accent" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Current Weight</p>
                      <p className="text-2xl font-bold">{member.weight} kg</p>
                      <p className="text-xs text-primary">Goal: {member.fitnessGoal.replace('-', ' ')}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="glass-card">
                <CardContent className="p-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-orange-500/20 flex items-center justify-center">
                      <Flame className="w-5 h-5 text-orange-500" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Calories Burned</p>
                      <p className="text-2xl font-bold">{todayCalories}</p>
                      <p className="text-xs text-muted-foreground">Today</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="glass-card">
                <CardContent className="p-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-green-500/20 flex items-center justify-center">
                      <CheckCircle className="w-5 h-5 text-green-500" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Workout Status</p>
                      <p className="text-lg font-bold">Active</p>
                      <p className="text-xs text-muted-foreground">Last: {lastWorkout}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Membership Validity */}
            <Card className="glass-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-primary" />
                  Membership Status
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Plan</p>
                    <Badge className={`${currentPlan.color} text-white`}>{currentPlan.name}</Badge>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Valid Until</p>
                    <p className="font-medium">{membershipEndDate.toLocaleDateString()}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Days Active</p>
                    <p className="font-medium">{totalActiveDays} days</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <button onClick={() => setActiveTab('workout')} className="glass-card-hover p-4 text-left">
                <Dumbbell className="w-8 h-8 text-primary mb-2" />
                <h3 className="font-medium mb-1">My Workout Plan</h3>
                <p className="text-sm text-muted-foreground">View today's exercises</p>
              </button>
              <button onClick={() => setActiveTab('diet')} className="glass-card-hover p-4 text-left">
                <Apple className="w-8 h-8 text-primary mb-2" />
                <h3 className="font-medium mb-1">Diet Plan</h3>
                <p className="text-sm text-muted-foreground">Personalized meal plan</p>
              </button>
              <button onClick={() => setActiveTab('tracker')} className="glass-card-hover p-4 text-left">
                <TrendingUp className="w-8 h-8 text-primary mb-2" />
                <h3 className="font-medium mb-1">Progress Tracker</h3>
                <p className="text-sm text-muted-foreground">View your charts</p>
              </button>
            </div>
          </TabsContent>

          {/* 🏋️ WORKOUT TAB */}
          <TabsContent value="workout" className="space-y-6 mt-6">
            <Card className="glass-card">
              <CardHeader>
                <CardTitle className="font-display">My Workout Plan</CardTitle>
                <CardDescription>
                  Level: <Badge variant="outline">{trainingPlan.level}</Badge> • 
                  Goal: <Badge variant="outline" className="ml-2">{member.fitnessGoal.replace('-', ' ')}</Badge>
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {trainingPlan.weeklySchedule.map((day, index) => (
                    <Card key={index} className="bg-secondary/30">
                      <CardHeader className="pb-3">
                        <div className="flex items-center justify-between">
                          <CardTitle className="text-lg">{day.day}</CardTitle>
                          <Badge className="bg-primary/20 text-primary">{day.focus}</Badge>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-2">
                          {day.exercises.map((exercise, idx) => (
                            <div key={idx} className="flex items-center justify-between p-3 rounded-lg bg-background/50">
                              <div className="flex items-center gap-3">
                                <CheckCircle className="w-4 h-4 text-muted-foreground" />
                                <span className="font-medium">{exercise.name}</span>
                              </div>
                              <div className="text-sm text-muted-foreground">
                                {exercise.sets} sets × {exercise.reps} reps • Rest: {exercise.rest}
                              </div>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* 🥗 DIET TAB */}
          <TabsContent value="diet" className="space-y-6 mt-6">
            <Card className="glass-card">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="font-display">Diet Plan</CardTitle>
                    <CardDescription>
                      {dietPlan.totalCalories} calories/day • Goal: {member.fitnessGoal.replace('-', ' ')}
                    </CardDescription>
                  </div>
                  <Flame className="w-8 h-8 text-primary" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {(['breakfast', 'lunch', 'dinner', 'snacks'] as const).map((mealType) => (
                    <Card key={mealType} className="bg-secondary/30">
                      <CardHeader>
                        <CardTitle className="text-lg capitalize flex items-center gap-2">
                          {mealType === 'breakfast' && '🍳'}
                          {mealType === 'lunch' && '🍛'}
                          {mealType === 'dinner' && '🍽️'}
                          {mealType === 'snacks' && '🥜'}
                          {mealType}
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <ul className="space-y-2">
                          {dietPlan[mealType].map((item, idx) => (
                            <li key={idx} className="flex items-center gap-2 text-sm">
                              <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                              {item}
                            </li>
                          ))}
                        </ul>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* 📊 TRACKER TAB */}
          <TabsContent value="tracker" className="space-y-6 mt-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="lg:col-span-1">
                <ProgressChart />
              </div>
              <div className="lg:col-span-1">
                <CaloriesChart />
              </div>
            </div>

            {/* Personal Stats */}
            <Card className="glass-card">
              <CardHeader>
                <CardTitle className="font-display">Your Health Metrics</CardTitle>
                <CardDescription>Current health indicators</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="text-center p-4 rounded-lg bg-secondary/30">
                    <Activity className="w-8 h-8 text-primary mx-auto mb-2" />
                    <p className="text-3xl font-bold">{bmi.toFixed(1)}</p>
                    <p className="text-sm text-muted-foreground">BMI - {bmiCategory}</p>
                  </div>
                  <div className="text-center p-4 rounded-lg bg-secondary/30">
                    <Weight className="w-8 h-8 text-accent mx-auto mb-2" />
                    <p className="text-3xl font-bold">{member.weight}</p>
                    <p className="text-sm text-muted-foreground">Current Weight (kg)</p>
                  </div>
                  <div className="text-center p-4 rounded-lg bg-secondary/30">
                    <Ruler className="w-8 h-8 text-green-500 mx-auto mb-2" />
                    <p className="text-3xl font-bold">{member.height}</p>
                    <p className="text-sm text-muted-foreground">Height (cm)</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* 📅 ACTIVITY TAB */}
          <TabsContent value="activity" className="space-y-6 mt-6">
            <Card className="glass-card">
              <CardHeader>
                <CardTitle className="font-display">Attendance & Activity</CardTitle>
                <CardDescription>Your gym visit history</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                  <div className="text-center p-4 rounded-lg bg-secondary/30">
                    <Award className="w-8 h-8 text-primary mx-auto mb-2" />
                    <p className="text-2xl font-bold">{totalActiveDays}</p>
                    <p className="text-sm text-muted-foreground">Total Active Days</p>
                  </div>
                  <div className="text-center p-4 rounded-lg bg-secondary/30">
                    <Clock className="w-8 h-8 text-accent mx-auto mb-2" />
                    <p className="text-2xl font-bold">{lastWorkout}</p>
                    <p className="text-sm text-muted-foreground">Last Workout</p>
                  </div>
                  <div className="text-center p-4 rounded-lg bg-secondary/30">
                    <TrendingUp className="w-8 h-8 text-green-500 mx-auto mb-2" />
                    <p className="text-2xl font-bold">85%</p>
                    <p className="text-sm text-muted-foreground">Attendance Rate</p>
                  </div>
                </div>

                <div className="space-y-2">
                  <h3 className="font-medium mb-3">Recent Activity</h3>
                  {[1, 2, 3, 4, 5].map((_, index) => (
                    <div key={index} className="flex items-center justify-between p-3 rounded-lg bg-secondary/30">
                      <div className="flex items-center gap-3">
                        <CheckCircle className="w-4 h-4 text-primary" />
                        <span>Workout Session</span>
                      </div>
                      <span className="text-sm text-muted-foreground">
                        {new Date(Date.now() - index * 24 * 60 * 60 * 1000).toLocaleDateString()}
                      </span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* 🧾 MEMBERSHIP TAB */}
          <TabsContent value="membership" className="space-y-6 mt-6">
            <Card className="glass-card">
              <CardHeader>
                <CardTitle className="font-display">Membership Details</CardTitle>
                <CardDescription>Your current plan and benefits</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <p className="text-sm text-muted-foreground mb-2">Plan Name</p>
                      <Badge className={`${currentPlan.color} text-white text-lg px-4 py-2`}>
                        {currentPlan.name} Plan
                      </Badge>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground mb-2">Price</p>
                      <p className="text-2xl font-bold">{currentPlan.price}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground mb-2">Start Date</p>
                      <p className="font-medium">{new Date(member.joiningDate).toLocaleDateString()}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground mb-2">End Date</p>
                      <p className="font-medium">{membershipEndDate.toLocaleDateString()}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground mb-2">Status</p>
                      <Badge className={member.isActive ? "bg-green-500" : "bg-red-500"}>
                        {member.isActive ? 'Active' : 'Expired'}
                      </Badge>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground mb-2">Duration</p>
                      <p className="font-medium">{actualDuration}</p>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-border">
                    <button className="w-full btn-primary py-3">
                      Renew Membership
                    </button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* ⚙️ PROFILE TAB */}
          <TabsContent value="profile" className="space-y-6 mt-6">
            <Card className="glass-card">
              <CardHeader>
                <CardTitle className="font-display">Profile Settings</CardTitle>
                <CardDescription>Update your personal information</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {/* Profile Photo */}
                  <div className="flex items-center gap-4">
                    <div className="w-20 h-20 rounded-full bg-primary/20 flex items-center justify-center overflow-hidden border-2 border-primary">
                      {member.avatar ? (
                        <img src={member.avatar} alt={member.name} className="w-full h-full object-cover" />
                      ) : (
                        <span className="text-primary font-bold text-3xl">{member.name.charAt(0)}</span>
                      )}
                    </div>
                    <button className="btn-primary">
                      Change Photo
                    </button>
                  </div>

                  {/* Personal Info */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-sm text-muted-foreground flex items-center gap-2">
                        <User className="w-4 h-4" />
                        Full Name
                      </label>
                      <input
                        type="text"
                        defaultValue={member.name}
                        className="w-full p-3 rounded-lg bg-secondary/30 border border-border focus:border-primary outline-none"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm text-muted-foreground flex items-center gap-2">
                        <Mail className="w-4 h-4" />
                        Email
                      </label>
                      <input
                        type="email"
                        defaultValue={member.email}
                        className="w-full p-3 rounded-lg bg-secondary/30 border border-border focus:border-primary outline-none"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm text-muted-foreground flex items-center gap-2">
                        <Phone className="w-4 h-4" />
                        Phone
                      </label>
                      <input
                        type="tel"
                        defaultValue={member.phone}
                        className="w-full p-3 rounded-lg bg-secondary/30 border border-border focus:border-primary outline-none"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm text-muted-foreground flex items-center gap-2">
                        <Calendar className="w-4 h-4" />
                        Age
                      </label>
                      <input
                        type="number"
                        defaultValue={member.age}
                        className="w-full p-3 rounded-lg bg-secondary/30 border border-border focus:border-primary outline-none"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm text-muted-foreground flex items-center gap-2">
                        <Ruler className="w-4 h-4" />
                        Height (cm)
                      </label>
                      <input
                        type="number"
                        defaultValue={member.height}
                        className="w-full p-3 rounded-lg bg-secondary/30 border border-border focus:border-primary outline-none"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm text-muted-foreground flex items-center gap-2">
                        <Weight className="w-4 h-4" />
                        Weight (kg)
                      </label>
                      <input
                        type="number"
                        defaultValue={member.weight}
                        className="w-full p-3 rounded-lg bg-secondary/30 border border-border focus:border-primary outline-none"
                      />
                    </div>
                  </div>

                  {/* Password Change */}
                  <div className="pt-4 border-t border-border">
                    <h3 className="font-medium mb-4 flex items-center gap-2">
                      <Lock className="w-4 h-4" />
                      Change Password
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <input
                        type="password"
                        placeholder="New Password"
                        className="w-full p-3 rounded-lg bg-secondary/30 border border-border focus:border-primary outline-none"
                      />
                      <input
                        type="password"
                        placeholder="Confirm Password"
                        className="w-full p-3 rounded-lg bg-secondary/30 border border-border focus:border-primary outline-none"
                      />
                    </div>
                  </div>

                  <button className="w-full btn-primary py-3">
                    Save Changes
                  </button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

        </Tabs>
      </div>
      </div>
    </div>
  );
};

export default MemberDashboard;
