import { Play } from 'lucide-react';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';

const videos = [
  {
    id: 1,
    title: 'Profil SMA Unggulan 2024',
    thumbnail: 'https://images.unsplash.com/photo-1577125527890-475beedd75d3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoaWdoJTIwc2Nob29sJTIwYnVpbGRpbmd8ZW58MXx8fHwxNzY0MDc2NTA1fDA&ixlib=rb-4.1.0&q=80&w=1080',
    duration: '5:32',
    category: 'Profil',
    views: '2.5K'
  },
  {
    id: 2,
    title: 'Kegiatan Pembelajaran di Kelas',
    thumbnail: 'https://images.unsplash.com/photo-1654366698665-e6d611a9aaa9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHVkZW50cyUyMHN0dWR5aW5nJTIwY2xhc3Nyb29tfGVufDF8fHx8MTc2Mzk5MTk3M3ww&ixlib=rb-4.1.0&q=80&w=1080',
    duration: '8:15',
    category: 'Akademik',
    views: '1.8K'
  },
  {
    id: 3,
    title: 'Prestasi Siswa dalam Kompetisi',
    thumbnail: 'https://images.unsplash.com/photo-1719408937878-eebc1af92f70?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHVkZW50cyUyMGdyYWR1YXRpb258ZW58MXx8fHwxNzY0MDI0NTI1fDA&ixlib=rb-4.1.0&q=80&w=1080',
    duration: '6:45',
    category: 'Prestasi',
    views: '3.2K'
  },
  {
    id: 4,
    title: 'Ekstrakurikuler Olahraga',
    thumbnail: 'https://images.unsplash.com/photo-1649182462992-ea644b7f8155?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzY2hvb2wlMjBzcG9ydHMlMjBmaWVsZHxlbnwxfHx8fDE3NjQwNTY1ODZ8MA&ixlib=rb-4.1.0&q=80&w=1080',
    duration: '4:20',
    category: 'Ekstrakurikuler',
    views: '1.5K'
  },
  {
    id: 5,
    title: 'Tour Fasilitas Sekolah',
    thumbnail: 'https://images.unsplash.com/photo-1498243691581-b145c3f54a5a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzY2hvb2wlMjBsaWJyYXJ5fGVufDF8fHx8MTc2NDAwOTA5Mnww&ixlib=rb-4.1.0&q=80&w=1080',
    duration: '7:10',
    category: 'Fasilitas',
    views: '2.1K'
  },
  {
    id: 6,
    title: 'Kegiatan Laboratorium Sains',
    thumbnail: 'https://images.unsplash.com/photo-1605781645799-c9c7d820b4ac?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzY2hvb2wlMjBsYWJvcmF0b3J5JTIwc2NpZW5jZXxlbnwxfHx8fDE3NjQwNTc1NTR8MA&ixlib=rb-4.1.0&q=80&w=1080',
    duration: '5:55',
    category: 'Akademik',
    views: '1.9K'
  }
];

export function VideoGallery() {
  return (
    <section id="galeri-video" className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl text-blue-900 mb-4">Galeri Video</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Video dokumentasi kegiatan dan prestasi SMA Unggulan
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {videos.map((video) => (
            <Card key={video.id} className="overflow-hidden hover:shadow-xl transition-shadow group cursor-pointer">
              <div className="relative h-48 overflow-hidden bg-gray-200">
                <img
                  src={video.thumbnail}
                  alt={video.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center group-hover:bg-black/50 transition-colors">
                  <div className="w-16 h-16 rounded-full bg-white/90 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Play className="w-8 h-8 text-blue-600 ml-1" fill="currentColor" />
                  </div>
                </div>
                <div className="absolute bottom-2 right-2 bg-black/80 text-white text-xs px-2 py-1 rounded">
                  {video.duration}
                </div>
              </div>
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <Badge className="bg-blue-600">{video.category}</Badge>
                  <span className="text-sm text-gray-500">{video.views} views</span>
                </div>
                <h3 className="text-lg text-gray-900">{video.title}</h3>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
