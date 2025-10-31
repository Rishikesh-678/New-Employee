import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import DepartmentsPage from './pages/DepartmentsPage';

function App() {
  return (
    <Routes>
      {/* This Route wraps all pages that should have the sidebar and header */}
      <Route path="/" element={<Layout />}>
        
        {/* 'index' means this is the default route for "/" */}
        <Route index element={<HomePage />} /> 
        
        {/* This is the new page for "/departments" */}
        <Route path="departments" element={<DepartmentsPage />} />
        
        {/* You could add more pages here later, like: */}
        {/* <Route path="profile" element={<ProfilePage />} /> */}
      </Route>
    </Routes>
  );
}

export default App;