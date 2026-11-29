import { useEffect, useState, useRef, useCallback } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { HeroSection } from './components/HeroSection';
import { CountdownSection } from './components/CountdownSection';
import { VerseSection } from './components/VerseSection';
import { StorySection } from './components/StorySection';
import { GalleryCarouselSection } from './components/GalleryCarouselSection';
import { ActionCardsSection } from './components/ActionCardsSection';
import { LocationSection } from './components/LocationSection';
import { ScheduleModal } from './components/ScheduleModal';
import { GuestManualModal } from './components/GuestManualModal';
import { setupScrollAnimations } from './utils/animations';

export function App() {
  const [isScheduleOpen, setIsScheduleOpen] = useState(false);
  const [isManualOpen, setIsManualOpen] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isBlocked, setIsBlocked] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);
  const isUnlockedRef = useRef(false);

  const tryPlayAudio = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio || isUnlockedRef.current || userPaused) return;

    try {
      audio.muted = false;
      audio.volume = 1;
      await audio.play();
      if (!audio.paused && !audio.muted) {
        isUnlockedRef.current = true;
        setIsPlaying(true);
        setIsBlocked(false);
        return;
      }
    } catch {
      // Estratégia fallback 1: Iniciar mutado (permitido sem interação) e desmutar em seguida
      try {
        audio.muted = true;
        await audio.play();
        setTimeout(() => {
          if (!audio || isUnlockedRef.current || userPaused) return;
          audio.muted = false;
          audio.volume = 1;
          setTimeout(() => {
            if (!audio.paused && !audio.muted) {
              isUnlockedRef.current = true;
              setIsPlaying(true);
              setIsBlocked(false);
            } else {
              audio.muted = false;
              setIsBlocked(true);
            }
          }, 60);
        }, 100);
      } catch {
        audio.muted = false;
        setIsBlocked(true);
      }
    }
  }, [userPaused]);

  useEffect(() => {
    const cleanup = setupScrollAnimations();
    const audio = audioRef.current;

    // Tenta iniciar imediatamente
    tryPlayAudio();

    const handleCanPlay = () => {
      if (!isUnlockedRef.current) {
        tryPlayAudio();
      }
    };

    if (audio) {
      audio.addEventListener('canplay', handleCanPlay);
      audio.addEventListener('loadeddata', handleCanPlay);
    }

    // Eventos que destravam o áudio automaticamente na primeira micro-interação
    // (Sem { once: true }, para continuar tentando até que o navegador realmente libere o som)
    const unlockEvents = [
      'pointerdown',
      'pointerup',
      'mousedown',
      'mouseup',
      'touchstart',
      'touchend',
      'touchmove',
      'click',
      'keydown',
      'wheel',
      'scroll',
      'mousemove',
      'focus',
      'visibilitychange',
    ];

    const onInteraction = () => {
      if (isUnlockedRef.current) {
        removeListeners();
        return;
      }
      const el = audioRef.current;
      if (!el || userPaused) return;

      el.muted = false;
      el.volume = 1;
      const playPromise = el.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            if (!el.paused && !el.muted) {
              isUnlockedRef.current = true;
              setIsPlaying(true);
              setIsBlocked(false);
              removeListeners();
            }
          })
          .catch(() => {
            // Continua aguardando um evento válido de ativação do navegador
          });
      }
    };

    const removeListeners = () => {
      unlockEvents.forEach((evt) => {
        window.removeEventListener(evt, onInteraction, { capture: true });
        document.removeEventListener(evt, onInteraction, { capture: true });
      });
    };

    unlockEvents.forEach((evt) => {
      window.addEventListener(evt, onInteraction, { capture: true, passive: true });
      document.addEventListener(evt, onInteraction, { capture: true, passive: true });
    });

    // Polling leve enquanto ainda não destravou (captura ativação via iframe/tab/histórico)
    const retryInterval = window.setInterval(() => {
      if (isUnlockedRef.current || userPaused) {
        window.clearInterval(retryInterval);
        return;
      }
      onInteraction();
    }, 1000);

    return () => {
      if (cleanup) cleanup();
      window.clearInterval(retryInterval);
      if (audio) {
        audio.removeEventListener('canplay', handleCanPlay);
        audio.removeEventListener('loadeddata', handleCanPlay);
      }
      removeListeners();
    };
  }, [tryPlayAudio, userPaused]);

  const toggleAudio = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (!audio.paused && !audio.muted) {
      audio.pause();
      setUserPaused(true);
      setIsPlaying(false);
    } else {
      setUserPaused(false);
      audio.muted = false;
      audio.volume = 1;
      audio.play().then(() => {
        isUnlockedRef.current = true;
        setIsPlaying(true);
        setIsBlocked(false);
      }).catch(() => {});
    }
  };

  return (
    <div
      className="min-h-screen bg-[#e5e5e5] flex justify-center items-start"
      onPointerDownCapture={() => {
        if (!isUnlockedRef.current && !userPaused) {
          tryPlayAudio();
        }
      }}
      onTouchStartCapture={() => {
        if (!isUnlockedRef.current && !userPaused) {
          tryPlayAudio();
        }
      }}
    >
      {/* Iframe invisível com permissão de autoplay para ajudar a liberar a política de mídia do navegador */}
      <iframe
        src="data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA"
        allow="autoplay"
        title="autoplay-unlock"
        className="hidden w-0 h-0 border-0 pointer-events-none"
        onLoad={() => tryPlayAudio()}
      />

      {/* Background Audio */}
      <audio 
        ref={audioRef}
        src="/those eyes if hans zimmer composed it - (256 Kbps).mp3"
        loop
        autoPlay
        preload="auto"
        playsInline
        onPlay={() => {
          if (audioRef.current && !audioRef.current.muted) {
            isUnlockedRef.current = true;
            setIsPlaying(true);
            setIsBlocked(false);
          }
        }}
        onPause={() => {
          setIsPlaying(false);
        }}
      />

      {/* Botão flutuante discreto de controle de som / aviso caso o navegador bloqueie o autoplay inicial */}
      <button
        type="button"
        onClick={toggleAudio}
        aria-label={isPlaying ? 'Pausar música' : 'Tocar música'}
        className={`fixed bottom-5 right-5 z-40 flex items-center gap-2 rounded-full shadow-lg transition-all duration-300 backdrop-blur-md border ${
          isBlocked && !isPlaying
            ? 'bg-[#e7376f] text-white border-white/30 px-4 py-2.5 animate-bounce'
            : 'bg-white/85 text-[#e7376f] border-[#e7376f]/20 p-3 hover:bg-white'
        }`}
      >
        {isPlaying ? (
          <Volume2 className="w-5 h-5" />
        ) : (
          <>
            <VolumeX className="w-5 h-5" />
            {isBlocked && (
              <span className="font-outfit text-xs font-medium tracking-wide pr-1">
                Ativar Música
              </span>
            )}
          </>
        )}
      </button>

      <main className="w-full max-w-[430px] bg-white relative overflow-hidden flex flex-col shadow-2xl">
        {/* 1. HOME / HERO SECTION */}
        <HeroSection />

        {/* 2 & 3. CONTAGEM E VERSÍCULO (SESSÃO UNIFICADA COM FOTO DE FUNDO) */}
        <div className="relative flex flex-col justify-between min-h-[100dvh] w-full overflow-hidden bg-black">
          {/* Imagem original de fundo (mãos entrelaçadas) */}
          <img
            src="/assets/countdown-bg.jpg"
            alt="Alianças de Ícaro e Mariam"
            className="absolute inset-0 w-full h-full object-cover object-center select-none pointer-events-none"
          />

          {/* Degradê escuro no topo fazendo transição contínua com a Home */}
          <div className="absolute top-0 inset-x-0 h-[36%] bg-gradient-to-b from-black/90 via-black/35 to-transparent pointer-events-none" />
          {/* Degradê suave em laranja na base fazendo transição para a seção Nossa História */}
          <div className="absolute bottom-0 inset-x-0 h-[44%] bg-gradient-to-t from-[#c95205]/70 via-[#fd710b]/22 to-transparent pointer-events-none" />

          {/* Topo: Cronômetro */}
          <div className="relative z-10 flex-none">
            <CountdownSection />
          </div>

          {/* Espaço central livre destacando as mãos e alianças */}
          <div className="relative z-10 flex-1 min-h-[180px]" aria-hidden="true" />

          {/* Base: Monograma e Versículo */}
          <div className="relative z-10 flex-none">
            <VerseSection />
          </div>
        </div>

        {/* 4. NOSSA HISTORIA */}
        <StorySection />

        {/* 4.5. CARROSSEL DE FOTOS (PRÉ-WEDDING) */}
        <GalleryCarouselSection />

        {/* 5. INFORMAÇÕES (CARDS) */}
        <ActionCardsSection 
          onOpenManual={() => setIsManualOpen(true)}
          onOpenSchedule={() => setIsScheduleOpen(true)}
        />

        {/* 6. LOCAL / SAVE THE DATE / COMO CHEGAR */}
        <LocationSection />

        {/* FOOTER */}
        <footer className="w-full bg-[#f8f8f8] py-4 text-center">
          <p className="font-outfit text-xs text-gray-400 uppercase tracking-widest">
            Ícaro & Mariam © 2027
          </p>
        </footer>

      </main>

      {/* MODALS */}
      <ScheduleModal 
        isOpen={isScheduleOpen} 
        onClose={() => setIsScheduleOpen(false)} 
      />
      <GuestManualModal 
        isOpen={isManualOpen} 
        onClose={() => setIsManualOpen(false)} 
      />
    </div>
  );
}

export default App;
