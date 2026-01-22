import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { X } from 'lucide-react';
import { Member } from '@/types';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

const memberSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  phone: z.string().min(10, 'Phone number must be at least 10 digits'),
  age: z.number().min(16, 'Age must be at least 16').max(100, 'Age must be less than 100'),
  height: z.number().min(100, 'Height must be at least 100cm').max(250, 'Height must be less than 250cm'),
  weight: z.number().min(30, 'Weight must be at least 30kg').max(300, 'Weight must be less than 300kg'),
  gender: z.enum(['male', 'female', 'other']),
  fitnessGoal: z.enum(['weight-loss', 'muscle-gain', 'fitness']),
  membershipPlan: z.enum(['basic', 'standard', 'premium']),
});

type MemberFormData = z.infer<typeof memberSchema>;

interface MemberFormProps {
  member?: Member | null;
  onSubmit: (data: Member) => void;
  onClose: () => void;
}

const MemberForm: React.FC<MemberFormProps> = ({ member, onSubmit, onClose }) => {
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<MemberFormData>({
    resolver: zodResolver(memberSchema),
    defaultValues: member ? {
      name: member.name,
      email: member.email,
      phone: member.phone,
      age: member.age,
      height: member.height,
      weight: member.weight,
      gender: member.gender,
      fitnessGoal: member.fitnessGoal,
      membershipPlan: member.membershipPlan,
    } : {
      gender: 'male',
      fitnessGoal: 'fitness',
      membershipPlan: 'basic',
    },
  });

  const onFormSubmit = (data: MemberFormData) => {
    const memberData: Member = {
      id: member?.id || crypto.randomUUID(),
      name: data.name,
      email: data.email,
      phone: data.phone,
      age: data.age,
      height: data.height,
      weight: data.weight,
      gender: data.gender,
      fitnessGoal: data.fitnessGoal,
      membershipPlan: data.membershipPlan,
      joiningDate: member?.joiningDate || new Date().toISOString().split('T')[0],
      isActive: member?.isActive ?? true,
    };
    onSubmit(memberData);
  };

  return (
    <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="glass-card w-full max-w-lg max-h-[90vh] overflow-y-auto">
        <div className="p-6 border-b border-border flex items-center justify-between">
          <h2 className="font-display font-bold text-xl">
            {member ? 'Edit Member' : 'Add New Member'}
          </h2>
          <button onClick={onClose} className="p-2 hover:bg-secondary rounded-lg transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit(onFormSubmit)} className="p-6 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="col-span-2">
              <Label htmlFor="name">Full Name</Label>
              <Input
                id="name"
                {...register('name')}
                className="input-dark mt-1"
                placeholder="John Doe"
              />
              {errors.name && (
                <p className="text-destructive text-sm mt-1">{errors.name.message}</p>
              )}
            </div>

            <div className="col-span-2 sm:col-span-1">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                {...register('email')}
                className="input-dark mt-1"
                placeholder="john@example.com"
              />
              {errors.email && (
                <p className="text-destructive text-sm mt-1">{errors.email.message}</p>
              )}
            </div>

            <div className="col-span-2 sm:col-span-1">
              <Label htmlFor="phone">Phone</Label>
              <Input
                id="phone"
                {...register('phone')}
                className="input-dark mt-1"
                placeholder="+1234567890"
              />
              {errors.phone && (
                <p className="text-destructive text-sm mt-1">{errors.phone.message}</p>
              )}
            </div>

            <div>
              <Label htmlFor="age">Age</Label>
              <Input
                id="age"
                type="number"
                {...register('age', { valueAsNumber: true })}
                className="input-dark mt-1"
                placeholder="25"
              />
              {errors.age && (
                <p className="text-destructive text-sm mt-1">{errors.age.message}</p>
              )}
            </div>

            <div>
              <Label htmlFor="gender">Gender</Label>
              <Select
                value={watch('gender')}
                onValueChange={(value: 'male' | 'female' | 'other') => setValue('gender', value)}
              >
                <SelectTrigger className="input-dark mt-1">
                  <SelectValue placeholder="Select gender" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="male">Male</SelectItem>
                  <SelectItem value="female">Female</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="height">Height (cm)</Label>
              <Input
                id="height"
                type="number"
                {...register('height', { valueAsNumber: true })}
                className="input-dark mt-1"
                placeholder="175"
              />
              {errors.height && (
                <p className="text-destructive text-sm mt-1">{errors.height.message}</p>
              )}
            </div>

            <div>
              <Label htmlFor="weight">Weight (kg)</Label>
              <Input
                id="weight"
                type="number"
                {...register('weight', { valueAsNumber: true })}
                className="input-dark mt-1"
                placeholder="70"
              />
              {errors.weight && (
                <p className="text-destructive text-sm mt-1">{errors.weight.message}</p>
              )}
            </div>

            <div className="col-span-2 sm:col-span-1">
              <Label htmlFor="fitnessGoal">Fitness Goal</Label>
              <Select
                value={watch('fitnessGoal')}
                onValueChange={(value: 'weight-loss' | 'muscle-gain' | 'fitness') => 
                  setValue('fitnessGoal', value)
                }
              >
                <SelectTrigger className="input-dark mt-1">
                  <SelectValue placeholder="Select goal" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="weight-loss">Weight Loss</SelectItem>
                  <SelectItem value="muscle-gain">Muscle Gain</SelectItem>
                  <SelectItem value="fitness">General Fitness</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <Label htmlFor="membershipPlan">Membership Plan</Label>
              <Select
                value={watch('membershipPlan')}
                onValueChange={(value: 'basic' | 'standard' | 'premium') => 
                  setValue('membershipPlan', value)
                }
              >
                <SelectTrigger className="input-dark mt-1">
                  <SelectValue placeholder="Select plan" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="basic">Basic - $29/mo</SelectItem>
                  <SelectItem value="standard">Standard - $49/mo</SelectItem>
                  <SelectItem value="premium">Premium - $79/mo</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="flex gap-3 pt-4">
            <Button type="button" variant="outline" className="flex-1" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit" className="flex-1 btn-primary">
              {member ? 'Update Member' : 'Add Member'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default MemberForm;
