import { BrowserRouter, Routes, Route } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import './styles/global.css';

import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Experience from './pages/Experience';
import Project from './pages/Project';
import About from './pages/About';

function App() {
  return (
    <BrowserRouter>
      <div className="bg-decoration" />
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/experience" element={<Experience />} />
          <Route path="/project" element={<Project />} />
          <Route path="/about" element={<About />} />
          <Route path="*" element={
            <div className="page-wrapper" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <div style={{ textAlign: 'center', padding: '4rem 2rem' }}>
                <div style={{ fontSize: '5rem', fontFamily: 'Syne, sans-serif', fontWeight: 800, background: 'linear-gradient(135deg,#2563eb,#38bdf8)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>404</div>
                <h2 style={{ fontFamily: 'Syne, sans-serif', fontSize: '2rem', marginBottom: '1rem' }}>Page Not Found</h2>
                <a href="/" className="btn-primary-custom" style={{ textDecoration: 'none', display: 'inline-block' }}>← Back Home</a>
              </div>
            </div>
          } />
        </Routes>
      </main>
      <Footer />
    </BrowserRouter>
  );
}

export default App;
