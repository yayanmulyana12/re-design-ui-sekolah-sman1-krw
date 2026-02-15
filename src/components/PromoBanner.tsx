import { GraduationCap, ArrowRight } from 'lucide-react';
import { Button } from './ui/button';

export function PromoBanner() {
  return (
    <section className="py-8 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-white">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0">
              <GraduationCap className="w-7 h-7" />
            </div>
            <div>
              <h3 className="text-xl md:text-2xl">Daftar Sekarang PPDB 2024/2025</h3>
              <p className="text-sm md:text-base text-white/90">Raih kesempatan mendapatkan beasiswa prestasi hingga 100%</p>
            </div>
          </div>
          <Button className="bg-white text-blue-600 hover:bg-gray-100 shadow-lg whitespace-nowrap">
            Daftar Sekarang <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </div>
      </div>
    </section>
  );
}
