import { HashRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import Header from './components/sections/Header';
import HeroSection from './components/sections/HeroSection';
import ProblemSection from './components/sections/ProblemSection';
import SolutionSection from './components/sections/SolutionSection';
import ChallengeSection from './components/sections/ChallengeSection';
import ModelSection from './components/sections/ModelSection';
import ProductsSection from './components/sections/ProductsSection';
import CaseSection from './components/sections/CaseSection';
import TeamSection from './components/sections/TeamSection';
import CTASection from './components/sections/CTASection';
import SolutionsPage from './pages/SolutionsPage';

// Компонент для обработки якорных ссылок
function ScrollToAnchor() {
  const location = useLocation();

  useEffect(() => {
    // Если есть хэш в URL, прокручиваем к элементу
    if (location.hash) {
      const element = document.getElementById(location.hash.replace('#', ''));
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
    // Если нет хэша, не меняем позицию прокрутки
  }, [location]);

  return null;
}

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={
            <>
              <Header />
              <ScrollToAnchor />
              <HeroSection />
              <ProblemSection />
              <SolutionSection />
              <ChallengeSection />
              <ModelSection />
              <ProductsSection />
              <CaseSection />
              <TeamSection />
              <CTASection />
            </>
          } />
          <Route path="/solutions" element={
            <>
              <SolutionsPage />
            </>
          } />
        </Routes>
      </div>
    </Router>
  );
}

export default App;