import React, { useEffect, useMemo, useState } from 'react';
import ReactDOM from 'react-dom';

export interface MasonryImageItem {
  src: string;
  alt?: string;
}

interface MasonryGalleryProps {
  images: MasonryImageItem[];
  columns?: number;
  gap?: number;
  zoomScale?: number;
  tiltIntensity?: number;
  overlayColor?: string;
  overlayOpacity?: number;
  lightboxEnabled?: boolean;
}

function distributeToColumns<T>(items: T[], n: number): T[][] {
  const cols: T[][] = Array.from({ length: n }, () => []);
  items.forEach((item, i) => cols[i % n].push(item));
  return cols;
}

function LightboxPortal({
  images,
  index,
  onClose,
  onPrev,
  onNext,
}: {
  images: MasonryImageItem[];
  index: number;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}) {
  const el = useMemo(() => document.createElement('div'), []);

  useEffect(() => {
    document.body.appendChild(el);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.removeChild(el);
      document.body.style.overflow = prevOverflow;
    };
  }, [el]);

  return ReactDOM.createPortal(
    <>
      <div
        onClick={onClose}
        className="fixed inset-0 z-[2147483640] flex items-center justify-center bg-black/85 backdrop-blur-md p-4"
      >
        <img
          src={images[index].src}
          alt={images[index].alt ?? `Photo ${index + 1}`}
          className="max-w-[min(88vw,1400px)] max-h-[86vh] w-auto h-auto rounded-[10px] pointer-events-none block select-none"
        />
      </div>

      <button
        type="button"
        aria-label="Previous image"
        onClick={(e) => {
          e.stopPropagation();
          onPrev();
        }}
        className="fixed left-2 sm:left-4 top-1/2 -translate-y-1/2 z-[2147483647] min-w-[44px] min-h-[44px] bg-transparent border-none text-white text-[48px] sm:text-[60px] leading-none cursor-pointer px-3 py-4 hover:opacity-75 transition-opacity"
      >
        ‹
      </button>

      <button
        type="button"
        aria-label="Next image"
        onClick={(e) => {
          e.stopPropagation();
          onNext();
        }}
        className="fixed right-2 sm:right-4 top-1/2 -translate-y-1/2 z-[2147483647] min-w-[44px] min-h-[44px] bg-transparent border-none text-white text-[48px] sm:text-[60px] leading-none cursor-pointer px-3 py-4 hover:opacity-75 transition-opacity"
      >
        ›
      </button>

      <button
        type="button"
        aria-label="Close lightbox"
        onClick={(e) => {
          e.stopPropagation();
          onClose();
        }}
        className="fixed top-4 right-4 z-[2147483647] min-w-[44px] min-h-[44px] bg-transparent border-none text-white text-[34px] leading-none cursor-pointer p-2 hover:opacity-75 transition-opacity"
      >
        ×
      </button>
    </>,
    el
  );
}

export function MasonryGallery({
  images,
  columns = 3,
  gap = 14,
  zoomScale = 1.04,
  tiltIntensity = 4,
  overlayColor = '#141414',
  overlayOpacity = 0.14,
  lightboxEnabled = true,
}: MasonryGalleryProps) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [hoverIndex, setHoverIndex] = useState<number | null>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [currentColumns, setCurrentColumns] = useState(columns);
  const [supportsHover, setSupportsHover] = useState(true);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    const update = () => setSupportsHover(mq.matches);
    update();
    mq.addEventListener?.('change', update);
    return () => mq.removeEventListener?.('change', update);
  }, []);

  useEffect(() => {
    function handleResize() {
      const width = window.innerWidth;
      if (width < 480) setCurrentColumns(1);
      else if (width < 768) setCurrentColumns(Math.min(2, columns));
      else if (width < 1024) setCurrentColumns(Math.min(3, columns));
      else setCurrentColumns(columns);
    }
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [columns]);

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (lightboxIndex === null) return;
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((lightboxIndex - 1 + images.length) % images.length);
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((lightboxIndex + 1) % images.length);
      } else if (e.key === 'Escape') {
        setLightboxIndex(null);
      }
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, images.length]);

  const handleMouseMove = (
    e: React.MouseEvent<HTMLDivElement>,
    globalIndex: number
  ) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setTilt({ x: x * tiltIntensity, y: -y * tiltIntensity });
    setHoverIndex(globalIndex);
  };

  const columnArrays = useMemo(
    () => distributeToColumns(images, currentColumns),
    [images, currentColumns]
  );

  return (
    <div style={{ display: 'flex', gap, alignItems: 'flex-start' }}>
      {columnArrays.map((col, colIndex) => (
        <div
          key={colIndex}
          style={{
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            gap,
          }}
        >
          {col.map((image, rowIndex) => {
            const globalIndex = rowIndex * currentColumns + colIndex;
            const isHovered = supportsHover && hoverIndex === globalIndex;
            return (
              <div
                key={`${image.src}-${rowIndex}`}
                onMouseEnter={(e) => supportsHover && handleMouseMove(e, globalIndex)}
                onMouseMove={(e) => supportsHover && handleMouseMove(e, globalIndex)}
                onMouseLeave={() => {
                  setHoverIndex(null);
                  setTilt({ x: 0, y: 0 });
                }}
                onClick={() => {
                  if (lightboxEnabled) setLightboxIndex(globalIndex);
                }}
                style={{
                  borderRadius: 12,
                  overflow: 'hidden',
                  cursor: lightboxEnabled ? 'pointer' : 'default',
                  border: '1px solid var(--line)',
                  background: 'var(--surface-2)',
                }}
              >
                <div className="relative">
                  <img
                    src={image.src}
                    alt={image.alt ?? `Travel photo ${globalIndex + 1}`}
                    loading="lazy"
                    decoding="async"
                    draggable={false}
                    style={{
                      width: '100%',
                      display: 'block',
                      transition: 'transform 0.18s ease',
                      transform: isHovered
                        ? `scale(${zoomScale}) rotateX(${tilt.y}deg) rotateY(${tilt.x}deg)`
                        : 'scale(1)',
                    }}
                  />
                  <div
                    style={{
                      position: 'absolute',
                      inset: 0,
                      backgroundColor: overlayColor,
                      opacity: isHovered ? overlayOpacity : 0,
                      transition: 'opacity 0.18s ease',
                      pointerEvents: 'none',
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      ))}

      {lightboxEnabled && lightboxIndex !== null && (
        <LightboxPortal
          images={images}
          index={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onPrev={() =>
            setLightboxIndex((lightboxIndex - 1 + images.length) % images.length)
          }
          onNext={() => setLightboxIndex((lightboxIndex + 1) % images.length)}
        />
      )}
    </div>
  );
}
