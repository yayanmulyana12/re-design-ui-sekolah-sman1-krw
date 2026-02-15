import { BookOpen, Trophy, Calendar, Users, Building2, GraduationCap, Image, Video } from 'lucide-react';

const menuItems = [
  { icon: BookOpen, label: 'Berita', color: 'bg-blue-500', href: '#berita' },
  { icon: Trophy, label: 'Prestasi', color: 'bg-yellow-500', href: '#prestasi' },
  { icon: Calendar, label: 'Agenda', color: 'bg-green-500', href: '#agenda' },
  { icon: Users, label: 'Ekstrakurikuler', color: 'bg-purple-500', href: '#eskul' },
  { icon: Building2, label: 'Sarana', color: 'bg-red-500', href: '#sarana' },
  { icon: GraduationCap, label: 'Guru', color: 'bg-indigo-500', href: '#guru' },
  { icon: Image, label: 'Galeri Foto', color: 'bg-pink-500', href: '#galeri-foto' },
  { icon: Video, label: 'Galeri Video', color: 'bg-orange-500', href: '#galeri-video' }
];

export function IconMenu() {
  return (
    <section className="py-12 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-4 lg:grid-cols-8 gap-4">
          {menuItems.map((item, index) => (
            <a
              key={index}
              href={item.href}
              className="flex flex-col items-center gap-3 p-4 rounded-xl hover:bg-gray-50 transition-all hover:scale-105"
            >
              <div className={`${item.color} w-16 h-16 rounded-full flex items-center justify-center text-white shadow-lg`}>
                <item.icon className="w-8 h-8" />
              </div>
              <span className="text-sm text-center text-gray-700">{item.label}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}