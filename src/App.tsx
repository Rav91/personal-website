import Header from './components/Header';
import Hero from './components/Hero';

import Skills from './components/Skills';
import Footer from './components/Footer';
import './App.css';

import ColorBends from './components/ColorBends';



function App() {
  return (
    <div className="app">
      <div style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', zIndex: -1, filter: 'blur(50px)', transform: 'scale(1.2)' }}>
        <ColorBends
          speed={0.2}
          mouseInfluence={1.9}
          parallax={1.25}
          noise={0}
        />
      </div>
      <Header />
      <main>
        <Hero />

        <Skills />
      </main>
      <Footer />
    </div>
  );
}

export default App;
