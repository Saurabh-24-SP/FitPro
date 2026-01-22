import React, { useState, useEffect } from 'react';
import { Navigate } from 'react-router-dom';
import { Users, DollarSign, TrendingUp, Activity, Edit2, Trash2, CheckCircle, XCircle, UserPlus, Dumbbell, Apple, FileText, CreditCard, Settings, UserCog, Lock, Moon, Sun, Download, AlertCircle, Search, Filter } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line, Legend } from 'recharts';
import { useAuth } from '@/contexts/AuthContext';
import { Member } from '@/types';
import { getMembers, saveMember, deleteMember, initializeSampleData } from '@/lib/storage';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';
import MemberForm from '@/components/members/MemberForm';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';

const Admin: React.FC = () => {
  const { isAdmin, logout } = useAuth();
  const [members, setMembers] = useState<Member[]>([]);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [isDarkMode, setIsDarkMode] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    initializeSampleData();
    setMembers(getMembers());
  }, []);

  if (!isAdmin) {
    return <Navigate to="/dashboard" replace />;
  }

  const handleSaveMember = (member: Member) => {
    saveMember(member);
    setMembers(getMembers());
    setIsDialogOpen(false);
    toast({
      title: 'Member added successfully',
      description: `${member.name} has been added to the system.`,
    });
  };

  const handleToggleStatus = (member: Member) => {
    const updatedMember = { ...member, isActive: !member.isActive };
    saveMember(updatedMember);
    setMembers(getMembers());
    toast({
      title: `Member ${updatedMember.isActive ? 'activated' : 'deactivated'}`,
      description: `${member.name}'s status has been updated.`,
    });
  };

  const handleDelete = (id: string) => {
    const member = members.find(m => m.id === id);
    if (window.confirm(`Are you sure you want to delete ${member?.name}?`)) {
      deleteMember(id);
      setMembers(getMembers());
      toast({
        title: 'Member deleted',
        description: `${member?.name} has been removed.`,
        variant: 'destructive',
      });
    }
  };

  // Statistics
  const totalMembers = members.length;
  const activeMembers = members.filter(m => m.isActive).length;
  const inactiveMembers = members.filter(m => !m.isActive).length;
  const planPrices = { basic: 2407, standard: 4067, premium: 6557 }; // Converted to INR (1 USD = 83 INR)
  const monthlyRevenue = members
    .filter(m => m.isActive)
    .reduce((sum, m) => sum + planPrices[m.membershipPlan], 0);
  
  // New registrations this month
  const currentMonth = new Date().getMonth();
  const newRegistrations = members.filter(m => {
    const joinMonth = new Date(m.joiningDate).getMonth();
    return joinMonth === currentMonth;
  }).length;

  // Chart data
  const planDistribution = [
    { name: 'Basic', value: members.filter(m => m.membershipPlan === 'basic').length, color: 'hsl(220, 70%, 50%)' },
    { name: 'Standard', value: members.filter(m => m.membershipPlan === 'standard').length, color: 'hsl(271, 70%, 50%)' },
    { name: 'Premium', value: members.filter(m => m.membershipPlan === 'premium').length, color: 'hsl(142, 76%, 50%)' },
  ];

  const goalDistribution = [
    { name: 'Weight Loss', value: members.filter(m => m.fitnessGoal === 'weight-loss').length },
    { name: 'Muscle Gain', value: members.filter(m => m.fitnessGoal === 'muscle-gain').length },
    { name: 'Fitness', value: members.filter(m => m.fitnessGoal === 'fitness').length },
  ];

  // Member growth chart data (mock)
  const memberGrowth = [
    { month: 'Jan', members: 10 },
    { month: 'Feb', members: 15 },
    { month: 'Mar', members: 22 },
    { month: 'Apr', members: 18 },
    { month: 'May', members: 25 },
    { month: 'Jun', members: totalMembers },
  ];

  // Revenue chart data (mock)
  const revenueData = [
    { month: 'Jan', revenue: 1200 },
    { month: 'Feb', revenue: 1800 },
    { month: 'Mar', revenue: 2200 },
    { month: 'Apr', revenue: 1900 },
    { month: 'May', revenue: 2500 },
    { month: 'Jun', revenue: monthlyRevenue },
  ];

  // Filtered members
  const filteredMembers = members.filter(member => {
    const matchesSearch = member.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         member.email.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = filterStatus === 'all' || 
                         (filterStatus === 'active' && member.isActive) ||
                         (filterStatus === 'inactive' && !member.isActive);
    return matchesSearch && matchesStatus;
  });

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
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-3xl font-bold text-primary">FitPro Academy</h1>
          <p className="text-muted-foreground">Welcome to FitPro Family</p>
        </div>
      </div>

      {/* Tabs Navigation */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-4 lg:grid-cols-8 gap-2 h-auto p-1 bg-secondary/30">
          <TabsTrigger value="dashboard" className="text-xs sm:text-sm">📊 Dashboard</TabsTrigger>
          <TabsTrigger value="members" className="text-xs sm:text-sm">👥 Members</TabsTrigger>
          <TabsTrigger value="workouts" className="text-xs sm:text-sm">🏋️ Workouts</TabsTrigger>
          <TabsTrigger value="diets" className="text-xs sm:text-sm">🥗 Diets</TabsTrigger>
          <TabsTrigger value="reports" className="text-xs sm:text-sm">📈 Reports</TabsTrigger>
          <TabsTrigger value="payments" className="text-xs sm:text-sm">💳 Payments</TabsTrigger>
          <TabsTrigger value="settings" className="text-xs sm:text-sm">⚙️ Settings</TabsTrigger>
          <TabsTrigger value="controls" className="text-xs sm:text-sm">🔧 Controls</TabsTrigger>
        </TabsList>

        {/* 📊 DASHBOARD TAB */}
        <TabsContent value="dashboard" className="space-y-6 mt-6">
          {/* Overview Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <Card className="glass-card">
              <CardContent className="p-4">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center">
                    <Users className="w-5 h-5 text-primary" />
                  </div>
                  <span className="text-muted-foreground text-sm">Total Members</span>
                </div>
                <p className="text-3xl font-bold">{totalMembers}</p>
              </CardContent>
            </Card>

            <Card className="glass-card">
              <CardContent className="p-4">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-lg bg-green-500/20 flex items-center justify-center">
                    <CheckCircle className="w-5 h-5 text-green-500" />
                  </div>
                  <span className="text-muted-foreground text-sm">Active Members</span>
                </div>
                <p className="text-3xl font-bold">{activeMembers}</p>
              </CardContent>
            </Card>

            <Card className="glass-card">
              <CardContent className="p-4">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-lg bg-red-500/20 flex items-center justify-center">
                    <XCircle className="w-5 h-5 text-red-500" />
                  </div>
                  <span className="text-muted-foreground text-sm">Inactive Members</span>
                </div>
                <p className="text-3xl font-bold">{inactiveMembers}</p>
              </CardContent>
            </Card>

            <Card className="glass-card">
              <CardContent className="p-4">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center">
                    <DollarSign className="w-5 h-5 text-primary" />
                  </div>
                  <span className="text-muted-foreground text-sm">Monthly Revenue</span>
                </div>
                <p className="text-3xl font-bold">₹{monthlyRevenue.toLocaleString('en-IN')}</p>
              </CardContent>
            </Card>

            <Card className="glass-card">
              <CardContent className="p-4">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-lg bg-accent/20 flex items-center justify-center">
                    <Dumbbell className="w-5 h-5 text-accent" />
                  </div>
                  <span className="text-muted-foreground text-sm">Total Trainers</span>
                </div>
                <p className="text-3xl font-bold">3</p>
              </CardContent>
            </Card>

            <Card className="glass-card">
              <CardContent className="p-4">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-lg bg-orange-500/20 flex items-center justify-center">
                    <TrendingUp className="w-5 h-5 text-orange-500" />
                  </div>
                  <span className="text-muted-foreground text-sm">New This Month</span>
                </div>
                <p className="text-3xl font-bold">{newRegistrations}</p>
              </CardContent>
            </Card>
          </div>

          {/* Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <Card className="glass-card">
              <CardHeader>
                <CardTitle>Member Growth</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={memberGrowth}>
                      <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 15%, 20%)" />
                      <XAxis dataKey="month" stroke="hsl(220, 10%, 55%)" tick={{ fill: 'hsl(220, 10%, 55%)', fontSize: 12 }} />
                      <YAxis stroke="hsl(220, 10%, 55%)" tick={{ fill: 'hsl(220, 10%, 55%)', fontSize: 12 }} />
                      <Tooltip contentStyle={{ backgroundColor: 'hsl(220, 20%, 10%)', border: '1px solid hsl(220, 15%, 20%)', borderRadius: '8px' }} />
                      <Line type="monotone" dataKey="members" stroke="hsl(142, 76%, 50%)" strokeWidth={2} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            <Card className="glass-card">
              <CardHeader>
                <CardTitle>Revenue Graph</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={revenueData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 15%, 20%)" />
                      <XAxis dataKey="month" stroke="hsl(220, 10%, 55%)" tick={{ fill: 'hsl(220, 10%, 55%)', fontSize: 12 }} />
                      <YAxis stroke="hsl(220, 10%, 55%)" tick={{ fill: 'hsl(220, 10%, 55%)', fontSize: 12 }} />
                      <Tooltip contentStyle={{ backgroundColor: 'hsl(220, 20%, 10%)', border: '1px solid hsl(220, 15%, 20%)', borderRadius: '8px' }} />
                      <Bar dataKey="revenue" fill="hsl(142, 76%, 50%)" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            <Card className="glass-card">
              <CardHeader>
                <CardTitle>Membership Plans</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie data={planDistribution} cx="50%" cy="50%" innerRadius={40} outerRadius={70} paddingAngle={5} dataKey="value">
                        {planDistribution.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip contentStyle={{ backgroundColor: 'hsl(220, 20%, 10%)', border: '1px solid hsl(220, 15%, 20%)', borderRadius: '8px' }} />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* 👥 MEMBERS TAB */}
        <TabsContent value="members" className="space-y-6 mt-6">
          {/* Add Member Dialog */}
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold">Member Management</h2>
              <p className="text-muted-foreground">Add, edit, and manage gym members</p>
            </div>
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
              <DialogTrigger asChild>
                <Button className="btn-primary">
                  <UserPlus className="w-4 h-4 mr-2" />
                  Add Member
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle className="font-display text-2xl">Add New Member</DialogTitle>
                  <DialogDescription>Enter member details to register them in the system.</DialogDescription>
                </DialogHeader>
                <MemberForm onSubmit={handleSaveMember} onClose={function (): void {
                    throw new Error('Function not implemented.');
                  } } />
              </DialogContent>
            </Dialog>
          </div>

          {/* Search and Filter */}
          <Card className="glass-card">
            <CardContent className="p-4">
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    placeholder="Search members by name or email..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <Select value={filterStatus} onValueChange={setFilterStatus}>
                  <SelectTrigger className="w-full sm:w-[180px]">
                    <Filter className="w-4 h-4 mr-2" />
                    <SelectValue placeholder="Filter by status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Members</SelectItem>
                    <SelectItem value="active">Active Only</SelectItem>
                    <SelectItem value="inactive">Inactive Only</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Members Table */}
          <Card className="glass-card overflow-hidden">
            <CardHeader className="border-b border-border">
              <CardTitle>All Members ({filteredMembers.length})</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-secondary/50">
                    <tr>
                      <th className="text-left p-4 font-medium text-muted-foreground">Member</th>
                      <th className="text-left p-4 font-medium text-muted-foreground">Plan</th>
                      <th className="text-left p-4 font-medium text-muted-foreground">Goal</th>
                      <th className="text-left p-4 font-medium text-muted-foreground">Status</th>
                      <th className="text-left p-4 font-medium text-muted-foreground">Joined</th>
                      <th className="text-left p-4 font-medium text-muted-foreground">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredMembers.map((member) => (
                      <tr key={member.id} className="border-b border-border/50 hover:bg-secondary/30 transition-colors">
                        <td className="p-4">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center overflow-hidden">
                              {member.avatar ? (
                                <img src={member.avatar} alt={member.name} className="w-full h-full object-cover" />
                              ) : (
                                <span className="text-primary font-semibold">{member.name.charAt(0)}</span>
                              )}
                            </div>
                            <div>
                              <p className="font-medium">{member.name}</p>
                              <p className="text-sm text-muted-foreground">{member.email}</p>
                            </div>
                          </div>
                        </td>
                        <td className="p-4">
                          <Badge className={cn(
                            member.membershipPlan === 'premium' && "bg-primary/20 text-primary",
                            member.membershipPlan === 'standard' && "bg-purple-500/20 text-purple-500",
                            member.membershipPlan === 'basic' && "bg-blue-500/20 text-blue-500",
                          )}>
                            {member.membershipPlan}
                          </Badge>
                        </td>
                        <td className="p-4 text-sm capitalize">{member.fitnessGoal.replace('-', ' ')}</td>
                        <td className="p-4">
                          <Badge className={member.isActive ? "bg-green-500/20 text-green-500" : "bg-red-500/20 text-red-500"}>
                            {member.isActive ? 'Active' : 'Inactive'}
                          </Badge>
                        </td>
                        <td className="p-4 text-sm text-muted-foreground">{member.joiningDate}</td>
                        <td className="p-4">
                          <div className="flex items-center gap-2">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleToggleStatus(member)}
                              className={cn(
                                member.isActive 
                                  ? "text-destructive hover:text-destructive hover:bg-destructive/10"
                                  : "text-primary hover:text-primary hover:bg-primary/10"
                              )}
                            >
                              {member.isActive ? <XCircle className="w-4 h-4" /> : <CheckCircle className="w-4 h-4" />}
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleDelete(member.id)}
                              className="text-destructive hover:text-destructive hover:bg-destructive/10"
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Remaining tabs - Workouts, Diets, Reports, Payments, Settings, Controls */}
        <TabsContent value="workouts" className="space-y-6 mt-6">
          <Card className="glass-card">
            <CardHeader>
              <CardTitle>Workout Plan Management</CardTitle>
              <CardDescription>Create and manage workout plans for members</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">Workout plan management coming soon... Admin can create Beginner/Intermediate/Advanced plans, assign exercises with sets/reps, and assign to members.</p>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="diets" className="space-y-6 mt-6">
          <Card className="glass-card">
            <CardHeader>
              <CardTitle>Diet Plan Management</CardTitle>
              <CardDescription>Create and manage diet plans for members</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">Diet plan management coming soon... Admin can create diet plans based on weight, goal, and gender, and assign to members.</p>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="reports" className="space-y-6 mt-6">
          <Card className="glass-card">
            <CardHeader>
              <CardTitle>Reports & Analytics</CardTitle>
              <CardDescription>Monthly reports and member progress tracking</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="p-4 rounded-lg bg-secondary/30">
                  <h3 className="font-medium mb-2">📅 Monthly Joining Report</h3>
                  <p className="text-2xl font-bold">{newRegistrations}</p>
                  <p className="text-sm text-muted-foreground">New members this month</p>
                </div>
                <div className="p-4 rounded-lg bg-secondary/30">
                  <h3 className="font-medium mb-2">📊 Active vs Inactive</h3>
                  <p className="text-2xl font-bold">{activeMembers} / {inactiveMembers}</p>
                  <p className="text-sm text-muted-foreground">Active / Inactive users</p>
                </div>
                <div className="p-4 rounded-lg bg-secondary/30">
                  <h3 className="font-medium mb-2">💰 Revenue Report</h3>
                  <p className="text-2xl font-bold">₹{monthlyRevenue}</p>
                  <p className="text-sm text-muted-foreground">This month's revenue</p>
                </div>
                <div className="p-4 rounded-lg bg-secondary/30">
                  <h3 className="font-medium mb-2">✅ Workout Completion</h3>
                  <p className="text-2xl font-bold">85%</p>
                  <p className="text-sm text-muted-foreground">Average completion rate</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="payments" className="space-y-6 mt-6">
          <Card className="glass-card">
            <CardHeader>
              <CardTitle>Membership & Payments</CardTitle>
              <CardDescription>Manage membership plans and payments</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  { name: 'Basic', price: '₹2,407/month', duration: '3 months', color: 'bg-blue-500' },
                  { name: 'Standard', price: '₹4,067/month', duration: '6 months', color: 'bg-purple-500' },
                  { name: 'Premium', price: '₹6,557/month', duration: '12 months', color: 'bg-primary' },
                ].map((plan) => (
                  <Card key={plan.name} className="bg-secondary/30">
                    <CardHeader>
                      <Badge className={`${plan.color} text-white w-fit`}>{plan.name}</Badge>
                      <CardTitle className="text-2xl">{plan.price}</CardTitle>
                      <CardDescription>Duration: {plan.duration}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <Button className="w-full btn-primary" size="sm">Manage Plan</Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="settings" className="space-y-6 mt-6">
          <Card className="glass-card">
            <CardHeader>
              <CardTitle>Admin Profile & Settings</CardTitle>
              <CardDescription>Manage your admin account</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm text-muted-foreground">Admin Name</label>
                  <Input defaultValue="Admin User" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm text-muted-foreground">Email</label>
                  <Input defaultValue="admin@fitnesspro.com" />
                </div>
              </div>
              <div className="border-t border-border pt-4">
                <h3 className="font-medium mb-4">Change Password</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input type="password" placeholder="New Password" />
                  <Input type="password" placeholder="Confirm Password" />
                </div>
              </div>
              <div className="border-t border-border pt-4">
                <h3 className="font-medium mb-4">Theme Settings</h3>
                <div className="flex items-center gap-4">
                  <Button
                    variant={isDarkMode ? "default" : "outline"}
                    onClick={() => setIsDarkMode(true)}
                    className="flex items-center gap-2"
                  >
                    <Moon className="w-4 h-4" />
                    Dark Mode
                  </Button>
                  <Button
                    variant={!isDarkMode ? "default" : "outline"}
                    onClick={() => setIsDarkMode(false)}
                    className="flex items-center gap-2"
                  >
                    <Sun className="w-4 h-4" />
                    Light Mode
                  </Button>
                </div>
              </div>
              <Button className="w-full btn-primary" onClick={logout}>
                <Lock className="w-4 h-4 mr-2" />
                Logout
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="controls" className="space-y-6 mt-6">
          <Card className="glass-card">
            <CardHeader>
              <CardTitle>Admin Controls</CardTitle>
              <CardDescription>Manage system data and users</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="p-4 rounded-lg bg-secondary/30 flex items-center justify-between">
                <div>
                  <h3 className="font-medium">Delete Inactive Users</h3>
                  <p className="text-sm text-muted-foreground">Remove all inactive members from the system</p>
                </div>
                <Button variant="destructive">
                  <Trash2 className="w-4 h-4 mr-2" />
                  Delete
                </Button>
              </div>
              <div className="p-4 rounded-lg bg-secondary/30 flex items-center justify-between">
                <div>
                  <h3 className="font-medium">Export Data</h3>
                  <p className="text-sm text-muted-foreground">Download all member data as CSV file</p>
                </div>
                <Button className="btn-primary">
                  <Download className="w-4 h-4 mr-2" />
                  Export CSV
                </Button>
              </div>
              <div className="p-4 rounded-lg bg-secondary/30 flex items-center justify-between">
                <div>
                  <h3 className="font-medium">Reset Member Data</h3>
                  <p className="text-sm text-muted-foreground">Clear all member workout and progress data</p>
                </div>
                <Button variant="destructive">
                  <AlertCircle className="w-4 h-4 mr-2" />
                  Reset
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

      </Tabs>
      </div>
    </div>
  );
};

export default Admin;

