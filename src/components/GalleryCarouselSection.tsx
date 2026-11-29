import React, { useState, useEffect, useRef, useCallback } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface GalleryPhoto {
  src: string;
  alt: string;
  position: string;
}

const photos: GalleryPhoto[] = [
  {
    src: '/assets/gallery-1.jpg',
    alt: 'Ícaro e Mariam sorrindo juntos',
    position: 'object-center',
  },
  {
    src: '/assets/gallery-2.jpg',
    alt: 'Ícaro e Mariam em momento de carinho',
    position: 'object-center',
  },
  {
    src: '/assets/gallery-3.jpg',
    alt: 'Ícaro e Mariam caminhando de mãos dadas na praia',
    position: 'object-[center_35%]',
  },
  {
    src: '/assets/gallery-4.jpg',
    alt: 'Ícaro e Mariam de braços dados na praia',
    position: 'object-[center_30%]',
  },
  {
    src: '/assets/gallery-5.jpg',
    alt: 'Ícaro e Mariam dançando na praia',
    position: 'object-[center_35%]',
  },
  {
    src: '/assets/gallery-6.jpg',
    alt: 'Ícaro e Mariam abraçados na beira do mar',
    position: 'object-[center_55%]',
  },
  {
    src: '/assets/gallery-7.jpg',
    alt: 'Ícaro e Mariam sentados de frente para o mar em preto e branco',
    position: 'object-[center_55%]',
  },
  {
    src: '/assets/gallery-8.jpg',
    alt: 'Ícaro e Mariam sorrindo olhando um para o outro',
    position: 'object-center',
  },
  {
    src: '/assets/gallery-9.jpg',
    alt: 'Ícaro e Mariam apoiados no barco na praia',
    position: 'object-[center_60%]',
  },
  {
    src: '/assets/gallery-10.jpg',
    alt: 'Ícaro e Mariam abraçados na lagoa',
    position: 'object-[center_45%]',
  },
  {
    src: '/assets/gallery-11.jpg',
    alt: 'Ícaro e Mariam sentados na água da lagoa',
    position: 'object-[center_52%]',
  },
  {
    src: '/assets/gallery-12.jpg',
    alt: 'Ícaro e Mariam sorrindo na beira da água',
    position: 'object-[center_55%]',
  },
  {
    src: '/assets/gallery-13.jpg',
    alt: 'Ícaro e Mariam abraçados na trilha',
    position: 'object-[center_30%]',
  },
  {
    src: '/assets/gallery-14.jpg',
    alt: 'Ícaro e Mariam dançando entre as árvores',
    position: 'object-[center_72%]',
  },
  {
    src: '/assets/gallery-15.jpg',
    alt: 'Ícaro e Mariam caminhando de mãos dadas no campo',
    position: 'object-[center_42%]',
  },
  {
    src: '/assets/gallery-16.jpg',
    alt: 'Ícaro e Mariam no campo verde',
    position: 'object-[center_68%]',
  },
  {
    src: '/assets/gallery-17.jpg',
    alt: 'Ícaro beijando a mão de Mariam no gramado',
    position: 'object-[center_50%]',
  },
  {
    src: '/assets/gallery-18.jpg',
    alt: 'Ícaro e Mariam fazendo piquenique juntos',
    position: 'object-[center_58%]',
  },
  {
    src: '/assets/gallery-19.jpg',
    alt: 'Ícaro e Mariam em momento descontraído no piquenique',
    position: 'object-[center_55%]',
  },
  {
    src: '/assets/gallery-20.jpg',
    alt: 'Ícaro e Mariam dançando no campo',
    position: 'object-[center_40%]',
  },
];

