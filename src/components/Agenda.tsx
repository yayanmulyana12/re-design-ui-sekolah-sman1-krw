import { Calendar, Clock, MapPin } from 'lucide-react';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { ImageWithFallback } from './figma/ImageWithFallback';

const agendaData = [
  {
    id: 1,
    title: 'Ujian Tengah Semester Ganjil',
    date: '2 Desember 2024',
    time: '07:00 - 12:00 WIB',
    location: 'Semua Ruang Kelas',
    type: 'Akademik',
    color: 'bg-blue-500',
    image: 'https://images.unsplash.com/photo-1654366698665-e6d611a9aaa9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHVkZW50cyUyMHN0dWR5aW5nJTIwY2xhc3Nyb29tfGVufDF8fHx8MTc2Mzk5MTk3M3ww&ixlib=rb-4.1.0&q=80&w=1080'
  },
  {
    id: 2,
    title: 'Pekan Olahraga dan Seni (PORSENI)',
    date: '10-15 Desember 2024',
    time: '08:00 - 15:00 WIB',
    location: 'Lapangan & Aula Sekolah',
    type: 'Kegiatan',
    color: 'bg-green-500',
    image: 'https://images.unsplash.com/photo-1758426637769-a00c1edbbcf8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzY2hvb2wlMjBldmVudCUyMGFjdGl2aXR5fGVufDF8fHx8MTc2NDA3Nzk5M3ww&ixlib=rb-4.1.0&q=80&w=1080'
  },
  {
    id: 3,
    title: 'Workshop Digital Marketing',
    date: '18 Desember 2024',
    time: '13:00 - 16:00 WIB',
    location: 'Lab Komputer',
    type: 'Ekstrakurikuler',
    color: 'bg-purple-500',
    image: 'https://images.unsplash.com/photo-1719159381981-1327b22aff9b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzY2hvb2wlMjBjb21wdXRlciUyMGxhYnxlbnwxfHx8fDE3NjQwNjk5NzJ8MA&ixlib=rb-4.1.0&q=80&w=1080'
  },
  {
    id: 4,
    title: 'Pembagian Raport Semester Ganjil',
    date: '22 Desember 2024',
    time: '08:00 - 11:00 WIB',
    location: 'Ruang Kelas Masing-masing',
    type: 'Akademik',
    color: 'bg-blue-500',
    image: 'https://images.unsplash.com/photo-1558696149-f2cf87eb99c4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzY2hvb2wlMjBzdHVkZW50cyUyMGhhcHB5fGVufDF8fHx8MTc2NDA0OTk2Mnww&ixlib=rb-4.1.0&q=80&w=1080'
  },
  {
    id: 5,
    title: 'Libur Semester Ganjil',
    date: '23-31 Desember 2024',
    time: 'Sepanjang Hari',
    location: '-',
    type: 'Libur',
    color: 'bg-red-500',
    image: 'https://images.unsplash.com/photo-1719408937878-eebc1af92f70?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHVkZW50cyUyMGdyYWR1YXRpb258ZW58MXx8fHwxNzY0MDI0NTI1fDA&ixlib=rb-4.1.0&q=80&w=1080'
  },
  {
    id: 6,
    title: 'Awal Semester Genap',
    date: '2 Januari 2025',
    time: '07:00 WIB',
    location: 'Semua Ruang Kelas',
    type: 'Akademik',
    color: 'bg-blue-500',
    image: 'https://images.unsplash.com/photo-1577125527890-475beedd75d3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoaWdoJTIwc2Nob29sJTIwYnVpbGRpbmd8ZW58MXx8fHwxNzY0MDc2NTA1fDA&ixlib=rb-4.1.0&q=80&w=1080'
  }
];

export function Agenda() {
  return (
    <section id="agenda" className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl text-blue-900 mb-4">Agenda Kegiatan</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Jadwal kegiatan dan acara penting di SMA Unggulan
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {agendaData.map((agenda) => (
            <Card key={agenda.id} className="hover:shadow-lg transition-shadow overflow-hidden">
              <div className="relative h-40 overflow-hidden">
                <ImageWithFallback
                  src={agenda.image}
                  alt={agenda.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <Badge className={`${agenda.color} absolute top-4 left-4`}>{agenda.type}</Badge>
              </div>
              <CardContent className="p-6">
                <h3 className="text-xl text-gray-900 mb-4">{agenda.title}</h3>
                <div className="space-y-3">
                  <div className="flex items-center gap-3 text-gray-600">
                    <Calendar className="w-5 h-5 text-blue-600 flex-shrink-0" />
                    <span>{agenda.date}</span>
                  </div>
                  <div className="flex items-center gap-3 text-gray-600">
                    <Clock className="w-5 h-5 text-blue-600 flex-shrink-0" />
                    <span>{agenda.time}</span>
                  </div>
                  <div className="flex items-center gap-3 text-gray-600">
                    <MapPin className="w-5 h-5 text-blue-600 flex-shrink-0" />
                    <span>{agenda.location}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}