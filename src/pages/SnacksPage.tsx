import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { snacksApi } from '../api';
import { useAppStore } from '../store';
import { SnackCard } from '../components/SnackCard';
import { OrderForm } from '../components/OrderForm';
import { CreateSnackForm } from '../components/CreateSnackForm';
import { Loading } from '../components/Loading';
import { ErrorMessage } from '../components/ErrorMessage';

export const SnacksPage: React.FC = () => {
  const [showCreateForm, setShowCreateForm] = useState(false);

  const { data: snacks, isLoading, isError, refetch } = useQuery({
    queryKey: ['snacks'],
    queryFn: snacksApi.getAll,
  });

  const { selectedSnack, isOrderModalOpen, openOrderModal, closeOrderModal } = useAppStore();

  if (isLoading) {
    return <Loading message="Loading delicious snacks..." />;
  }

  if (isError) {
    return <ErrorMessage message="Failed to load snacks. Please try again." onRetry={refetch} />;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8">
        <div>
          <h1 className="text-4xl font-display font-bold text-gray-900 mb-2">
            Available Snacks
          </h1>
          <p className="text-gray-600">
            Choose from our delicious selection of canteen favorites
          </p>
        </div>

        <button
          onClick={() => setShowCreateForm(!showCreateForm)}
          className="btn btn-primary mt-4 md:mt-0"
        >
          {showCreateForm ? 'Hide Form' : '+ Add Snack'}
        </button>
      </div>

      {showCreateForm && (
        <div className="mb-8 animate-fadeIn">
          <CreateSnackForm onSuccess={() => setShowCreateForm(false)} />
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {snacks?.map((snack) => (
          <SnackCard key={snack.id} snack={snack} onOrder={openOrderModal} />
        ))}
      </div>

      {snacks?.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">No snacks available yet.</p>
          <button
            onClick={() => setShowCreateForm(true)}
            className="btn btn-primary mt-4"
          >
            Add Your First Snack
          </button>
        </div>
      )}

      {isOrderModalOpen && (
        <OrderForm snack={selectedSnack || undefined} onClose={closeOrderModal} />
      )}
    </div>
  );
};
