import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { studentsApi } from '../api';
import { StudentListItem } from '../components/StudentListItem';
import { CreateStudentForm } from '../components/CreateStudentForm';
import { Loading } from '../components/Loading';
import { ErrorMessage } from '../components/ErrorMessage';

export const StudentsPage: React.FC = () => {
  const [showCreateForm, setShowCreateForm] = useState(false);

  const { data: students, isLoading, isError, refetch } = useQuery({
    queryKey: ['students'],
    queryFn: studentsApi.getAll,
  });

  if (isLoading) {
    return <Loading message="Loading students..." />;
  }

  if (isError) {
    return <ErrorMessage message="Failed to load students. Please try again." onRetry={refetch} />;
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8">
        <div>
          <h1 className="text-4xl font-display font-bold text-gray-900 mb-2">Students</h1>
          <p className="text-gray-600">
            Manage student accounts and track their spending
          </p>
        </div>

        <button
          onClick={() => setShowCreateForm(!showCreateForm)}
          className="btn btn-primary mt-4 md:mt-0"
        >
          {showCreateForm ? 'Hide Form' : '+ Add Student'}
        </button>
      </div>

      {showCreateForm && (
        <div className="mb-8 animate-fadeIn">
          <CreateStudentForm onSuccess={() => setShowCreateForm(false)} />
        </div>
      )}

      <div className="space-y-4">
        {students && students.length > 0 ? (
          students.map((student) => (
            <StudentListItem key={student.id} student={student} />
          ))
        ) : (
          <div className="card p-12 text-center">
            <div className="text-6xl mb-4">👨‍🎓</div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">No students yet</h3>
            <p className="text-gray-600 mb-4">Add your first student to get started</p>
            <button
              onClick={() => setShowCreateForm(true)}
              className="btn btn-primary"
            >
              Add Student
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
