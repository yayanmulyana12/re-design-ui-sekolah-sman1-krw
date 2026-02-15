import { Building2, FlaskConical, BookOpen, Monitor, Trophy, Home, Tv, Utensils } from 'lucide-react';
import { Card, CardContent } from './ui/card';
import { ImageWithFallback } from './figma/ImageWithFallback';

const facilities = [
  {
    id: 1,
    name: 'Ruang Kelas Ber-AC',
    icon: Building2,
    image: 'https://images.unsplash.com/photo-1654366698665-e6d611a9aaa9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHVkZW50cyUyMHN0dWR5aW5nJTIwY2xhc3Nyb29tfGVufDF8fHx8MTc2Mzk5MTk3M3ww&ixlib=rb-4.1.0&q=80&w=1080',
    description: '30 ruang kelas modern dengan fasilitas AC dan LCD Proyektor'
  },
  {
    id: 2,
    name: 'Laboratorium Sains',
    icon: FlaskConical,
    image: 'https://images.unsplash.com/photo-1605781645799-c9c7d820b4ac?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzY2hvb2wlMjBsYWJvcmF0b3J5JTIwc2NpZW5jZXxlbnwxfHx8fDE3NjQwNTc1NTR8MA&ixlib=rb-4.1.0&q=80&w=1080',
    description: 'Lab Fisika, Kimia, dan Biologi dengan peralatan modern'
  },
  {
    id: 3,
    name: 'Perpustakaan Digital',
    icon: BookOpen,
    image: 'https://images.unsplash.com/photo-1498243691581-b145c3f54a5a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzY2hvb2wlMjBsaWJyYXJ5fGVufDF8fHx8MTc2NDAwOTA5Mnww&ixlib=rb-4.1.0&q=80&w=1080',
    description: 'Koleksi 10,000+ buku dan akses e-library'
  },
  {
    id: 4,
    name: 'Lab Komputer',
    icon: Monitor,
    image: 'https://images.unsplash.com/photo-1719159381981-1327b22aff9b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzY2hvb2wlMjBjb21wdXRlciUyMGxhYnxlbnwxfHx8fDE3NjQwNjk5NzJ8MA&ixlib=rb-4.1.0&q=80&w=1080',
    description: '2 laboratorium komputer dengan 80 unit PC modern'
  },
  {
    id: 5,
    name: 'Lapangan Olahraga',
    icon: Trophy,
    image: 'https://images.unsplash.com/photo-1649182462992-ea644b7f8155?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzY2hvb2wlMjBzcG9ydHMlMjBmaWVsZHxlbnwxfHx8fDE3NjQwNTY1ODZ8MA&ixlib=rb-4.1.0&q=80&w=1080',
    description: 'Lapangan basket, voli, dan futsal indoor/outdoor'
  },
  {
    id: 6,
    name: 'Aula Serbaguna',
    icon: Home,
    image: 'https://images.unsplash.com/photo-1577125527890-475beedd75d3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoaWdoJTIwc2Nob29sJTIwYnVpbGRpbmd8ZW58MXx8fHwxNzY0MDc2NTA1fDA&ixlib=rb-4.1.0&q=80&w=1080',
    description: 'Aula berkapasitas 500 orang untuk berbagai acara'
  },
  {
    id: 7,
    name: 'Studio Multimedia',
    icon: Tv,
    image: 'https://images.unsplash.com/photo-1719159381981-1327b22aff9b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzY2hvb2wlMjBjb21wdXRlciUyMGxhYnxlbnwxfHx8fDE3NjQwNjk5NzJ8MA&ixlib=rb-4.1.0&q=80&w=1080',
    description: 'Studio untuk pembelajaran multimedia dan broadcasting'
  },
  {
    id: 8,
    name: 'Kantin Sehat',
    icon: Utensils,
    image: 'https://images.unsplash.com/photo-1654366698665-e6d611a9aaa9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHVkZW50cyUyMHN0dWR5aW5nJTIwY2xhc3Nyb29tfGVufDF8fHx8MTc2Mzk5MTk3M3ww&ixlib=rb-4.1.0&q=80&w=1080',
    description: 'Kantin dengan menu sehat dan bergizi'
  }
];

export function Facilities() {
  return (
    <section id="sarana" className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl text-blue-900 mb-4">Sarana & Prasarana</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Fasilitas lengkap dan modern untuk mendukung kegiatan belajar mengajar
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {facilities.map((facility) => (
            <Card key={facility.id} className="overflow-hidden hover:shadow-xl transition-shadow">
              <div className="relative h-48 overflow-hidden">
                <ImageWithFallback
                  src={facility.image}
                  alt={facility.name}
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-4 left-4 text-white">
                  <facility.icon className="w-8 h-8" />
                </div>
              </div>
              <CardContent className="p-4">
                <h3 className="text-lg text-gray-900 mb-2">{facility.name}</h3>
                <p className="text-sm text-gray-600">{facility.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
