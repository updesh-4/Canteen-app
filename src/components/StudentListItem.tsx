import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Student } from '../types';

interface StudentListItemProps {
  student: Student;
}

export const StudentListItem: React.FC<StudentListItemProps> = ({ student }) => {
  const navigate = useNavigate();

  return (
    <div className="card p-6 hover:border-l-4 hover:border-primary-600 transition-all">
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-4 flex-1 min-w-0">
          <div className="w-14 h-14 rounded-full bg-gradient-to-br from-primary-600 to-secondary-600 flex items-center justify-center text-white text-xl font-bold flex-shrink-0">
            {student.name.charAt(0).toUpperCase()}
          </div>
          
          <div className="flex-1 min-w-0">
            <h3 className="text-lg font-bold text-gray-900 truncate">{student.name}</h3>
            <p className="text-sm text-gray-500 font-mono">{student.referralCode}</p>
          </div>
        </div>
        
        <div className="text-right flex-shrink-0">
          <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">Total Spent</p>
          <p className="text-2xl font-bold text-primary-600">₹{student.totalSpent}</p>
        </div>
        
        <button
          onClick={() => navigate(`/students/${student.id}`)}
          className="btn btn-secondary flex-shrink-0"
        >
          View Details
        </button>
      </div>
    </div>
  );
};
