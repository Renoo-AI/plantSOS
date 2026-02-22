import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import Home from './pages/Home';
import Scanner from './pages/Scanner';
import Result from './pages/Result';
import History from './pages/History';
import Pro from './pages/Pro';

function App() {
  return (
    <BrowserRouter>
      <MainLayout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/scanner" element={<Scanner />} />
          <Route path="/result" element={<Result />} />
          <Route path="/history" element={<History />} />
          <Route path="/pro" element={<Pro />} />
        </Routes>
      </MainLayout>
    </BrowserRouter>
  );
}

export default App;
