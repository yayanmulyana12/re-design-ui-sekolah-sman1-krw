import { useState } from 'react';
import { Menu, X, Phone, Mail, MapPin } from 'lucide-react';
import { Button } from './ui/button';

interface HeaderProps {
  currentPage?: 'home' | 'ppdb';
  onNavigate?: (page: 'home' | 'ppdb') => void;
}

export function Header({ currentPage = 'home', onNavigate }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (sectionId: string) => {
    // If we're on PPDB page, navigate to home first
    if (currentPage === 'ppdb') {
      onNavigate?.('home');
      // Wait for navigation to complete before scrolling
      setTimeout(() => {
        const element = document.getElementById(sectionId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 100);
    } else {
      // If we're on home page, just scroll
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
    setIsMenuOpen(false);
  };

  const handlePPDBClick = () => {
    onNavigate?.('ppdb');
    setIsMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLogoClick = () => {
    onNavigate?.('home');
    setIsMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      {/* Top Bar with Gradient */}
      <div className="bg-gradient-to-r from-blue-900 via-blue-700 to-blue-900 text-white py-2">
        <div className="container mx-auto px-4">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-2 text-sm">
            <div className="flex flex-wrap justify-center sm:justify-start items-center gap-4">
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4" />
                <span>(021) 1234-5678</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4" />
                <span>info@sman1krw.sch.id</span>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4" />
              <span>Karawang, Indonesia</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <div
            className="flex items-center gap-3 cursor-pointer"
            onClick={handleLogoClick}
          >
            <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-blue-800 rounded-full flex items-center justify-center text-white shadow-lg">
              <span className="text-xl">SU</span>
            </div>
            <div>
              <h1 className="text-blue-900">SMA Unggulan</h1>
              <p className="text-sm text-gray-600">Cerdas, Berkarakter, Berprestasi</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-6">
            <button
              onClick={() => scrollToSection('beranda')}
              className="text-gray-700 hover:text-blue-600 transition-colors"
            >
              Beranda
            </button>
            <button
              onClick={() => scrollToSection('profil')}
              className="text-gray-700 hover:text-blue-600 transition-colors"
            >
              Profil
            </button>
            <button
              onClick={() => scrollToSection('berita')}
              className="text-gray-700 hover:text-blue-600 transition-colors"
            >
              Berita
            </button>
            <button
              onClick={() => scrollToSection('prestasi')}
              className="text-gray-700 hover:text-blue-600 transition-colors"
            >
              Prestasi
            </button>
            <button
              onClick={() => scrollToSection('agenda')}
              className="text-gray-700 hover:text-blue-600 transition-colors"
            >
              Agenda
            </button>
            <button
              onClick={() => scrollToSection('galeri')}
              className="text-gray-700 hover:text-blue-600 transition-colors"
            >
              Galeri
            </button>
            <Button
              onClick={handlePPDBClick}
              className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 shadow-lg"
            >
              PPDB 2024
            </Button>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="lg:hidden pb-4 border-t pt-4">
            <div className="flex flex-col gap-3">
              <button
                onClick={() => scrollToSection('beranda')}
                className="text-gray-700 hover:text-blue-600 transition-colors py-2 text-left"
              >
                Beranda
              </button>
              <button
                onClick={() => scrollToSection('profil')}
                className="text-gray-700 hover:text-blue-600 transition-colors py-2 text-left"
              >
                Profil
              </button>
              <button
                onClick={() => scrollToSection('berita')}
                className="text-gray-700 hover:text-blue-600 transition-colors py-2 text-left"
              >
                Berita
              </button>
              <button
                onClick={() => scrollToSection('prestasi')}
                className="text-gray-700 hover:text-blue-600 transition-colors py-2 text-left"
              >
                Prestasi
              </button>
              <button
                onClick={() => scrollToSection('agenda')}
                className="text-gray-700 hover:text-blue-600 transition-colors py-2 text-left"
              >
                Agenda
              </button>
              <button
                onClick={() => scrollToSection('galeri')}
                className="text-gray-700 hover:text-blue-600 transition-colors py-2 text-left"
              >
                Galeri
              </button>
              <Button
                onClick={handlePPDBClick}
                className="bg-blue-600 hover:bg-blue-700 w-full"
              >
                PPDB 2024
              </Button>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}