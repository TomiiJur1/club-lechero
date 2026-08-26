import { Routes, Route } from 'react-router-dom';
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

import Login from './pages/Login';
import AdminGallery from './pages/AdminGallery';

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
    <Routes>
      <Route path="/" element={<PublicHome />} />
      <Route path="/login-secreto" element={<Login />} />
      <Route path="/panel-lechero-secreto" element={<AdminGallery />} />
    </Routes>
  );
}

export default App;
