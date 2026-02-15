import { Card, CardContent } from './ui/card';
import { ImageWithFallback } from './figma/ImageWithFallback';

const extracurriculars = [
  {
    id: 1,
    name: 'Basket',
    description: 'Latihan basket untuk meningkatkan kerjasama tim dan kebugaran',
    schedule: 'Selasa & Kamis, 15:00-17:00',
    image: 'https://images.unsplash.com/photo-1736752306580-6a4b32c3c281?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYXNrZXRiYWxsJTIwdGVhbSUyMHNjaG9vbHxlbnwxfHx8fDE3NjQwNzc5OTB8MA&ixlib=rb-4.1.0&q=80&w=1080'
  },
  {
    id: 2,
    name: 'Paduan Suara',
    description: 'Mengembangkan bakat seni musik dan vokal',
    schedule: 'Rabu & Jumat, 15:00-17:00',
    image: 'https://images.unsplash.com/photo-1610254449353-5698372fa83b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaG9pciUyMHNpbmdpbmclMjBwZXJmb3JtYW5jZXxlbnwxfHx8fDE3NjQwMTU5MDZ8MA&ixlib=rb-4.1.0&q=80&w=1080'
  },
  {
    id: 3,
    name: 'Seni Lukis',
    description: 'Mengasah kreativitas melalui seni lukis dan gambar',
    schedule: 'Senin & Kamis, 15:00-17:00',
    image: 'https://images.unsplash.com/photo-1758522274945-7f000385a3dd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcnQlMjBwYWludGluZyUyMHN0dWRlbnR8ZW58MXx8fHwxNzY0MDUwODYwfDA&ixlib=rb-4.1.0&q=80&w=1080'
  },
  {
    id: 4,
    name: 'English Club',
    description: 'Meningkatkan kemampuan berbahasa Inggris',
    schedule: 'Rabu, 15:00-17:00',
    image: 'https://images.unsplash.com/photo-1647330707440-ece3330eb8c1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbmdsaXNoJTIwY29udmVyc2F0aW9uJTIwY2xhc3N8ZW58MXx8fHwxNzY0MDc3OTkyfDA&ixlib=rb-4.1.0&q=80&w=1080'
  },
  {
    id: 5,
    name: 'Robotika',
    description: 'Belajar programming dan membuat robot',
    schedule: 'Selasa & Jumat, 15:00-17:00',
    image: 'https://images.unsplash.com/photo-1603354351226-d82bd4a635a3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyb2JvdGljcyUyMHByb2dyYW1taW5nfGVufDF8fHx8MTc2NDA3Nzk5Mnww&ixlib=rb-4.1.0&q=80&w=1080'
  },
  {
    id: 6,
    name: 'Fotografi',
    description: 'Mengembangkan skill fotografi dan videografi',
    schedule: 'Kamis, 15:00-17:00',
    image: 'https://images.unsplash.com/photo-1641463594370-68593b56552c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaG90b2dyYXBoeSUyMGNhbWVyYSUyMHN0dWRlbnR8ZW58MXx8fHwxNzY0MDc3OTkyfDA&ixlib=rb-4.1.0&q=80&w=1080'
  },
  {
    id: 7,
    name: 'KIR (Karya Ilmiah)',
    description: 'Penelitian dan penulisan karya ilmiah',
    schedule: 'Senin, 15:00-17:00',
    image: 'https://images.unsplash.com/photo-1654366698665-e6d611a9aaa9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHVkZW50cyUyMHN0dWR5aW5nJTIwY2xhc3Nyb29tfGVufDF8fHx8MTc2Mzk5MTk3M3ww&ixlib=rb-4.1.0&q=80&w=1080'
  },
  {
    id: 8,
    name: 'Teater',
    description: 'Mengembangkan seni peran dan drama',
    schedule: 'Jumat, 15:00-17:00',
    image: 'https://images.unsplash.com/photo-1698678302519-0ce1fe8d6f9d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0aGVhdGVyJTIwZHJhbWElMjBwZXJmb3JtYW5jZXxlbnwxfHx8fDE3NjM5NjA4MzF8MA&ixlib=rb-4.1.0&q=80&w=1080'
  }
];

export function Extracurricular() {
  return (
    <section id="eskul" className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl text-blue-900 mb-4">Ekstrakurikuler</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Beragam kegiatan ekstrakurikuler untuk mengembangkan bakat dan minat siswa
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {extracurriculars.map((eskul) => (
            <Card key={eskul.id} className="hover:shadow-xl transition-all hover:scale-105 overflow-hidden">
              <div className="relative h-48 overflow-hidden">
                <ImageWithFallback
                  src={eskul.image}
                  alt={eskul.name}
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                <h3 className="absolute bottom-4 left-4 text-xl text-white">{eskul.name}</h3>
              </div>
              <CardContent className="p-6">
                <p className="text-gray-600 text-sm mb-3">{eskul.description}</p>
                <p className="text-sm text-gray-500">
                  <span className="inline-block px-3 py-1 bg-gray-100 rounded-full">
                    {eskul.schedule}
                  </span>
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}