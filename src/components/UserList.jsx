import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getUsers, deleteUser } from '../services/api';
import { fields } from '../config/fields';

const UserList = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const response = await getUsers();
      setUsers(response.data);
    } catch (err) {
      setError('Failed to load users');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      try {
        await deleteUser(id);
        setUsers(users.filter(user => user.id !== id));
      } catch (err) {
        alert('Failed to delete user');
      }
    }
  };

  if (loading) return <div className="layout">Loading...</div>;
  if (error) return <div className="layout" style={{ color: 'var(--danger)' }}>{error}</div>;

  return (
    <div className="card">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <h2 style={{ margin: 0 }}>All Users</h2>
        <Link to="/create" className="btn btn-primary">Add New User</Link>
      </div>
      
      <div className="table-container">
        <table className="table">
          <thead>
            <tr>
              {fields.map(field => (
                <th key={field.name}>{field.label}</th>
              ))}
              <th style={{ width: '150px' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.length === 0 ? (
              <tr>
                <td colSpan={fields.length + 1} className="empty-state">
                  No users found. Create one to get started.
                </td>
              </tr>
            ) : (
              users.map(user => (
                <tr key={user.id}>
                  {fields.map(field => (
                    <td key={field.name}>{user[field.name]}</td>
                  ))}
                  <td>
                    <div className="actions">
                      <Link to={`/edit/${user.id}`} className="btn btn-ghost">Edit</Link>
                      <button 
                        onClick={() => handleDelete(user.id)} 
                        className="btn btn-ghost" 
                        style={{ color: 'var(--danger)' }}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default UserList;
