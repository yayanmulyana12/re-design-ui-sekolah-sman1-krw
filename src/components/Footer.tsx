import { Facebook, Instagram, Twitter, Youtube, Mail, Phone, MapPin } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-blue-900 text-white pt-12 pb-6">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* About */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-blue-900">
                <span className="text-xl">SU</span>
              </div>
              <div>
                <h3 className="text-xl">SMA Unggulan</h3>
              </div>
            </div>
            <p className="text-blue-100 text-sm">
              Membentuk generasi cerdas, berkarakter, dan berprestasi untuk masa depan Indonesia yang lebih baik.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg mb-4">Link Cepat</h4>
            <ul className="space-y-2">
              <li>
                <a href="#beranda" className="text-blue-100 hover:text-white transition-colors text-sm">
                  Beranda
                </a>
              </li>
              <li>
                <a href="#profil" className="text-blue-100 hover:text-white transition-colors text-sm">
                  Profil Sekolah
                </a>
              </li>
              <li>
                <a href="#berita" className="text-blue-100 hover:text-white transition-colors text-sm">
                  Berita
                </a>
              </li>
              <li>
                <a href="#prestasi" className="text-blue-100 hover:text-white transition-colors text-sm">
                  Prestasi
                </a>
              </li>
              <li>
                <a href="#galeri" className="text-blue-100 hover:text-white transition-colors text-sm">
                  Galeri
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg mb-4">Kontak Kami</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-blue-100 text-sm">
                <MapPin className="w-5 h-5 flex-shrink-0 mt-0.5" />
                <span>Jl. Pendidikan No. 123, Jakarta Selatan, DKI Jakarta 12345</span>
              </li>
              <li className="flex items-center gap-2 text-blue-100 text-sm">
                <Phone className="w-5 h-5 flex-shrink-0" />
                <span>(021) 1234-5678</span>
              </li>
              <li className="flex items-center gap-2 text-blue-100 text-sm">
                <Mail className="w-5 h-5 flex-shrink-0" />
                <span>info@smaunggulan.sch.id</span>
              </li>
            </ul>
          </div>

          {/* Social Media */}
          <div>
            <h4 className="text-lg mb-4">Ikuti Kami</h4>
            <p className="text-blue-100 text-sm mb-4">
              Dapatkan update terbaru tentang kegiatan sekolah kami
            </p>
            <div className="flex gap-3">
              <a
                href="#"
                className="w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-colors"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-colors"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-colors"
              >
                <Twitter className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-colors"
              >
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-blue-800 pt-6 text-center text-blue-100 text-sm">
          <p>&copy; 2024 SMA Unggulan. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
