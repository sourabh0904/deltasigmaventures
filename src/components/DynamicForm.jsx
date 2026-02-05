import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { fields } from '../config/fields';

const DynamicForm = ({ defaultValues, onSubmit, isSubmitting }) => {
  const { register, handleSubmit, formState: { errors }, reset } = useForm({
    defaultValues
  });

  useEffect(() => {
    if (defaultValues) {
      reset(defaultValues);
    }
  }, [defaultValues, reset]);

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="card">
      {fields.map((field) => (
        <div key={field.name} className="form-group">
          <label htmlFor={field.name} className="form-label">
            {field.label} {field.required && <span style={{ color: 'var(--danger)' }}>*</span>}
          </label>
          <input
            id={field.name}
            type={field.type}
            placeholder={field.placeholder || ''}
            className={`form-input ${errors[field.name] ? 'has-error' : ''}`}
            {...register(field.name, {
              required: field.required ? `${field.label} is required` : false,
              pattern: field.pattern ? {
                value: field.pattern,
                message: field.errorMessage || 'Invalid format'
              } : undefined
            })}
          />
          {errors[field.name] && (
            <span className="form-error">{errors[field.name].message}</span>
          )}
        </div>
      ))}

      <div style={{ marginTop: '2rem', display: 'flex', gap: '1rem' }}>
        <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
          {isSubmitting ? 'Saving...' : 'Save User'}
        </button>
      </div>
    </form>
  );
};

export default DynamicForm;