export const GalleryCarouselSection: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartXRef = useRef<number | null>(null);
  const touchDeltaXRef = useRef<number>(0);

  const goToNext = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % photos.length);
  }, []);

  const goToPrev = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + photos.length) % photos.length);
  }, []);

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(goToNext, 4200);
    return () => window.clearInterval(timer);
  }, [isPaused, goToNext]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartXRef.current = e.touches[0].clientX;
    touchDeltaXRef.current = 0;
    setIsPaused(true);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (touchStartXRef.current === null) return;
    touchDeltaXRef.current = e.touches[0].clientX - touchStartXRef.current;
  };

  const handleTouchEnd = () => {
    if (touchStartXRef.current !== null) {
      if (touchDeltaXRef.current < -40) {
        goToNext();
      } else if (touchDeltaXRef.current > 40) {
        goToPrev();
      }
    }
    touchStartXRef.current = null;
    touchDeltaXRef.current = 0;
    setIsPaused(false);
  };

  return (
    <section
      id="galeria"
      className="relative w-full bg-[#fcfaf8] py-12 px-5 flex flex-col items-center justify-center overflow-hidden"
    >
      {/* Container com Moldura Editorial */}
      <div
        className="relative w-full max-w-[384px] p-3.5 pb-5 bg-white rounded-[28px] shadow-[0_18px_42px_rgba(0,0,0,0.11)] border border-[#e7376f]/25"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        {/* Detalhe interno delicado da moldura nos 4 cantos */}
        <span className="pointer-events-none absolute top-2 left-2 w-4 h-4 border-t-[1.5px] border-l-[1.5px] border-[#e7376f]/45 rounded-tl-xl" aria-hidden="true" />
        <span className="pointer-events-none absolute top-2 right-2 w-4 h-4 border-t-[1.5px] border-r-[1.5px] border-[#e7376f]/45 rounded-tr-xl" aria-hidden="true" />
        <span className="pointer-events-none absolute bottom-2 left-2 w-4 h-4 border-b-[1.5px] border-l-[1.5px] border-[#e7376f]/45 rounded-bl-xl" aria-hidden="true" />
        <span className="pointer-events-none absolute bottom-2 right-2 w-4 h-4 border-b-[1.5px] border-r-[1.5px] border-[#e7376f]/45 rounded-br-xl" aria-hidden="true" />

        <div className="relative w-full aspect-[4/5] rounded-[20px] overflow-hidden ring-1 ring-[#e7376f]/15 bg-gray-100">
          {/* Trilho deslizante */}
          <div
            className="flex w-full h-full transition-transform duration-700 ease-out"
            style={{ transform: `translateX(-${currentIndex * 100}%)` }}
          >
            {photos.map((photo, index) => (
              <div key={index} className="w-full h-full shrink-0 relative">
                <img
                  src={photo.src}
                  alt={photo.alt}
                  loading={index === 0 ? 'eager' : 'lazy'}
                  draggable={false}
                  className={`w-full h-full object-cover ${photo.position} select-none`}
                />
              </div>
            ))}
          </div>

          {/* Botão Anterior */}
          <button
            type="button"
            onClick={goToPrev}
            aria-label="Foto anterior"
            className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/80 hover:bg-white text-[#e7376f] shadow-md backdrop-blur-sm flex items-center justify-center transition-all active:scale-90"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          {/* Botão Próxima */}
          <button
            type="button"
            onClick={goToNext}
            aria-label="Próxima foto"
            className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/80 hover:bg-white text-[#e7376f] shadow-md backdrop-blur-sm flex items-center justify-center transition-all active:scale-90"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Indicadores (bolinhas compactas integradas na base da moldura) */}
        <div className="flex items-center justify-center flex-wrap gap-1.5 mt-4 px-2">
          {photos.map((_, index) => {
            const isActive = index === currentIndex;
            return (
              <button
                key={index}
                type="button"
                onClick={() => setCurrentIndex(index)}
                aria-label={`Ir para foto ${index + 1}`}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  isActive
                    ? 'w-5 bg-[#e7376f]'
                    : 'w-1.5 bg-[#e7376f]/25 hover:bg-[#e7376f]/50'
                }`}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
};
