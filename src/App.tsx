import Header from './components/Header';
import Hero from './components/Hero';

import Projects from './components/Projects';
import Skills from './components/Skills';
import Education from './components/Education';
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

        <Projects />
        <Skills />
        <Education />
      </main>
      <Footer />
    </div>
  );
}

export default App;
