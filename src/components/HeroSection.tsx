import React, { useEffect, useRef } from 'react';

export const HeroSection: React.FC = () => {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.defaultMuted = true;
    video.muted = true;
    video.volume = 0;

    video.play().catch(() => {
      // Fallback caso o navegador aguarde o carregamento do buffer
    });
  }, []);

  return (
    <section 
      id="home"
      className="relative w-full h-[932px] max-h-[100vh] flex flex-col items-center justify-center overflow-hidden bg-black"
    >
      <div className="absolute inset-0 w-full h-full">
        <video
          ref={videoRef}
          src="/assets/1128.mp4"
          poster="/assets/hero.jpg"
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          disablePictureInPicture
          onLoadedMetadata={(e) => {
            e.currentTarget.muted = true;
            e.currentTarget.volume = 0;
          }}
          onVolumeChange={(e) => {
            if (!e.currentTarget.muted || e.currentTarget.volume > 0) {
              e.currentTarget.muted = true;
              e.currentTarget.volume = 0;
            }
          }}
          className="w-full h-full object-cover object-center"
        />
      </div>

      {/* Gradiente escuro na base para leitura do título e transição suave para a próxima seção */}
      <div className="absolute bottom-0 inset-x-0 h-[44%] bg-gradient-to-t from-black/90 via-black/35 to-transparent pointer-events-none" />

      {/* Título e data posicionados na parte inferior */}
      <div className="absolute bottom-10 inset-x-0 z-10 flex flex-col items-center">
        <div className="relative w-[267px] h-[148px] mb-2">
          <div className="absolute left-[133.5px] top-[74px] -translate-x-1/2 -translate-y-1/2 flex flex-col font-monsieur justify-center leading-[0] text-[68px] text-center text-white whitespace-nowrap drop-shadow-[0_2px_10px_rgba(0,0,0,0.35)]">
            <p className="leading-[1.05] mb-0 whitespace-pre">{`Ícaro       `}</p>
            <p className="leading-[1.05] whitespace-pre">{` Mariam `}</p>
          </div>
          
          <div className="absolute left-[204px] top-[62px] -translate-x-1/2 -translate-y-1/2 flex flex-col font-monsieur justify-center leading-[0] text-[80px] text-center text-white whitespace-nowrap drop-shadow-[0_2px_10px_rgba(0,0,0,0.35)]">
            <p className="leading-none">{`&`}</p>
          </div>
        </div>

        <div className="flex flex-col font-libre-caslon justify-center text-[22px] sm:text-[24px] text-center text-white w-full max-w-[430px] drop-shadow-[0_2px_8px_rgba(0,0,0,0.35)]">
          <p className="leading-[1.15]">06 de Março de 2027</p>
        </div>
      </div>
    </section>
  );
};
