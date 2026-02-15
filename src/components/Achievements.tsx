import { Trophy, Medal, Award, Star } from 'lucide-react';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { ImageWithFallback } from './figma/ImageWithFallback';

const achievements = [
  {
    id: 1,
    title: 'Juara 1 Olimpiade Sains Nasional',
    category: 'Akademik',
    level: 'Nasional',
    year: '2024',
    icon: Trophy,
    color: 'text-yellow-500',
    image: 'https://images.unsplash.com/photo-1761469354504-8d14b3a33757?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHVkZW50JTIwYXdhcmQlMjBjZXJlbW9ueXxlbnwxfHx8fDE3NjQwNzc5OTN8MA&ixlib=rb-4.1.0&q=80&w=1080'
  },
  {
    id: 2,
    title: 'Juara 2 Lomba Karya Ilmiah Remaja',
    category: 'Akademik',
    level: 'Provinsi',
    year: '2024',
    icon: Medal,
    color: 'text-gray-400',
    image: 'https://images.unsplash.com/photo-1719408937878-eebc1af92f70?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHVkZW50cyUyMGdyYWR1YXRpb258ZW58MXx8fHwxNzY0MDI0NTI1fDA&ixlib=rb-4.1.0&q=80&w=1080'
  },
  {
    id: 3,
    title: 'Juara 1 Kompetisi Basket Antar SMA',
    category: 'Olahraga',
    level: 'Kota',
    year: '2024',
    icon: Award,
    color: 'text-orange-500',
    image: 'https://images.unsplash.com/photo-1736752306580-6a4b32c3c281?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYXNrZXRiYWxsJTIwdGVhbSUyMHNjaG9vbHxlbnwxfHx8fDE3NjQwNzc5OTB8MA&ixlib=rb-4.1.0&q=80&w=1080'
  },
  {
    id: 4,
    title: 'Juara 3 Festival Seni & Budaya',
    category: 'Seni',
    level: 'Nasional',
    year: '2024',
    icon: Star,
    color: 'text-blue-500',
    image: 'https://images.unsplash.com/photo-1610254449353-5698372fa83b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaG9pciUyMHNpbmdpbmclMjBwZXJmb3JtYW5jZXxlbnwxfHx8fDE3NjQwMTU5MDZ8MA&ixlib=rb-4.1.0&q=80&w=1080'
  },
  {
    id: 5,
    title: 'Juara 1 Debat Bahasa Inggris',
    category: 'Bahasa',
    level: 'Provinsi',
    year: '2024',
    icon: Trophy,
    color: 'text-yellow-500',
    image: 'https://images.unsplash.com/photo-1647330707440-ece3330eb8c1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbmdsaXNoJTIwY29udmVyc2F0aW9uJTIwY2xhc3N8ZW58MXx8fHwxNzY0MDc3OTkyfDA&ixlib=rb-4.1.0&q=80&w=1080'
  },
  {
    id: 6,
    title: 'Juara 2 Kompetisi Robotika',
    category: 'Teknologi',
    level: 'Nasional',
    year: '2024',
    icon: Medal,
    color: 'text-gray-400',
    image: 'https://images.unsplash.com/photo-1603354351226-d82bd4a635a3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyb2JvdGljcyUyMHByb2dyYW1taW5nfGVufDF8fHx8MTc2NDA3Nzk5Mnww&ixlib=rb-4.1.0&q=80&w=1080'
  }
];

const stats = [
  { label: 'Prestasi Nasional', value: '45+' },
  { label: 'Prestasi Provinsi', value: '78+' },
  { label: 'Prestasi Kota', value: '120+' },
  { label: 'Total Penghargaan', value: '243+' }
];

export function Achievements() {
  return (
    <section id="prestasi" className="py-16 bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl text-blue-900 mb-4">Prestasi Kami</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Berbagai prestasi gemilang yang telah diraih oleh siswa-siswi SMA Unggulan
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
          {stats.map((stat, index) => (
            <Card key={index} className="text-center border-2 border-blue-100 bg-white/80 backdrop-blur">
              <CardContent className="p-6">
                <div className="text-3xl md:text-4xl text-blue-600 mb-2">{stat.value}</div>
                <p className="text-gray-600">{stat.label}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Achievements Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {achievements.map((achievement) => (
            <Card key={achievement.id} className="hover:shadow-xl transition-shadow overflow-hidden bg-white/80 backdrop-blur">
              <div className="relative h-48 overflow-hidden">
                <ImageWithFallback
                  src={achievement.image}
                  alt={achievement.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                <div className={`absolute top-4 left-4 ${achievement.color} bg-white/90 p-3 rounded-full`}>
                  <achievement.icon className="w-6 h-6" />
                </div>
              </div>
              <CardContent className="p-6">
                <div className="flex items-start justify-between gap-2 mb-2">
                  <h3 className="text-lg text-gray-900">{achievement.title}</h3>
                  <Badge variant="outline">{achievement.year}</Badge>
                </div>
                <div className="flex flex-wrap gap-2">
                  <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-100">
                    {achievement.category}
                  </Badge>
                  <Badge className="bg-green-100 text-green-700 hover:bg-green-100">
                    {achievement.level}
                  </Badge>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
