import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import DynamicForm from './DynamicForm';
import { getUser, createUser, updateUser } from '../services/api';

const UserPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditMode = Boolean(id);
  
  const [initialValues, setInitialValues] = useState(null);
  const [loading, setLoading] = useState(isEditMode);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (isEditMode) {
      const fetchUser = async () => {
        try {
          const response = await getUser(id);
          setInitialValues(response.data);
        } catch (err) {
          setError('Failed to load user data');
          console.error(err);
        } finally {
          setLoading(false);
        }
      };
      fetchUser();
    }
  }, [id, isEditMode]);

  const handleSubmit = async (data) => {
    setIsSubmitting(true);
    try {
      if (isEditMode) {
        await updateUser(id, data);
      } else {
        await createUser(data);
      }
      navigate('/');
    } catch (err) {
      setError(isEditMode ? 'Failed to update user' : 'Failed to create user');
      setIsSubmitting(false);
    }
  };

  if (loading) return <div className="layout">Loading...</div>;

  return (
    <div style={{ maxWidth: '600px', margin: '0 auto' }}>
      <div style={{ marginBottom: '2rem' }}>
        <h2 style={{ margin: 0 }}>{isEditMode ? 'Edit User' : 'Create New User'}</h2>
        <p style={{ color: 'var(--text-muted)', marginTop: '0.5rem' }}>
          {isEditMode ? 'Update user details below.' : 'Fill in the information to add a new user.'}
        </p>
      </div>

      {error && (
        <div style={{ 
          backgroundColor: '#fee2e2', 
          color: 'var(--danger)', 
          padding: '1rem', 
          borderRadius: 'var(--radius-md)', 
          marginBottom: '1.5rem' 
        }}>
          {error}
        </div>
      )}

      <DynamicForm 
        defaultValues={initialValues} 
        onSubmit={handleSubmit} 
        isSubmitting={isSubmitting} 
      />
    </div>
  );
};

export default UserPage;
