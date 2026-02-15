import { Calendar, FileText, Users, CheckCircle, Clock, Download, Phone, Mail } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

export function PPDBPage() {
  const timeline = [
    {
      phase: 'Pendaftaran Online',
      date: '1 Januari - 28 Februari 2024',
      description: 'Pendaftaran dapat dilakukan secara online melalui website resmi sekolah',
      status: 'active'
    },
    {
      phase: 'Seleksi Administrasi',
      date: '1 - 7 Maret 2024',
      description: 'Verifikasi berkas dan kelengkapan administrasi',
      status: 'upcoming'
    },
    {
      phase: 'Tes Akademik & Wawancara',
      date: '10 - 15 Maret 2024',
      description: 'Tes tertulis dan wawancara dengan tim akademik',
      status: 'upcoming'
    },
    {
      phase: 'Pengumuman Hasil',
      date: '20 Maret 2024',
      description: 'Pengumuman hasil seleksi melalui website dan email',
      status: 'upcoming'
    },
    {
      phase: 'Daftar Ulang',
      date: '25 - 31 Maret 2024',
      description: 'Registrasi ulang dan pembayaran biaya pendaftaran',
      status: 'upcoming'
    }
  ];

  const requirements = [
    'Fotocopy Ijazah/SKHUN yang dilegalisir',
    'Fotocopy Rapor Kelas 7, 8, dan 9 (Semester 1-6)',
    'Fotocopy Akta Kelahiran',
    'Fotocopy Kartu Keluarga',
    'Pas Foto 3x4 (4 lembar) background merah',
    'Surat Keterangan Sehat dari Dokter',
    'Surat Kelakuan Baik dari Sekolah Asal'
  ];

  const benefits = [
    {
      icon: <Users className="w-8 h-8" />,
      title: 'Pengajar Berkualitas',
      description: 'Guru berpengalaman dan bersertifikat'
    },
    {
      icon: <CheckCircle className="w-8 h-8" />,
      title: 'Kurikulum Terbaik',
      description: 'Kurikulum Merdeka dan program unggulan'
    },
    {
      icon: <FileText className="w-8 h-8" />,
      title: 'Fasilitas Lengkap',
      description: 'Lab, perpustakaan, dan sarana olahraga modern'
    },
    {
      icon: <Calendar className="w-8 h-8" />,
      title: 'Ekstrakurikuler Variatif',
      description: 'Lebih dari 20 pilihan kegiatan ekstrakurikuler'
    }
  ];

  return (
    <main className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-900 via-blue-700 to-blue-900 text-white py-20 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img 
            src="https://images.unsplash.com/photo-1672073233308-f58af32a0761?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzY2hvb2wlMjBidWlsZGluZyUyMG1vZGVybiUyMGVkdWNhdGlvbnxlbnwxfHx8fDE3NzEwMDQwOTV8MA&ixlib=rb-4.1.0&q=80&w=1080"
            alt="School Building"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-5xl mb-6">Penerimaan Peserta Didik Baru</h1>
            <p className="text-xl mb-4">Tahun Ajaran 2024/2025</p>
            <p className="text-lg mb-8 text-blue-100">
              Bergabunglah dengan SMA Unggulan dan raih masa depan cemerlang bersama kami!
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Button 
                size="lg" 
                className="bg-white text-blue-900 hover:bg-blue-50 shadow-xl text-lg px-8"
              >
                Daftar Sekarang
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="border-2 border-white text-white hover:bg-white hover:text-blue-900 text-lg px-8"
              >
                <Download className="w-5 h-5 mr-2" />
                Download Brosur
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Informasi Pendaftaran */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl mb-4">Informasi Pendaftaran</h2>
            <p className="text-gray-600 text-lg">Jalur pendaftaran yang tersedia</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <Card className="border-t-4 border-t-blue-600 shadow-lg hover:shadow-xl transition-shadow">
              <CardHeader>
                <CardTitle className="text-2xl text-blue-900">Jalur Prestasi</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <p className="text-gray-600">
                    Untuk siswa dengan prestasi akademik atau non-akademik tingkat kabupaten/kota atau lebih tinggi
                  </p>
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <p className="text-sm text-gray-700">
                      <strong>Kuota:</strong> 30 siswa
                    </p>
                    <p className="text-sm text-gray-700 mt-2">
                      <strong>Biaya:</strong> Bebas biaya pendaftaran
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-t-4 border-t-green-600 shadow-lg hover:shadow-xl transition-shadow">
              <CardHeader>
                <CardTitle className="text-2xl text-green-900">Jalur Reguler</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <p className="text-gray-600">
                    Jalur umum untuk semua calon siswa dengan seleksi akademik dan wawancara
                  </p>
                  <div className="bg-green-50 p-4 rounded-lg">
                    <p className="text-sm text-gray-700">
                      <strong>Kuota:</strong> 150 siswa
                    </p>
                    <p className="text-sm text-gray-700 mt-2">
                      <strong>Biaya:</strong> Rp 300.000
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-t-4 border-t-purple-600 shadow-lg hover:shadow-xl transition-shadow">
              <CardHeader>
                <CardTitle className="text-2xl text-purple-900">Jalur Afirmasi</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <p className="text-gray-600">
                    Untuk siswa dari keluarga kurang mampu dengan surat keterangan resmi
                  </p>
                  <div className="bg-purple-50 p-4 rounded-lg">
                    <p className="text-sm text-gray-700">
                      <strong>Kuota:</strong> 20 siswa
                    </p>
                    <p className="text-sm text-gray-700 mt-2">
                      <strong>Biaya:</strong> Dibebaskan
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Timeline Pendaftaran */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl mb-4">Timeline Pendaftaran</h2>
            <p className="text-gray-600 text-lg">Tahapan dan jadwal penerimaan siswa baru</p>
          </div>

          <div className="max-w-4xl mx-auto">
            {timeline.map((item, index) => (
              <div key={index} className="flex gap-6 mb-8 relative">
                {/* Timeline Line */}
                {index < timeline.length - 1 && (
                  <div className="absolute left-6 top-14 w-0.5 h-full bg-blue-200" />
                )}
                
                {/* Icon */}
                <div className={`w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 relative z-10 ${
                  item.status === 'active' 
                    ? 'bg-gradient-to-br from-blue-600 to-blue-700 shadow-lg' 
                    : 'bg-gray-300'
                }`}>
                  {item.status === 'active' ? (
                    <Clock className="w-6 h-6 text-white" />
                  ) : (
                    <span className="text-white">{index + 1}</span>
                  )}
                </div>

                {/* Content */}
                <div className="flex-1">
                  <Card className={`${
                    item.status === 'active' 
                      ? 'border-l-4 border-l-blue-600 shadow-lg' 
                      : 'border-l-4 border-l-gray-300'
                  }`}>
                    <CardContent className="pt-6">
                      <h3 className="text-xl mb-2">{item.phase}</h3>
                      <p className="text-blue-600 mb-3">{item.date}</p>
                      <p className="text-gray-600">{item.description}</p>
                      {item.status === 'active' && (
                        <div className="mt-4">
                          <span className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-blue-100 text-blue-700">
                            <span className="w-2 h-2 bg-blue-600 rounded-full mr-2 animate-pulse" />
                            Sedang Berlangsung
                          </span>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Persyaratan */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
            <div>
              <h2 className="text-4xl mb-6">Persyaratan Pendaftaran</h2>
              <p className="text-gray-600 mb-6 text-lg">
                Berikut adalah dokumen yang perlu Anda siapkan untuk mendaftar sebagai peserta didik baru:
              </p>
              <div className="space-y-3">
                {requirements.map((req, index) => (
                  <div key={index} className="flex gap-3 items-start">
                    <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-1" />
                    <span className="text-gray-700">{req}</span>
                  </div>
                ))}
              </div>
              <div className="mt-8 p-6 bg-blue-50 rounded-lg">
                <p className="text-sm text-gray-700">
                  <strong>Catatan:</strong> Semua dokumen harus dalam kondisi asli dan fotocopy yang jelas. 
                  Dokumen yang tidak lengkap akan menghambat proses seleksi.
                </p>
              </div>
            </div>
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-600 to-blue-800 rounded-2xl transform rotate-3" />
              <img 
                src="https://images.unsplash.com/photo-1758610840977-8ee55513281c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHVkZW50cyUyMHJlZ2lzdHJhdGlvbiUyMHNjaG9vbCUyMGVucm9sbG1lbnR8ZW58MXx8fHwxNzcxMDgwMzM4fDA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Students Registration"
                className="relative rounded-2xl shadow-2xl w-full h-96 object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Keunggulan */}
      <section className="py-16 bg-gradient-to-br from-blue-900 via-blue-800 to-blue-900 text-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl mb-4">Mengapa Memilih SMA Unggulan?</h2>
            <p className="text-blue-100 text-lg">Keunggulan yang akan Anda dapatkan</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {benefits.map((benefit, index) => (
              <div 
                key={index}
                className="bg-white/10 backdrop-blur-sm p-6 rounded-xl hover:bg-white/20 transition-all hover:scale-105"
              >
                <div className="bg-white/20 w-16 h-16 rounded-lg flex items-center justify-center mb-4">
                  {benefit.icon}
                </div>
                <h3 className="text-xl mb-3">{benefit.title}</h3>
                <p className="text-blue-100">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Galeri Kegiatan */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl mb-4">Kehidupan di SMA Unggulan</h2>
            <p className="text-gray-600 text-lg">Lihat suasana pembelajaran dan kegiatan siswa</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            <div className="relative group overflow-hidden rounded-xl shadow-lg">
              <img 
                src="https://images.unsplash.com/photo-1557734864-c78b6dfef1b1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYXBweSUyMHN0dWRlbnRzJTIwc3R1ZHlpbmclMjBjbGFzc3Jvb218ZW58MXx8fHwxNzcxMDgwMzM5fDA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Students"
                className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="text-white text-xl">Pembelajaran Aktif</h3>
                </div>
              </div>
            </div>

            <div className="relative group overflow-hidden rounded-xl shadow-lg">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?w=800"
                alt="Lab"
                className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="text-white text-xl">Laboratorium Modern</h3>
                </div>
              </div>
            </div>

            <div className="relative group overflow-hidden rounded-xl shadow-lg">
              <img 
                src="https://images.unsplash.com/photo-1763627556329-a038d29d4f62?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncmFkdWF0aW9uJTIwY2VydGlmaWNhdGUlMjBhY2hpZXZlbWVudHxlbnwxfHx8fDE3NzEwODAzMzl8MA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Achievement"
                className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="text-white text-xl">Prestasi Membanggakan</h3>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Kontak & CTA */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <Card className="shadow-2xl border-t-4 border-t-blue-600">
              <CardContent className="p-8 md:p-12">
                <div className="text-center mb-8">
                  <h2 className="text-4xl mb-4">Siap Bergabung?</h2>
                  <p className="text-gray-600 text-lg">
                    Jangan lewatkan kesempatan untuk menjadi bagian dari SMA Unggulan
                  </p>
                </div>

                <div className="grid md:grid-cols-2 gap-8 mb-8">
                  <div className="bg-blue-50 p-6 rounded-lg">
                    <div className="flex items-start gap-4">
                      <div className="bg-blue-600 p-3 rounded-lg">
                        <Phone className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h3 className="mb-2">Hubungi Kami</h3>
                        <p className="text-gray-600">(021) 1234-5678</p>
                        <p className="text-gray-600">0812-3456-7890</p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-blue-50 p-6 rounded-lg">
                    <div className="flex items-start gap-4">
                      <div className="bg-blue-600 p-3 rounded-lg">
                        <Mail className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h3 className="mb-2">Email</h3>
                        <p className="text-gray-600">ppdb@smaunggulan.sch.id</p>
                        <p className="text-gray-600">info@smaunggulan.sch.id</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="text-center">
                  <Button 
                    size="lg" 
                    className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 shadow-xl text-lg px-12"
                  >
                    Daftar Sekarang
                  </Button>
                  <p className="text-sm text-gray-500 mt-4">
                    Proses pendaftaran online hanya membutuhkan waktu 10 menit
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </main>
  );
}
