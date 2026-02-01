import React from 'react';

interface ErrorMessageProps {
  message?: string;
  onRetry?: () => void;
}

export const ErrorMessage: React.FC<ErrorMessageProps> = ({ 
  message = 'Something went wrong. Please try again.', 
  onRetry 
}) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[400px] space-y-4 px-4">
      <div className="text-6xl">⚠️</div>
      <h3 className="text-2xl font-bold text-gray-900">Oops!</h3>
      <p className="text-gray-600 text-center max-w-md">{message}</p>
      {onRetry && (
        <button
          onClick={onRetry}
          className="btn btn-primary mt-4"
        >
          Try Again
        </button>
      )}
    </div>
  );
};
