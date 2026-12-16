import { useEffect } from 'react';
import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
  useLocation,
} from 'react-router-dom';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import { Home } from './pages/Home';
import { Quiz } from './pages/Quiz';
import { Scheduling } from './pages/Scheduling';
import { Mentoring } from './pages/Mentoring';
import { About } from './pages/About';
import { PageTransition } from './components/PageTransition';
import { trackEvent } from './utils/analytics';

function AnimatedRoutes() {
  const location = useLocation();

  useEffect(() => {
    trackEvent('page_view', { page_path: location.pathname });
  }, [location.pathname]);

  return (
    <AnimatePresence mode="wait" initial={false}>
      <Routes location={location} key={location.pathname}>
        <Route
          path="/"
          element={
            <PageTransition direction="fade">
              <Home />
            </PageTransition>
          }
        />
        <Route
          path="/comecar"
          element={
            <PageTransition>
              <Quiz />
            </PageTransition>
          }
        />
        <Route
          path="/agendamento"
          element={
            <PageTransition>
              <Scheduling />
            </PageTransition>
          }
        />
        <Route
          path="/mentoria"
          element={
            <PageTransition>
              <Mentoring />
            </PageTransition>
          }
        />
        <Route
          path="/sobre"
          element={
            <PageTransition>
              <About />
            </PageTransition>
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AnimatePresence>
  );
}

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <AnimatedRoutes />
      </BrowserRouter>
    </MotionConfig>
  );
}

export default App;
