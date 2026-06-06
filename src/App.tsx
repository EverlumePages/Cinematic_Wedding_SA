import { Swiper, SwiperSlide } from 'swiper/react';
import { Mousewheel, Pagination, Keyboard } from 'swiper/modules';
import { CinematicVeil, FloatingParticles } from './components/AmbientEffects';
import { SceneHero } from './components/SceneHero';
import { SceneCouple } from './components/SceneCouple';
import { SceneDetails } from './components/SceneDetails';

import 'swiper/css';
import 'swiper/css/pagination';

function App() {
  return (
    <div className="relative w-full h-screen bg-background">
      {/* Global Ambient Effects */}
      <CinematicVeil />
      <FloatingParticles />

      {/* Main Fullscreen Experience Engine */}
      <Swiper
        direction="horizontal"
        slidesPerView={1}
        spaceBetween={0}
        mousewheel={{
          forceToAxis: true,
          sensitivity: 1,
          thresholdDelta: 20
        }}
        keyboard={{
          enabled: true,
        }}
        speed={1200} // Slow, luxurious snapping transition
        modules={[Mousewheel, Pagination, Keyboard]}
        pagination={{ 
          clickable: true,
          dynamicBullets: false,
        }}
        className="w-full h-full z-10"
      >
        <SwiperSlide>
          {({ isActive }) => <SceneHero isActive={isActive} />}
        </SwiperSlide>
        
        <SwiperSlide>
          {({ isActive }) => <SceneCouple isActive={isActive} />}
        </SwiperSlide>

        <SwiperSlide>
          {({ isActive }) => <SceneDetails isActive={isActive} />}
        </SwiperSlide>
        
        {/* Empty final slide to act as a soft fade out/end buffer */}
        <SwiperSlide>
          {({ isActive }) => (
            <div className={`w-full h-screen flex flex-col items-center justify-center transition-opacity duration-1000 ${isActive ? 'opacity-100' : 'opacity-0'}`}>
              <p className="font-decorative text-5xl text-secondary mb-4">We await your presence</p>
              <button className="px-10 py-4 border border-secondary text-secondary font-label text-xs tracking-widest hover:bg-secondary hover:text-white transition-all duration-500 rounded-sm">
                RSVP NOW
              </button>
            </div>
          )}
        </SwiperSlide>
      </Swiper>
    </div>
  );
}

export default App;
