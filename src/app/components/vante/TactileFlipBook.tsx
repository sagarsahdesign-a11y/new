import React, { useEffect, useMemo, useState } from 'react';
import TactileFlipBookCore from './TactileFlipBookCore';

export interface FlipBookPhoto {
  src: string;
  title: string;
  location: string;
}

interface TactileFlipBookProps {
  photos: FlipBookPhoto[];
}

export function TactileFlipBook({ photos }: TactileFlipBookProps) {
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 640 : false
  );

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(max-width: 639px)');
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  const { frontCover, pages, backCover } = useMemo(() => {
    if (!photos.length) {
      return { frontCover: undefined, pages: [], backCover: undefined };
    }

    const first = photos[0];
    const last = photos[photos.length - 1];
    const middle = photos.slice(2, -1);

    const front = {
      show: true,
      type: 'image' as const,
      image: { src: first.src, alt: `${first.title} — ${first.location}` },
      fit: 'cover' as const,
      background: '#F6F2EA',
      inside: photos[1]
        ? { src: photos[1].src, alt: `${photos[1].title} — ${photos[1].location}` }
        : undefined,
    };

    const innerPages = (middle.length > 0 ? middle : photos).map((p) => ({
      type: 'image' as const,
      image: { src: p.src, alt: `${p.title} — ${p.location}` },
      fit: 'cover' as const,
      background: '#F6F2EA',
    }));

    const back = {
      show: true,
      type: 'image' as const,
      image: { src: last.src, alt: `${last.title} — ${last.location}` },
      fit: 'cover' as const,
      background: '#F6F2EA',
    };

    return { frontCover: front, pages: innerPages, backCover: back };
  }, [photos]);

  return (
    <div className="max-w-[1440px] mx-auto px-2 sm:px-6 md:px-10">
      <div className="w-full h-[460px] sm:h-[600px] md:h-[700px] lg:h-[740px]">
        <TactileFlipBookCore
          label="Off-Screen Frames — Travel Photography Book"
          frontCover={frontCover}
          pages={pages}
          backCover={backCover}
          startPage={1}
          paper={{
            ratio: '0.75',
            color: '#F6F2EA',
            stiffness: 40,
            thickness: 35,
            cover: 'soft',
          }}
          motion={{
            turnDuration: 1.15,
            dragFollow: 65,
            hoverLift: true,
            autoplay: false,
            loop: true,
          }}
          light={{
            shadow: 55,
            angle: 122,
          }}
          navigation={{
            arrows: false,
            arrowColor: '#1C1A17',
            arrowBackground: 'rgba(255, 255, 255, 0.9)',
            arrowSize: 42,
            counter: true,
            counterColor: '#8A857C',
            keyboard: true,
            clickToTurn: true,
          }}
          layout={{
            spread: isMobile ? 'single' : 'auto',
            padding: isMobile ? 16 : 44,
            tilt: isMobile ? 8 : 12,
            background: 'rgba(0, 0, 0, 0)',
          }}
          style={{ width: '100%', height: '100%' }}
        />
      </div>
    </div>
  );
}
