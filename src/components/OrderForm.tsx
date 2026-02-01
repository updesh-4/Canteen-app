import React from 'react';
import { useForm } from 'react-hook-form';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { studentsApi, ordersApi, snacksApi } from '../api';
import { Snack } from '../types';

interface OrderFormProps {
  snack?: Snack;
  preSelectedStudentId?: string;
  onClose: () => void;
  onSuccess?: () => void;
}

interface FormData {
  studentId: string;
  snackId: string;
  quantity: number;
}

export const OrderForm: React.FC<OrderFormProps> = ({ 
  snack, 
  preSelectedStudentId, 
  onClose, 
  onSuccess 
}) => {
  const queryClient = useQueryClient();

  const { data: students, isLoading: studentsLoading } = useQuery({
    queryKey: ['students'],
    queryFn: studentsApi.getAll,
  });

  const { data: snacks, isLoading: snacksLoading } = useQuery({
    queryKey: ['snacks'],
    queryFn: snacksApi.getAll,
  });

  const { register, handleSubmit, formState: { errors }, watch } = useForm<FormData>({
    defaultValues: {
      quantity: 1,
      snackId: snack?.id || '',
      studentId: preSelectedStudentId || '',
    }
  });

  const quantity = watch('quantity');
  const selectedSnackId = watch('snackId');

  const selectedSnack = snacks?.find(s => s.id === selectedSnackId);
  const totalAmount = selectedSnack ? selectedSnack.price * (quantity || 1) : 0;

  const createOrderMutation = useMutation({
    mutationFn: ordersApi.create,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['orders'] });
      queryClient.invalidateQueries({ queryKey: ['students'] });
      queryClient.invalidateQueries({ queryKey: ['snacks'] });
      onSuccess?.();
      onClose();
    },
  });

  const onSubmit = (data: FormData) => {
    const snackToOrder = snacks?.find(s => s.id === data.snackId);
    if (!snackToOrder) return;

    createOrderMutation.mutate({
      studentId: data.studentId,
      snackId: data.snackId,
      snackName: snackToOrder.name,
      quantity: data.quantity,
      payableAmount: totalAmount,
    });
  };

  return (
    <div 
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
      onClick={onClose}
    >
      <div 
        className="bg-white rounded-2xl shadow-2xl max-w-md w-full max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-6 border-b border-gray-200 flex justify-between items-center">
          <h2 className="text-2xl font-bold text-gray-900">Place Order</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 text-3xl leading-none"
          >
            ×
          </button>
        </div>

        {selectedSnack && (
          <div className="px-6 py-4 bg-gradient-to-r from-primary-50 to-secondary-50">
            <div className="flex justify-between items-center">
              <span className="font-medium text-gray-900">{selectedSnack.name}</span>
              <span className="text-sm text-gray-600">₹{selectedSnack.price} each</span>
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="p-6 space-y-4">
          <div>
            <label htmlFor="snackId" className="label">Select Snack *</label>
            <select
              id="snackId"
              {...register('snackId', { required: 'Please select a snack' })}
              className={`input ${errors.snackId ? 'input-error' : ''}`}
              disabled={snacksLoading}
            >
              <option value="">Choose a snack...</option>
              {snacks?.map((snackOption) => (
                <option key={snackOption.id} value={snackOption.id}>
                  {snackOption.name} - ₹{snackOption.price}
                </option>
              ))}
            </select>
            {errors.snackId && (
              <p className="text-red-500 text-sm mt-1">{errors.snackId.message}</p>
            )}
          </div>

          {!preSelectedStudentId && (
            <div>
              <label htmlFor="studentId" className="label">Select Student *</label>
              <select
                id="studentId"
                {...register('studentId', { required: 'Please select a student' })}
                className={`input ${errors.studentId ? 'input-error' : ''}`}
                disabled={studentsLoading}
              >
                <option value="">Choose a student...</option>
                {students?.map((student) => (
                  <option key={student.id} value={student.id}>
                    {student.name} ({student.referralCode})
                  </option>
                ))}
              </select>
              {errors.studentId && (
                <p className="text-red-500 text-sm mt-1">{errors.studentId.message}</p>
              )}
            </div>
          )}

          <div>
            <label htmlFor="quantity" className="label">Quantity *</label>
            <input
              type="number"
              id="quantity"
              min="1"
              max="5"
              {...register('quantity', {
                required: 'Quantity is required',
                min: { value: 1, message: 'Minimum quantity is 1' },
                max: { value: 5, message: 'Maximum quantity is 5' },
                valueAsNumber: true,
              })}
              className={`input ${errors.quantity ? 'input-error' : ''}`}
            />
            {errors.quantity && (
              <p className="text-red-500 text-sm mt-1">{errors.quantity.message}</p>
            )}
          </div>

          <div className="bg-gray-50 rounded-lg p-4 flex justify-between items-center">
            <span className="font-medium text-gray-900">Total Amount:</span>
            <span className="text-3xl font-bold text-primary-600">₹{totalAmount}</span>
          </div>

          {createOrderMutation.isError && (
            <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded">
              <p className="text-red-700 text-sm">Failed to place order. Please try again.</p>
            </div>
          )}

          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="btn btn-outline flex-1"
              disabled={createOrderMutation.isPending}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn btn-primary flex-1"
              disabled={createOrderMutation.isPending}
            >
              {createOrderMutation.isPending ? 'Placing...' : 'Place Order'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
