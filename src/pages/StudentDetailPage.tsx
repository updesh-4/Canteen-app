import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { studentsApi, ordersApi } from '../api';
import { OrderForm } from '../components/OrderForm';
import { Loading } from '../components/Loading';
import { ErrorMessage } from '../components/ErrorMessage';

export const StudentDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [showOrderForm, setShowOrderForm] = useState(false);

  const { data: student, isLoading: studentLoading, isError: studentError } = useQuery({
    queryKey: ['student', id],
    queryFn: () => studentsApi.getById(id!),
    enabled: !!id,
  });

  const { data: orders, isLoading: ordersLoading } = useQuery({
    queryKey: ['orders', id],
    queryFn: () => ordersApi.getByStudentId(id!),
    enabled: !!id,
  });

  if (studentLoading || ordersLoading) {
    return <Loading message="Loading student details..." />;
  }

  if (studentError || !student) {
    return (
      <ErrorMessage
        message="Failed to load student details."
        onRetry={() => navigate('/students')}
      />
    );
  }

  const sortedOrders = [...(orders || [])].sort(
    (a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
  );

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <button
        onClick={() => navigate('/students')}
        className="text-gray-600 hover:text-gray-900 font-medium mb-6 flex items-center gap-2"
      >
        ← Back to Students
      </button>

      <div className="card p-8 mb-8">
        <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
          <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary-600 to-secondary-600 flex items-center justify-center text-white text-4xl font-bold flex-shrink-0">
            {student.name.charAt(0).toUpperCase()}
          </div>

          <div className="flex-1 text-center md:text-left">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">{student.name}</h1>
            <div className="flex flex-wrap gap-3 justify-center md:justify-start">
              <span className="bg-gray-100 px-4 py-2 rounded-lg text-sm font-mono text-gray-700">
                {student.referralCode}
              </span>
              <span className="bg-primary-50 px-4 py-2 rounded-lg text-sm font-bold text-primary-700">
                Total Spent: ₹{student.totalSpent}
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="card p-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-900">Order History</h2>
          <button
            onClick={() => setShowOrderForm(true)}
            className="btn btn-primary mt-4 md:mt-0"
          >
            + New Order
          </button>
        </div>

        {sortedOrders.length > 0 ? (
          <div className="space-y-4">
            {sortedOrders.map((order) => (
              <div
                key={order.id}
                className="border border-gray-200 rounded-lg p-4 hover:border-primary-300 transition-colors"
              >
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-gray-900">{order.snackName}</h3>
                    <p className="text-sm text-gray-500">
                      {new Date(order.timestamp).toLocaleDateString('en-IN', {
                        day: 'numeric',
                        month: 'short',
                        year: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </p>
                  </div>

                  <div className="flex gap-6">
                    <div>
                      <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">
                        Quantity
                      </p>
                      <p className="text-lg font-bold text-gray-900">×{order.quantity}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">
                        Amount Paid
                      </p>
                      <p className="text-lg font-bold text-primary-600">
                        ₹{order.payableAmount}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">🍽️</div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">No orders yet</h3>
            <p className="text-gray-600 mb-4">Place your first order to get started</p>
            <button
              onClick={() => setShowOrderForm(true)}
              className="btn btn-primary"
            >
              Place Order
            </button>
          </div>
        )}
      </div>

      {showOrderForm && (
        <OrderForm
          preSelectedStudentId={id}
          onClose={() => setShowOrderForm(false)}
          onSuccess={() => setShowOrderForm(false)}
        />
      )}
    </div>
  );
};
