import { HeroSlider } from '../components/HeroSlider';
import { IconMenu } from '../components/IconMenu';
import { News } from '../components/News';
import { Achievements } from '../components/Achievements';
import { PromoBanner } from '../components/PromoBanner';
import { Agenda } from '../components/Agenda';
import { Extracurricular } from '../components/Extracurricular';
import { Facilities } from '../components/Facilities';
import { Teachers } from '../components/Teachers';
import { PhotoGallery } from '../components/PhotoGallery';
import { VideoGallery } from '../components/VideoGallery';

export function HomePage() {
  return (
    <main>
      <div id="beranda">
        <HeroSlider />
      </div>
      <div id="profil">
        <IconMenu />
      </div>
      <div id="berita">
        <News />
      </div>
      <div id="prestasi">
        <Achievements />
      </div>
      <PromoBanner />
      <div id="agenda">
        <Agenda />
      </div>
      <div id="ekstrakurikuler">
        <Extracurricular />
      </div>
      <div id="fasilitas">
        <Facilities />
      </div>
      <div id="guru">
        <Teachers />
      </div>
      <div id="galeri">
        <PhotoGallery />
        <VideoGallery />
      </div>
    </main>
  );
}
