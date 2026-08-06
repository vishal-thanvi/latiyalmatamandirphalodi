import React, { Suspense, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import TopBar from './components/TopBar';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Diya from './components/Diya';

// Lazy load pages for optimized loading speed and bundle splitting
const Home = React.lazy(() => import('./pages/Home'));
const About = React.lazy(() => import('./pages/About'));
const History = React.lazy(() => import('./pages/History'));
const Gallery = React.lazy(() => import('./pages/Gallery'));
const Events = React.lazy(() => import('./pages/Events'));
const News = React.lazy(() => import('./pages/News'));
const Aarti = React.lazy(() => import('./pages/Aarti'));
const Committee = React.lazy(() => import('./pages/Committee'));
const Contact = React.lazy(() => import('./pages/Contact'));

// Helper component to scroll window to top on route change
const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  }, [pathname]);

  return null;
};

// Global Layout Wrapper (Radha Keli Kunj Style)
const Layout = ({ children }) => {
  return (
    <div className="flex flex-col min-h-screen bg-ivory text-navy-dark">
      <TopBar />
      <Navbar />
      <main className="flex-grow">
        {children}
      </main>
      <Footer />
    </div>
  );
};


// Fallback Loading screen
const Loader = () => (
  <div className="flex flex-col items-center justify-center min-h-screen bg-ivory">
    <Diya className="w-16 h-16 animate-pulse" />
    <span className="mt-4 font-tiro text-lg text-maroon font-bold animate-pulse">
      ॥ जय माँ लटियाल भवानी ॥
    </span>
  </div>
);

function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <ScrollToTop />
      <Suspense fallback={<Loader />}>
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/history" element={<History />} />
            
            {/* Gallery routes redirecting to photos by default */}
            <Route path="/gallery" element={<Navigate to="/gallery/photos" replace />} />
            <Route path="/gallery/photos" element={<Gallery />} />
            <Route path="/gallery/videos" element={<Gallery />} />
            <Route path="/gallery/documents" element={<Gallery />} />
            
            <Route path="/events" element={<Events />} />
            <Route path="/news" element={<News />} />
            <Route path="/aarti" element={<Aarti />} />
            <Route path="/committee" element={<Committee />} />
            <Route path="/contact" element={<Contact />} />
            
            {/* Catch-all redirect to Home */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Layout>
      </Suspense>
    </BrowserRouter>
  );
}

export default App;
