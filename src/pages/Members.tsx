import React, { useState, useEffect } from 'react';
import { Plus, Search, Filter } from 'lucide-react';
import { Member } from '@/types';
import { getMembers, saveMember, deleteMember, initializeSampleData } from '@/lib/storage';
import MemberCard from '@/components/members/MemberCard';
import MemberForm from '@/components/members/MemberForm';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';

const Members: React.FC = () => {
  const [members, setMembers] = useState<Member[]>([]);
  const [filteredMembers, setFilteredMembers] = useState<Member[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState<'all' | 'active' | 'inactive'>('all');
  const [filterPlan, setFilterPlan] = useState<'all' | 'basic' | 'standard' | 'premium'>('all');
  const [showForm, setShowForm] = useState(false);
  const [editingMember, setEditingMember] = useState<Member | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    initializeSampleData();
    loadMembers();
  }, []);

  useEffect(() => {
    filterMembers();
  }, [members, searchQuery, filterStatus, filterPlan]);

  const loadMembers = () => {
    setMembers(getMembers());
  };

  const filterMembers = () => {
    let filtered = [...members];

    // Search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(m =>
        m.name.toLowerCase().includes(query) ||
        m.email.toLowerCase().includes(query) ||
        m.phone.includes(query)
      );
    }

    // Status filter
    if (filterStatus !== 'all') {
      filtered = filtered.filter(m => 
        filterStatus === 'active' ? m.isActive : !m.isActive
      );
    }

    // Plan filter
    if (filterPlan !== 'all') {
      filtered = filtered.filter(m => m.membershipPlan === filterPlan);
    }

    setFilteredMembers(filtered);
  };

  const handleSaveMember = (member: Member) => {
    saveMember(member);
    loadMembers();
    setShowForm(false);
    setEditingMember(null);
    toast({
      title: editingMember ? 'Member updated' : 'Member added',
      description: `${member.name} has been ${editingMember ? 'updated' : 'added'} successfully.`,
    });
  };

  const handleEditMember = (member: Member) => {
    setEditingMember(member);
    setShowForm(true);
  };

  const handleDeleteMember = (id: string) => {
    const member = members.find(m => m.id === id);
    if (window.confirm(`Are you sure you want to delete ${member?.name}?`)) {
      deleteMember(id);
      loadMembers();
      toast({
        title: 'Member deleted',
        description: `${member?.name} has been removed.`,
        variant: 'destructive',
      });
    }
  };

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
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-bold">Members</h1>
          <p className="text-muted-foreground">Manage your gym members</p>
        </div>
        <Button onClick={() => setShowForm(true)} className="btn-primary">
          <Plus className="w-5 h-5 mr-2" />
          Add Member
        </Button>
      </div>

      {/* Filters */}
      <div className="glass-card p-4">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              placeholder="Search by name, email, or phone..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 input-dark"
            />
          </div>
          
          <div className="flex gap-3">
            <Select value={filterStatus} onValueChange={(v: 'all' | 'active' | 'inactive') => setFilterStatus(v)}>
              <SelectTrigger className="w-32 input-dark">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="active">Active</SelectItem>
                <SelectItem value="inactive">Inactive</SelectItem>
              </SelectContent>
            </Select>

            <Select value={filterPlan} onValueChange={(v: 'all' | 'basic' | 'standard' | 'premium') => setFilterPlan(v)}>
              <SelectTrigger className="w-32 input-dark">
                <SelectValue placeholder="Plan" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Plans</SelectItem>
                <SelectItem value="basic">Basic</SelectItem>
                <SelectItem value="standard">Standard</SelectItem>
                <SelectItem value="premium">Premium</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="glass-card p-4 text-center">
          <p className="text-2xl font-bold text-primary">{members.length}</p>
          <p className="text-sm text-muted-foreground">Total</p>
        </div>
        <div className="glass-card p-4 text-center">
          <p className="text-2xl font-bold text-accent">{members.filter(m => m.isActive).length}</p>
          <p className="text-sm text-muted-foreground">Active</p>
        </div>
        <div className="glass-card p-4 text-center">
          <p className="text-2xl font-bold text-neon-orange">
            {members.filter(m => m.membershipPlan === 'premium').length}
          </p>
          <p className="text-sm text-muted-foreground">Premium</p>
        </div>
        <div className="glass-card p-4 text-center">
          <p className="text-2xl font-bold text-neon-purple">{filteredMembers.length}</p>
          <p className="text-sm text-muted-foreground">Filtered</p>
        </div>
      </div>

      {/* Members Grid */}
      {filteredMembers.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {filteredMembers.map((member, index) => (
            <div key={member.id} style={{ animationDelay: `${index * 0.1}s` }}>
              <MemberCard
                member={member}
                onEdit={handleEditMember}
                onDelete={handleDeleteMember}
              />
            </div>
          ))}
        </div>
      ) : (
        <div className="glass-card p-12 text-center">
          <Filter className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
          <h3 className="font-display text-xl font-semibold mb-2">No members found</h3>
          <p className="text-muted-foreground">
            {searchQuery || filterStatus !== 'all' || filterPlan !== 'all'
              ? 'Try adjusting your filters'
              : 'Add your first member to get started'}
          </p>
        </div>
      )}

      {/* Member Form Modal */}
      {showForm && (
        <MemberForm
          member={editingMember}
          onSubmit={handleSaveMember}
          onClose={() => {
            setShowForm(false);
            setEditingMember(null);
          }}
        />
      )}
      </div>
    </div>
  );
};

export default Members;
