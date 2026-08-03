import Header from './components/Header';
import Hero from './components/Hero';
import Impact from './components/Impact';
import Collaborate from './components/Collaborate';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-white selection:bg-primary/20 selection:text-primary-dark">
      <Header />
      <main>
        <Hero />
        <Impact />
        <Collaborate />
      </main>
      <Footer />
    </div>
  );
}

export default App;
