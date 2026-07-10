import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import SplashPage from '@/pages/SplashPage';
import Home from '@/pages/Home';
import CreatePage from '@/pages/CreatePage';
import SkillsPage from '@/pages/SkillsPage';
import SkillDetailPage from '@/pages/SkillDetailPage';

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<SplashPage />} />
        <Route path="/home" element={<Home />} />
        <Route path="/create" element={<CreatePage />} />
        <Route path="/skills" element={<SkillsPage />} />
        <Route path="/skills/:id" element={<SkillDetailPage />} />
      </Routes>
    </Router>
  );
}
