import React from 'react';
import { Edit2, Trash2, Activity } from 'lucide-react';
import { Member } from '@/types';
import { calculateBMI, getBMIStatus } from '@/lib/fitness';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

interface MemberCardProps {
  member: Member;
  onEdit: (member: Member) => void;
  onDelete: (id: string) => void;
}

const MemberCard: React.FC<MemberCardProps> = ({ member, onEdit, onDelete }) => {
  const bmi = calculateBMI(member.weight, member.height);
  const { status, color } = getBMIStatus(bmi);

  const goalLabels = {
    'weight-loss': 'Weight Loss',
    'muscle-gain': 'Muscle Gain',
    'fitness': 'General Fitness',
  };

  const planColors = {
    basic: 'bg-muted text-muted-foreground',
    standard: 'bg-accent/20 text-accent',
    premium: 'bg-primary/20 text-primary',
  };

  return (
    <div className="glass-card-hover p-5 animate-fade-in-up">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center">
            <span className="text-primary font-bold text-lg">
              {member.name.charAt(0)}
            </span>
          </div>
          <div>
            <h3 className="font-semibold text-lg">{member.name}</h3>
            <p className="text-sm text-muted-foreground">{member.email}</p>
          </div>
        </div>
        <div className={cn(
          "px-2 py-1 rounded-full text-xs font-medium",
          member.isActive ? "bg-primary/20 text-primary" : "bg-destructive/20 text-destructive"
        )}>
          {member.isActive ? 'Active' : 'Inactive'}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-4">
        <div>
          <p className="text-xs text-muted-foreground">Age</p>
          <p className="font-medium">{member.age} years</p>
        </div>
        <div>
          <p className="text-xs text-muted-foreground">Gender</p>
          <p className="font-medium capitalize">{member.gender}</p>
        </div>
        <div>
          <p className="text-xs text-muted-foreground">Height / Weight</p>
          <p className="font-medium">{member.height}cm / {member.weight}kg</p>
        </div>
        <div>
          <p className="text-xs text-muted-foreground">BMI</p>
          <p className={cn("font-medium", color)}>{bmi} ({status})</p>
        </div>
      </div>

      <div className="flex items-center gap-2 mb-4">
        <span className={cn(
          "px-3 py-1 rounded-full text-xs font-medium capitalize",
          planColors[member.membershipPlan]
        )}>
          {member.membershipPlan}
        </span>
        <span className="px-3 py-1 rounded-full text-xs font-medium bg-secondary text-secondary-foreground">
          {goalLabels[member.fitnessGoal]}
        </span>
      </div>

      <div className="flex items-center gap-2 pt-4 border-t border-border">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => onEdit(member)}
          className="flex-1"
        >
          <Edit2 className="w-4 h-4 mr-2" />
          Edit
        </Button>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => onDelete(member.id)}
          className="flex-1 text-destructive hover:text-destructive hover:bg-destructive/10"
        >
          <Trash2 className="w-4 h-4 mr-2" />
          Delete
        </Button>
      </div>
    </div>
  );
};

export default MemberCard;
