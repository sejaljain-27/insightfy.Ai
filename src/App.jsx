import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { Layout } from './components/layout/Layout';
import { AuthProvider } from './context/AuthContext';
import { PlatformProvider } from './context/PlatformContext';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Dashboard from './pages/Dashboard';
import ContentBrain from './pages/ContentBrain';
import ViralDetector from './pages/ViralDetector';
import PostingSimulator from './pages/PostingSimulator';
import FatigueDetector from './pages/FatigueDetector';
import StrategySummary from './pages/StrategySummary';
import AIStrategist from './pages/AIStrategist';

function AppContent() {
  const location = useLocation();

  return (
    <Routes location={location} key={location.pathname}>
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />

      <Route path="/" element={<Layout />}>
        <Route index element={<Dashboard />} />
        <Route path="content-brain" element={<ContentBrain />} />
        <Route path="viral-detector" element={<ViralDetector />} />
        <Route path="posting-simulator" element={<PostingSimulator />} />
        <Route path="fatigue-detector" element={<FatigueDetector />} />
        <Route path="strategy" element={<StrategySummary />} />
        <Route path="ai-strategist" element={<AIStrategist />} />
      </Route>
    </Routes>
  );
}

function App() {
  return (
    <AuthProvider>
      <PlatformProvider>
        <Router>
          <AppContent />
        </Router>
      </PlatformProvider>
    </AuthProvider>
  );
}

export default App;
