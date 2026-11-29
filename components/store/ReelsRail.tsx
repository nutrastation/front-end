'use client';

import { useState, useRef, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  Play,
  Volume2,
  VolumeX,
  X,
  ChevronLeft,
  ChevronRight,
  ShoppingBag,
} from 'lucide-react';
import { UGC_REELS, UGCReel, PRODUCTS, Product } from '@/lib/seed-data';
import { useCartStore } from '@/lib/cart-store';
import { formatPKR } from '@/lib/format';

export function ReelsRail() {
  const [activeReelIndex, setActiveReelIndex] = useState<number | null>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [addedToast, setAddedToast] = useState(false);

  const railRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const audioRef = useRef<HTMLAudioElement>(null);
  const { addItem } = useCartStore();

  const activeReel: UGCReel | null =
    activeReelIndex !== null ? UGC_REELS[activeReelIndex] : null;

  const handleScroll = (direction: 'left' | 'right') => {
    if (!railRef.current) return;
    const scrollAmount = direction === 'left' ? -340 : 340;
    railRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
  };

  const getReelProduct = (slug?: string): Product | null => {
    if (!slug) return null;
    return PRODUCTS.find((p) => p.slug === slug) || null;
  };

  // Sync audio and video play state when active reel changes
  useEffect(() => {
    if (activeReelIndex !== null) {
      setIsPlaying(true);
      if (videoRef.current) {
        videoRef.current.currentTime = 0;
        videoRef.current.play().catch(() => {});
      }
      if (audioRef.current) {
        audioRef.current.currentTime = 0;
        if (!isMuted) {
          audioRef.current.play().catch(() => {});
        }
      }
    }
  }, [activeReelIndex, isMuted]);

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (videoRef.current.paused) {
      videoRef.current.play();
      if (!isMuted && audioRef.current) {
        audioRef.current.play().catch(() => {});
      }
      setIsPlaying(true);
    } else {
      videoRef.current.pause();
      if (audioRef.current) {
        audioRef.current.pause();
      }
      setIsPlaying(false);
    }
  };

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsMuted((prev) => {
      const nextMuted = !prev;
      if (audioRef.current) {
        audioRef.current.muted = nextMuted;
        if (!nextMuted && videoRef.current && !videoRef.current.paused) {
          audioRef.current.currentTime = videoRef.current.currentTime;
          audioRef.current.play().catch(() => {});
        }
      }
      return nextMuted;
    });
  };

  const handleTimeUpdate = () => {
    if (videoRef.current && audioRef.current && !isMuted) {
      const drift = Math.abs(
        videoRef.current.currentTime - audioRef.current.currentTime
      );
      if (drift > 0.25) {
        audioRef.current.currentTime = videoRef.current.currentTime;
      }
    }
  };

  const nextReel = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (activeReelIndex === null) return;
    setActiveReelIndex((prev) => ((prev ?? 0) + 1) % UGC_REELS.length);
  };

  const prevReel = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (activeReelIndex === null) return;
    setActiveReelIndex((prev) =>
      (prev ?? 0) === 0 ? UGC_REELS.length - 1 : (prev ?? 0) - 1
    );
  };

  const handleQuickAdd = (prod: Product, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const variant = prod.variants[0];
    addItem({
      id: prod.id,
      slug: prod.slug,
      name: prod.name,
      subtitle: prod.subtitle,
      variantId: variant.id,
      variantLabel: variant.label,
      unitPrice: variant.price,
      imageUrl: prod.imageUrl,
      isCombo: prod.isCombo,
    });
    setAddedToast(true);
    setTimeout(() => setAddedToast(false), 2000);
  };

  return (
    <section className="py-20 bg-[var(--ns-green-50)] border-y border-[var(--ns-green-100)]">
      <div className="ns-container">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <h2 className="text-[clamp(28px,2.6vw,38px)] font-black text-[var(--ns-ink)]">
              Real routines, real glow
            </h2>
            <p className="text-[17px] text-[var(--ns-muted)] mt-1">
              Watch authentic skincare and wellness rituals from @nutrastation.co
            </p>
          </div>

          {/* Action Links & Navigation Arrows */}
          <div className="flex items-center gap-3">
            <a
              href="https://www.instagram.com/nutrastation.co/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary !min-h-[46px] !px-4 text-[14px] flex items-center gap-2"
            >
              <svg className="w-4 h-4 text-[var(--ns-green)] fill-current" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
              </svg>
              <span>@nutrastation.co</span>
            </a>

            <div className="hidden sm:flex items-center gap-2">
              <button
                type="button"
                onClick={() => handleScroll('left')}
                className="slider-arrow-btn !w-[46px] !h-[46px]"
                aria-label="Scroll reels left"
              >
                <svg width="10" height="16" viewBox="0 0 11 18" fill="none">
                  <path d="M10 17L2 9.4L10 1.8" stroke="currentColor" strokeWidth="2.5" />
                </svg>
              </button>
              <button
                type="button"
                onClick={() => handleScroll('right')}
                className="slider-arrow-btn !w-[46px] !h-[46px]"
                aria-label="Scroll reels right"
              >
                <svg width="10" height="16" viewBox="0 0 11 18" fill="none">
                  <path d="M1 17L9 9.4L1 1.8" stroke="currentColor" strokeWidth="2.5" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Horizontal Snap Rail of 10 Official Reel Cards (NO text overlay) */}
        <div
          ref={railRef}
          className="flex items-center gap-5 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-none"
        >
          {UGC_REELS.map((reel, index) => (
            <button
              key={reel.id}
              type="button"
              onClick={() => setActiveReelIndex(index)}
              aria-label={`Play NutraStation reel ${index + 1}`}
              className="group relative w-[280px] sm:w-[320px] aspect-[9/16] shrink-0 rounded-[24px] border border-[var(--ns-line)] bg-white overflow-hidden snap-start shadow-xs flex items-center justify-center transition-all duration-300 hover:border-[var(--ns-green)] cursor-pointer text-left focus:outline-hidden focus:ring-2 focus:ring-[var(--ns-green)]"
            >
              {/* High-res authentic Reel cover image */}
              {reel.posterUrl && (
                <Image
                  src={reel.posterUrl}
                  alt={`NutraStation Reel ${index + 1}`}
                  fill
                  sizes="(max-width: 640px) 280px, 320px"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  priority={index < 3}
                />
              )}

              {/* Subtle hover overlay */}
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/15 transition-colors duration-300 pointer-events-none" />

              {/* Instagram icon badge top-right (NO text) */}
              <div className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/45 backdrop-blur-xs text-white flex items-center justify-center shadow-xs transition-transform duration-300 group-hover:scale-110 pointer-events-none">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
              </div>

              {/* Play Button Centre (NO text) */}
              <div className="w-14 h-14 rounded-full bg-white/90 group-hover:bg-[var(--ns-green)] text-[var(--ns-green)] group-hover:text-white flex items-center justify-center transition-all shadow-md group-hover:scale-110 pointer-events-none">
                <Play className="w-6 h-6 fill-current stroke-none ml-1" />
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* In-Website Interactive Reel Player Modal */}
      {activeReel && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Reel video player"
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/85 backdrop-blur-md animate-in fade-in duration-200"
          onClick={() => setActiveReelIndex(null)}
        >
          {/* Previous Reel Navigation Button (Desktop) */}
          <button
            type="button"
            onClick={prevReel}
            className="hidden sm:flex absolute left-4 md:left-8 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full bg-white/20 hover:bg-white/40 text-white backdrop-blur-xs items-center justify-center transition-transform active:scale-90"
            aria-label="Previous reel"
          >
            <ChevronLeft className="w-6 h-6 stroke-[2.5]" />
          </button>

          {/* Next Reel Navigation Button (Desktop) */}
          <button
            type="button"
            onClick={nextReel}
            className="hidden sm:flex absolute right-4 md:right-8 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full bg-white/20 hover:bg-white/40 text-white backdrop-blur-xs items-center justify-center transition-transform active:scale-90"
            aria-label="Next reel"
          >
            <ChevronRight className="w-6 h-6 stroke-[2.5]" />
          </button>

          {/* Vertical Reel Video Card */}
          <div
            className="relative w-full max-w-[390px] h-[82vh] max-h-[720px] rounded-[28px] overflow-hidden bg-black shadow-2xl flex flex-col justify-between"
            onClick={(e) => e.stopPropagation()}
          >
            {/* The HTML5 Video Element */}
            {activeReel.videoUrl && (
              <video
                ref={videoRef}
                src={activeReel.videoUrl}
                poster={activeReel.posterUrl}
                playsInline
                autoPlay
                loop
                muted={true}
                onTimeUpdate={handleTimeUpdate}
                onClick={togglePlay}
                className="absolute inset-0 w-full h-full object-cover cursor-pointer"
              />
            )}

            {/* Synchronized Audio Track */}
            {activeReel.audioUrl && (
              <audio
                ref={audioRef}
                src={activeReel.audioUrl}
                loop
                autoPlay
                muted={isMuted}
              />
            )}

            {/* Top Bar Controls */}
            <div className="relative z-10 p-4 flex items-center justify-between pointer-events-none">
              {/* Sound Toggle Button */}
              <button
                type="button"
                onClick={toggleMute}
                className="w-10 h-10 rounded-full bg-black/50 hover:bg-black/75 text-white backdrop-blur-xs flex items-center justify-center transition-all active:scale-90 pointer-events-auto shadow-xs"
                aria-label={isMuted ? 'Unmute' : 'Mute'}
              >
                {isMuted ? (
                  <VolumeX className="w-5 h-5" />
                ) : (
                  <Volume2 className="w-5 h-5 text-[var(--ns-green)]" />
                )}
              </button>

              {/* Close Button */}
              <button
                type="button"
                onClick={() => setActiveReelIndex(null)}
                className="w-10 h-10 rounded-full bg-black/50 hover:bg-black/75 text-white backdrop-blur-xs flex items-center justify-center transition-all active:scale-90 pointer-events-auto shadow-xs"
                aria-label="Close reel player"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Center Play/Pause Indicator (shown when paused) */}
            {!isPlaying && (
              <div
                onClick={togglePlay}
                className="absolute inset-0 z-10 flex items-center justify-center cursor-pointer bg-black/25"
              >
                <div className="w-16 h-16 rounded-full bg-white/90 text-[var(--ns-green)] flex items-center justify-center shadow-xl animate-in zoom-in-75 duration-150">
                  <Play className="w-8 h-8 fill-current ml-1" />
                </div>
              </div>
            )}

            {/* Bottom Bar: Product Quick Card + Instagram Link */}
            <div className="relative z-10 p-4 bg-gradient-to-t from-black/90 via-black/50 to-transparent flex flex-col gap-3">
              {/* Added to cart toast */}
              {addedToast && (
                <div className="mx-auto px-4 py-1.5 rounded-full bg-[var(--ns-green)] text-white text-[12px] font-semibold shadow-md animate-in slide-in-from-bottom duration-200">
                  Added to cart!
                </div>
              )}

              {/* Featured Product Pill */}
              {(() => {
                const prod = getReelProduct(activeReel.productSlug);
                if (!prod) return null;
                const defaultVariant = prod.variants[0];

                return (
                  <div className="bg-white/95 backdrop-blur-md rounded-[18px] p-2.5 flex items-center justify-between gap-3 shadow-lg">
                    <Link
                      href={`/products/${prod.slug}`}
                      className="flex items-center gap-2.5 min-w-0 flex-1 hover:opacity-85 transition-opacity"
                    >
                      <div className="relative w-11 h-11 rounded-[10px] overflow-hidden bg-white border border-[var(--ns-line)] shrink-0">
                        <Image
                          src={prod.imageUrl}
                          alt={prod.name}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div className="min-w-0">
                        <p className="text-[13.5px] font-bold text-[var(--ns-ink)] truncate leading-tight">
                          {prod.name}
                        </p>
                        <p className="text-[12px] font-semibold text-[var(--ns-green)] mt-0.5">
                          {formatPKR(defaultVariant.price)}
                        </p>
                      </div>
                    </Link>

                    <button
                      type="button"
                      onClick={(e) => handleQuickAdd(prod, e)}
                      className="h-9 px-3.5 rounded-full bg-[var(--ns-green)] hover:bg-[var(--ns-green-hover)] text-white text-[12.5px] font-semibold flex items-center gap-1.5 shrink-0 shadow-xs active:scale-95 transition-all"
                    >
                      <ShoppingBag className="w-3.5 h-3.5" />
                      <span>Add</span>
                    </button>
                  </div>
                );
              })()}

              {/* External Link fallback */}
              <div className="flex items-center justify-between text-white/70 text-[11.5px] px-1">
                <span>Playing on NutraStation</span>
                <a
                  href={activeReel.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white underline transition-colors flex items-center gap-1"
                >
                  <span>View on Instagram</span>
                  <svg className="w-3 h-3 fill-current" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
