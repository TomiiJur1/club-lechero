import { lazy, Suspense } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { Loader2 } from 'lucide-react';
import Header from './components/Header';
import Hero from './components/Hero';
import Stats from './components/Stats';
import About from './components/About';
import Impact from './components/Impact';
import WaysToHelp from './components/WaysToHelp';
import Collaborate from './components/Collaborate';
import Gallery from './components/Gallery';
import VideoSection from './components/VideoSection';
import Faq from './components/Faq';
import Footer from './components/Footer';
import ProtectedRoute from './components/admin/ProtectedRoute';

// Carga diferida de rutas administrativas para no incluirlas en el bundle inicial público
const Login = lazy(() => import('./pages/Login'));
const AdminGallery = lazy(() => import('./pages/AdminGallery'));

const RouteLoader = () => (
  <div className="min-h-screen bg-gray-50 flex items-center justify-center">
    <Loader2 className="w-10 h-10 animate-spin text-primary" />
  </div>
);

const PublicHome = () => (
  <div className="min-h-screen bg-white selection:bg-primary/20 selection:text-primary-dark">
    <Header />
    <main>
      <Hero />
      <Stats />
      <About />
      <Impact />
      <WaysToHelp />
      <Collaborate />
      <Gallery />
      <VideoSection />
      <Faq />
    </main>
    <Footer />
  </div>
);

function App() {
  return (
    <Suspense fallback={<RouteLoader />}>
      <Routes>
        <Route path="/" element={<PublicHome />} />
        <Route path="/login-secreto" element={<Login />} />
        <Route
          path="/panel-lechero-secreto"
          element={
            <ProtectedRoute>
              <AdminGallery />
            </ProtectedRoute>
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Suspense>
  );
}

export default App;
