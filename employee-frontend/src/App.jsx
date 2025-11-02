import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import HomePage from './pages/HomePage.jsx'; // <-- Add .jsx
import DepartmentsPage from './pages/DepartmentsPage.jsx'; // <-- Add .jsx

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<HomePage />} /> 
        <Route path="departments" element={<DepartmentsPage />} />
      </Route>
    </Routes>
  );
}

export default App;