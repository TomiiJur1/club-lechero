import Header from './components/Header';
import Hero from './components/Hero';
import Stats from './components/Stats';
import About from './components/About';
import Impact from './components/Impact';
import WaysToHelp from './components/WaysToHelp';
import Collaborate from './components/Collaborate';
import Gallery from './components/Gallery';
import Faq from './components/Faq';
import Footer from './components/Footer';

function App() {
  return (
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
        <Faq />
      </main>
      <Footer />
    </div>
  );
}

export default App;
