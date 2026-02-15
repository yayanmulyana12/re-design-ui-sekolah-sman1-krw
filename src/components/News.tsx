import { Calendar, User, ArrowRight } from 'lucide-react';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { ImageWithFallback } from './figma/ImageWithFallback';

const newsData = [
  {
    id: 1,
    title: 'Penerimaan Siswa Baru Tahun Ajaran 2024/2025',
    excerpt: 'SMA Unggulan membuka pendaftaran siswa baru dengan berbagai program unggulan dan beasiswa prestasi.',
    image: 'https://images.unsplash.com/photo-1577125527890-475beedd75d3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoaWdoJTIwc2Nob29sJTIwYnVpbGRpbmd8ZW58MXx8fHwxNzY0MDc2NTA1fDA&ixlib=rb-4.1.0&q=80&w=1080',
    date: '20 November 2024',
    author: 'Admin',
    category: 'Pengumuman'
  },
  {
    id: 2,
    title: 'Siswa SMA Unggulan Raih Juara 1 Olimpiade Sains Nasional',
    excerpt: 'Membanggakan! Siswa kelas XI berhasil meraih medali emas pada kompetisi OSN bidang Fisika.',
    image: 'https://images.unsplash.com/photo-1719408937878-eebc1af92f70?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHVkZW50cyUyMGdyYWR1YXRpb258ZW58MXx8fHwxNzY0MDI0NTI1fDA&ixlib=rb-4.1.0&q=80&w=1080',
    date: '15 November 2024',
    author: 'Admin',
    category: 'Prestasi'
  },
  {
    id: 3,
    title: 'Kegiatan Study Tour ke Universitas Terkemuka',
    excerpt: 'Siswa kelas XII mengikuti study tour ke berbagai universitas untuk mengenal dunia perkuliahan lebih dekat.',
    image: 'https://images.unsplash.com/photo-1654366698665-e6d611a9aaa9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHVkZW50cyUyMHN0dWR5aW5nJTIwY2xhc3Nyb29tfGVufDF8fHx8MTc2Mzk5MTk3M3ww&ixlib=rb-4.1.0&q=80&w=1080',
    date: '10 November 2024',
    author: 'Admin',
    category: 'Kegiatan'
  }
];

export function News() {
  return (
    <section id="berita" className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl text-blue-900 mb-4">Berita Terkini</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Informasi terbaru seputar kegiatan dan prestasi SMA Unggulan
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {newsData.map((news) => (
            <Card key={news.id} className="overflow-hidden hover:shadow-xl transition-shadow">
              <div className="relative h-48 overflow-hidden">
                <ImageWithFallback
                  src={news.image}
                  alt={news.title}
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                />
                <Badge className="absolute top-4 left-4 bg-blue-600">{news.category}</Badge>
              </div>
              <CardContent className="p-6">
                <div className="flex items-center gap-4 text-sm text-gray-500 mb-3">
                  <div className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    <span>{news.date}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <User className="w-4 h-4" />
                    <span>{news.author}</span>
                  </div>
                </div>
                <h3 className="text-xl text-gray-900 mb-2">{news.title}</h3>
                <p className="text-gray-600 mb-4">{news.excerpt}</p>
                <Button variant="link" className="p-0 text-blue-600 hover:text-blue-700">
                  Baca Selengkapnya <ArrowRight className="w-4 h-4 ml-1" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-8">
          <Button className="bg-blue-600 hover:bg-blue-700">Lihat Semua Berita</Button>
        </div>
      </div>
    </section>
  );
}
