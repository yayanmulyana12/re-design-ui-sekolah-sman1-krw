import { useState } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { PPDBPage } from './pages/PPDBPage';

export default function App() {
  const [currentPage, setCurrentPage] = useState<'home' | 'ppdb'>('home');

  return (
    <div className="min-h-screen bg-gray-50">
      <Header currentPage={currentPage} onNavigate={setCurrentPage} />
      {currentPage === 'home' ? <HomePage /> : <PPDBPage />}
      <Footer />
    </div>
  );
}
