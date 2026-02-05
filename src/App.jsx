import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import UserList from './components/UserList';
import UserPage from './components/UserPage';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<UserList />} />
        <Route path="create" element={<UserPage />} />
        <Route path="edit/:id" element={<UserPage />} />
      </Route>
    </Routes>
  );
}

export default App;
