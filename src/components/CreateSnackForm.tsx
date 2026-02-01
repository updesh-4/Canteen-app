import React from 'react';
import { useForm } from 'react-hook-form';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { snacksApi } from '../api';

interface CreateSnackFormProps {
  onSuccess?: () => void;
}

interface FormData {
  name: string;
  price: number;
}

export const CreateSnackForm: React.FC<CreateSnackFormProps> = ({ onSuccess }) => {
  const queryClient = useQueryClient();

  const { register, handleSubmit, formState: { errors }, reset } = useForm<FormData>();

  const createSnackMutation = useMutation({
    mutationFn: snacksApi.create,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['snacks'] });
      reset();
      onSuccess?.();
    },
  });

  const onSubmit = (data: FormData) => {
    createSnackMutation.mutate(data);
  };

  return (
    <div className="card p-6 max-w-3xl mx-auto">
      <h2 className="text-2xl font-bold text-gray-900 mb-2">Add New Snack</h2>
      <p className="text-gray-600 mb-6">
        Add a new item to the canteen menu.
      </p>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="name" className="label">Snack Name *</label>
            <input
              type="text"
              id="name"
              placeholder="e.g., Vada Pav, Tea, Juice"
              {...register('name', {
                required: 'Snack name is required',
                minLength: { value: 2, message: 'Name must be at least 2 characters' },
                maxLength: { value: 50, message: 'Name must be less than 50 characters' },
              })}
              className={`input ${errors.name ? 'input-error' : ''}`}
            />
            {errors.name && (
              <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>
            )}
          </div>

          <div>
            <label htmlFor="price" className="label">Price (₹) *</label>
            <input
              type="number"
              id="price"
              placeholder="e.g., 25"
              min="1"
              step="1"
              {...register('price', {
                required: 'Price is required',
                min: { value: 1, message: 'Price must be at least ₹1' },
                max: { value: 1000, message: 'Price must be less than ₹1000' },
                valueAsNumber: true,
              })}
              className={`input ${errors.price ? 'input-error' : ''}`}
            />
            {errors.price && (
              <p className="text-red-500 text-sm mt-1">{errors.price.message}</p>
            )}
          </div>
        </div>

        {createSnackMutation.isError && (
          <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded">
            <p className="text-red-700 text-sm">Failed to create snack. Please try again.</p>
          </div>
        )}

        {createSnackMutation.isSuccess && (
          <div className="bg-green-50 border-l-4 border-green-500 p-4 rounded">
            <p className="text-green-700 text-sm font-medium">
              Snack added successfully to the menu!
            </p>
          </div>
        )}

        <button
          type="submit"
          className="btn btn-primary w-full"
          disabled={createSnackMutation.isPending}
        >
          {createSnackMutation.isPending ? 'Adding...' : 'Add Snack'}
        </button>
      </form>
    </div>
  );
};
