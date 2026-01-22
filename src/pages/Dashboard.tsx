import React, { useEffect, useState } from 'react';
import { Users, UserCheck, DollarSign, Activity, TrendingUp, Dumbbell } from 'lucide-react';
import { Member } from '@/types';
import { getMembers, initializeSampleData } from '@/lib/storage';
import { calculateBMI } from '@/lib/fitness';
import StatCard from '@/components/dashboard/StatCard';
import BMIChart from '@/components/dashboard/BMIChart';
import ProgressChart from '@/components/dashboard/ProgressChart';
import CaloriesChart from '@/components/dashboard/CaloriesChart';
import { useAuth } from '@/contexts/AuthContext';

const Dashboard: React.FC = () => {
  const [members, setMembers] = useState<Member[]>([]);
  const { user } = useAuth();

  useEffect(() => {
    initializeSampleData();
    setMembers(getMembers());
  }, []);

  const totalMembers = members.length;
  const activeMembers = members.filter(m => m.isActive).length;
  
  const planPrices = { basic: 29, standard: 49, premium: 79 };
  const monthlyRevenue = members
    .filter(m => m.isActive)
    .reduce((sum, m) => sum + planPrices[m.membershipPlan], 0);

  const averageBMI = members.length > 0
    ? (members.reduce((sum, m) => sum + calculateBMI(m.weight, m.height), 0) / members.length).toFixed(1)
    : '0';

  const recentMembers = members
    .sort((a, b) => new Date(b.joiningDate).getTime() - new Date(a.joiningDate).getTime())
    .slice(0, 5);

  return (
    <div className="space-y-8 relative">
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

      <div className="relative z-10 space-y-8">
      {/* Header */}
      <div className="animate-fade-in-up">
        <h1 className="font-display text-3xl font-bold mb-2">
          Welcome back, <span className="gradient-text">{user?.name}</span>
        </h1>
        <p className="text-muted-foreground">
          Here's what's happening at your gym today.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Members"
          value={totalMembers}
          subtitle="All time registrations"
          icon={Users}
          trend={{ value: 12, isPositive: true }}
          className="stagger-1"
        />
        <StatCard
          title="Active Members"
          value={activeMembers}
          subtitle="Currently subscribed"
          icon={UserCheck}
          trend={{ value: 8, isPositive: true }}
          className="stagger-2"
          iconColor="text-accent"
        />
        <StatCard
          title="Monthly Revenue"
          value={`₹${monthlyRevenue.toLocaleString('en-IN')}`}
          subtitle="This month"
          icon={DollarSign}
          trend={{ value: 15, isPositive: true }}
          className="stagger-3"
          iconColor="text-neon-orange"
        />
        <StatCard
          title="Average BMI"
          value={averageBMI}
          subtitle="Member average"
          icon={Activity}
          className="stagger-4"
          iconColor="text-neon-purple"
        />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ProgressChart />
        <CaloriesChart />
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <BMIChart members={members} />
        
        {/* Recent Members */}
        <div className="lg:col-span-2 glass-card p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-display font-semibold text-lg">Recent Members</h3>
            <a href="/members" className="text-primary text-sm hover:underline">View All</a>
          </div>
          
          <div className="space-y-4">
            {recentMembers.map((member, index) => (
              <div
                key={member.id}
                className="flex items-center gap-4 p-3 rounded-lg bg-secondary/30 hover:bg-secondary/50 transition-colors"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                  <span className="text-primary font-semibold">{member.name.charAt(0)}</span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium truncate">{member.name}</p>
                  <p className="text-sm text-muted-foreground">{member.email}</p>
                </div>
                <div className="text-right">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium capitalize ${
                    member.membershipPlan === 'premium' 
                      ? 'bg-primary/20 text-primary'
                      : member.membershipPlan === 'standard'
                      ? 'bg-accent/20 text-accent'
                      : 'bg-muted text-muted-foreground'
                  }`}>
                    {member.membershipPlan}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="glass-card p-6">
        <h3 className="font-display font-semibold text-lg mb-4">Quick Actions</h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <a
            href="/members"
            className="p-4 rounded-xl bg-secondary/50 hover:bg-secondary transition-colors text-center"
          >
            <Users className="w-8 h-8 mx-auto mb-2 text-primary" />
            <span className="text-sm font-medium">Add Member</span>
          </a>
          <a
            href="/fitness-tracker"
            className="p-4 rounded-xl bg-secondary/50 hover:bg-secondary transition-colors text-center"
          >
            <Activity className="w-8 h-8 mx-auto mb-2 text-accent" />
            <span className="text-sm font-medium">Track Workout</span>
          </a>
          <a
            href="/diet-plans"
            className="p-4 rounded-xl bg-secondary/50 hover:bg-secondary transition-colors text-center"
          >
            <TrendingUp className="w-8 h-8 mx-auto mb-2 text-neon-orange" />
            <span className="text-sm font-medium">View Diet Plans</span>
          </a>
          <a
            href="/training-plans"
            className="p-4 rounded-xl bg-secondary/50 hover:bg-secondary transition-colors text-center"
          >
            <Dumbbell className="w-8 h-8 mx-auto mb-2 text-neon-purple" />
            <span className="text-sm font-medium">Training Plans</span>
          </a>
        </div>
      </div>
      </div>
    </div>
  );
};

export default Dashboard;
