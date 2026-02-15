import { useState } from 'react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { X } from 'lucide-react';

const photos = [
  {
    id: 1,
    src: 'https://images.unsplash.com/photo-1577125527890-475beedd75d3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoaWdoJTIwc2Nob29sJTIwYnVpbGRpbmd8ZW58MXx8fHwxNzY0MDc2NTA1fDA&ixlib=rb-4.1.0&q=80&w=1080',
    title: 'Gedung Sekolah',
    category: 'Fasilitas'
  },
  {
    id: 2,
    src: 'https://images.unsplash.com/photo-1654366698665-e6d611a9aaa9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHVkZW50cyUyMHN0dWR5aW5nJTIwY2xhc3Nyb29tfGVufDF8fHx8MTc2Mzk5MTk3M3ww&ixlib=rb-4.1.0&q=80&w=1080',
    title: 'Kegiatan Belajar',
    category: 'Akademik'
  },
  {
    id: 3,
    src: 'https://images.unsplash.com/photo-1719408937878-eebc1af92f70?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHVkZW50cyUyMGdyYWR1YXRpb258ZW58MXx8fHwxNzY0MDI0NTI1fDA&ixlib=rb-4.1.0&q=80&w=1080',
    title: 'Wisuda',
    category: 'Acara'
  },
  {
    id: 4,
    src: 'https://images.unsplash.com/photo-1649182462992-ea644b7f8155?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzY2hvb2wlMjBzcG9ydHMlMjBmaWVsZHxlbnwxfHx8fDE3NjQwNTY1ODZ8MA&ixlib=rb-4.1.0&q=80&w=1080',
    title: 'Lapangan Olahraga',
    category: 'Fasilitas'
  },
  {
    id: 5,
    src: 'https://images.unsplash.com/photo-1498243691581-b145c3f54a5a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzY2hvb2wlMjBsaWJyYXJ5fGVufDF8fHx8MTc2NDAwOTA5Mnww&ixlib=rb-4.1.0&q=80&w=1080',
    title: 'Perpustakaan',
    category: 'Fasilitas'
  },
  {
    id: 6,
    src: 'https://images.unsplash.com/photo-1605781645799-c9c7d820b4ac?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzY2hvb2wlMjBsYWJvcmF0b3J5JTIwc2NpZW5jZXxlbnwxfHx8fDE3NjQwNTc1NTR8MA&ixlib=rb-4.1.0&q=80&w=1080',
    title: 'Laboratorium',
    category: 'Fasilitas'
  },
  {
    id: 7,
    src: 'https://images.unsplash.com/photo-1719159381981-1327b22aff9b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzY2hvb2wlMjBjb21wdXRlciUyMGxhYnxlbnwxfHx8fDE3NjQwNjk5NzJ8MA&ixlib=rb-4.1.0&q=80&w=1080',
    title: 'Lab Komputer',
    category: 'Fasilitas'
  },
  {
    id: 8,
    src: 'https://images.unsplash.com/photo-1654366698665-e6d611a9aaa9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHVkZW50cyUyMHN0dWR5aW5nJTIwY2xhc3Nyb29tfGVufDF8fHx8MTc2Mzk5MTk3M3ww&ixlib=rb-4.1.0&q=80&w=1080',
    title: 'Ruang Kelas',
    category: 'Fasilitas'
  }
];

export function PhotoGallery() {
  const [selectedPhoto, setSelectedPhoto] = useState<number | null>(null);

  return (
    <section id="galeri-foto" className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl text-blue-900 mb-4">Galeri Foto</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Dokumentasi kegiatan dan fasilitas SMA Unggulan
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {photos.map((photo) => (
            <div
              key={photo.id}
              className="relative group cursor-pointer overflow-hidden rounded-lg aspect-square"
              onClick={() => setSelectedPhoto(photo.id)}
            >
              <ImageWithFallback
                src={photo.src}
                alt={photo.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                  <h4 className="text-sm">{photo.title}</h4>
                  <p className="text-xs text-gray-300">{photo.category}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Lightbox */}
        {selectedPhoto && (
          <div
            className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedPhoto(null)}
          >
            <button
              className="absolute top-4 right-4 text-white hover:text-gray-300"
              onClick={() => setSelectedPhoto(null)}
            >
              <X className="w-8 h-8" />
            </button>
            <ImageWithFallback
              src={photos.find(p => p.id === selectedPhoto)?.src || ''}
              alt={photos.find(p => p.id === selectedPhoto)?.title || ''}
              className="max-w-full max-h-full object-contain"
            />
          </div>
        )}
      </div>
    </section>
  );
}
