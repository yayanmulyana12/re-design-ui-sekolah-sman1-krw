import { Mail, Phone } from 'lucide-react';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { ImageWithFallback } from './figma/ImageWithFallback';

const teachers = [
  {
    id: 1,
    name: 'Dr. Ahmad Santoso, M.Pd',
    position: 'Kepala Sekolah',
    subject: 'Manajemen Pendidikan',
    image: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWFjaGVyJTIwcG9ydHJhaXR8ZW58MXx8fHwxNzY0MDIxOTczfDA&ixlib=rb-4.1.0&q=80&w=1080',
    email: 'ahmad.santoso@smaunggulan.sch.id',
    phone: '0812-3456-7890'
  },
  {
    id: 2,
    name: 'Siti Nurhaliza, S.Si, M.Si',
    position: 'Wakil Kepala Sekolah',
    subject: 'Matematika',
    image: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWFjaGVyJTIwcG9ydHJhaXR8ZW58MXx8fHwxNzY0MDIxOTczfDA&ixlib=rb-4.1.0&q=80&w=1080',
    email: 'siti.nurhaliza@smaunggulan.sch.id',
    phone: '0813-4567-8901'
  },
  {
    id: 3,
    name: 'Budi Prasetyo, S.Pd',
    position: 'Guru',
    subject: 'Fisika',
    image: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWFjaGVyJTIwcG9ydHJhaXR8ZW58MXx8fHwxNzY0MDIxOTczfDA&ixlib=rb-4.1.0&q=80&w=1080',
    email: 'budi.prasetyo@smaunggulan.sch.id',
    phone: '0814-5678-9012'
  },
  {
    id: 4,
    name: 'Diana Puspita, S.S',
    position: 'Guru',
    subject: 'Bahasa Inggris',
    image: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWFjaGVyJTIwcG9ydHJhaXR8ZW58MXx8fHwxNzY0MDIxOTczfDA&ixlib=rb-4.1.0&q=80&w=1080',
    email: 'diana.puspita@smaunggulan.sch.id',
    phone: '0815-6789-0123'
  },
  {
    id: 5,
    name: 'Eko Wijaya, S.Kom',
    position: 'Guru',
    subject: 'Teknologi Informasi',
    image: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWFjaGVyJTIwcG9ydHJhaXR8ZW58MXx8fHwxNzY0MDIxOTczfDA&ixlib=rb-4.1.0&q=80&w=1080',
    email: 'eko.wijaya@smaunggulan.sch.id',
    phone: '0816-7890-1234'
  },
  {
    id: 6,
    name: 'Fitri Handayani, S.Pd',
    position: 'Guru',
    subject: 'Kimia',
    image: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWFjaGVyJTIwcG9ydHJhaXR8ZW58MXx8fHwxNzY0MDIxOTczfDA&ixlib=rb-4.1.0&q=80&w=1080',
    email: 'fitri.handayani@smaunggulan.sch.id',
    phone: '0817-8901-2345'
  },
  {
    id: 7,
    name: 'Gunawan Hadi, S.Pd',
    position: 'Guru',
    subject: 'Biologi',
    image: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWFjaGVyJTIwcG9ydHJhaXR8ZW58MXx8fHwxNzY0MDIxOTczfDA&ixlib=rb-4.1.0&q=80&w=1080',
    email: 'gunawan.hadi@smaunggulan.sch.id',
    phone: '0818-9012-3456'
  },
  {
    id: 8,
    name: 'Heni Susanti, S.Pd',
    position: 'Guru',
    subject: 'Bahasa Indonesia',
    image: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWFjaGVyJTIwcG9ydHJhaXR8ZW58MXx8fHwxNzY0MDIxOTczfDA&ixlib=rb-4.1.0&q=80&w=1080',
    email: 'heni.susanti@smaunggulan.sch.id',
    phone: '0819-0123-4567'
  }
];

export function Teachers() {
  return (
    <section id="guru" className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl text-blue-900 mb-4">Tenaga Pendidik</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Guru-guru berkualitas dan berpengalaman yang siap membimbing siswa meraih prestasi
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {teachers.map((teacher) => (
            <Card key={teacher.id} className="overflow-hidden hover:shadow-xl transition-all hover:-translate-y-1">
              <div className="relative h-64 overflow-hidden bg-gradient-to-br from-blue-400 to-blue-600">
                <ImageWithFallback
                  src={teacher.image}
                  alt={teacher.name}
                  className="w-full h-full object-cover opacity-80"
                />
              </div>
              <CardContent className="p-6">
                <Badge className="bg-blue-600 mb-2">{teacher.position}</Badge>
                <h3 className="text-lg text-gray-900 mb-1">{teacher.name}</h3>
                <p className="text-sm text-gray-600 mb-4">{teacher.subject}</p>
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm text-gray-500">
                    <Mail className="w-4 h-4" />
                    <span className="truncate">{teacher.email}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-500">
                    <Phone className="w-4 h-4" />
                    <span>{teacher.phone}</span>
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
