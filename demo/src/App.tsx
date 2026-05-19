import { Routes, Route, Navigate } from 'react-router-dom';
import DashboardPage from './components/archetype/DashboardPage';
import BirthChartPage from './components/archetype/BirthChartPage';
import HumanDesignPage from './components/archetype/HumanDesignPage';
import LifePathPage from './components/archetype/LifePathPage';
import AboutPage from './components/archetype/AboutPage';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<DashboardPage />} />
      <Route path="/dashboard" element={<Navigate to="/" replace />} />
      <Route path="/birthchart" element={<BirthChartPage />} />
      <Route path="/humandesign" element={<HumanDesignPage />} />
      <Route path="/lifepath" element={<LifePathPage />} />
      <Route path="/about" element={<AboutPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

