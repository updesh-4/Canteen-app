import React from 'react';
import { useForm } from 'react-hook-form';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { studentsApi } from '../api';

interface CreateStudentFormProps {
  onSuccess?: () => void;
}

interface FormData {
  name: string;
}

export const CreateStudentForm: React.FC<CreateStudentFormProps> = ({ onSuccess }) => {
  const queryClient = useQueryClient();

  const { register, handleSubmit, formState: { errors }, reset } = useForm<FormData>();

  const createStudentMutation = useMutation({
    mutationFn: studentsApi.create,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['students'] });
      reset();
      onSuccess?.();
    },
  });

  const onSubmit = (data: FormData) => {
    createStudentMutation.mutate(data);
  };

  return (
    <div className="card p-6 max-w-2xl mx-auto">
      <h2 className="text-2xl font-bold text-gray-900 mb-2">Add New Student</h2>
      <p className="text-gray-600 mb-6">
        Create a new student account with an auto-generated referral code.
      </p>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div>
          <label htmlFor="name" className="label">Student Name *</label>
          <input
            type="text"
            id="name"
            placeholder="Enter full name"
            {...register('name', {
              required: 'Student name is required',
              minLength: { value: 2, message: 'Name must be at least 2 characters' },
              maxLength: { value: 50, message: 'Name must be less than 50 characters' },
              pattern: {
                value: /^[a-zA-Z\s]+$/,
                message: 'Name can only contain letters and spaces',
              },
            })}
            className={`input ${errors.name ? 'input-error' : ''}`}
          />
          {errors.name && (
            <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>
          )}
        </div>

        {createStudentMutation.isError && (
          <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded">
            <p className="text-red-700 text-sm">Failed to create student. Please try again.</p>
          </div>
        )}

        {createStudentMutation.isSuccess && (
          <div className="bg-green-50 border-l-4 border-green-500 p-4 rounded">
            <p className="text-green-700 text-sm font-medium">
              Student created successfully! Referral code has been generated.
            </p>
          </div>
        )}

        <button
          type="submit"
          className="btn btn-primary w-full"
          disabled={createStudentMutation.isPending}
        >
          {createStudentMutation.isPending ? 'Creating...' : 'Create Student'}
        </button>
      </form>
    </div>
  );
};
