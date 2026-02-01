import React from 'react';
import { Snack } from '../types';

interface SnackCardProps {
  snack: Snack;
  onOrder: (snack: Snack) => void;
}

const getSnackEmoji = (name: string): string => {
  const emojiMap: Record<string, string> = {
    'Samosa': '🥟',
    'Sandwich': '🥪',
    'Pakora': '🍢',
    'Cold Coffee': '☕',
    'Fruit Salad': '🥗',
    'Burger': '🍔',
    'Pizza Slice': '🍕',
    'Mango Shake': '🥤',
  };
  return emojiMap[name] || '🍽️';
};

export const SnackCard: React.FC<SnackCardProps> = ({ snack, onOrder }) => {
  return (
    <div className="card overflow-hidden hover:scale-105 transition-transform duration-200">
      <div className="bg-gradient-to-br from-primary-50 to-secondary-50 p-8 flex items-center justify-center">
        <span className="text-6xl">{getSnackEmoji(snack.name)}</span>
      </div>
      
      <div className="p-4">
        <h3 className="text-xl font-bold text-gray-900 mb-2">{snack.name}</h3>
        
        <div className="flex items-center justify-between mb-4">
          <span className="text-2xl font-bold text-primary-600">₹{snack.price}</span>
          <span className="text-sm text-gray-500 bg-gray-100 px-3 py-1 rounded-full">
            {snack.ordersCount} orders
          </span>
        </div>
        
        <button
          onClick={() => onOrder(snack)}
          className="btn btn-primary w-full"
        >
          Order Now
        </button>
      </div>
    </div>
  );
};
