import React, { useState, useEffect } from 'react';
import {
  X,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  User,
  Layers,
  Calendar,
  ExternalLink,
  Image as ImageIcon,
  ShieldAlert,
  Film,
  Play,
} from 'lucide-react';

export const LightboxModal = ({ design, onClose, onNext, onPrev, hasNext, hasPrev }) => {
  if (!design) return null;

  // Gather all available image angles (minimum 5 showcase images supported)
  const allImages = (design.images && design.images.length > 0)
    ? design.images
    : (design.imageUrl ? [design.imageUrl] : []);

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [viewMode, setViewMode] = useState('image'); // 'image' | 'video'
  const [showCopyNotice, setShowCopyNotice] = useState(false);

  // Reset active image & view on design change
  useEffect(() => {
    setActiveImageIndex(0);
    setViewMode('image');
  }, [design?._id]);

  // Keyboard navigation & anti-screenshot / print-screen mitigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      // Intercept PrintScreen key
      if (e.key === 'PrintScreen') {
        setShowCopyNotice(true);
        setTimeout(() => setShowCopyNotice(false), 2500);
      } else if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight') {
        if (activeImageIndex < allImages.length - 1) {
          setActiveImageIndex((prev) => prev + 1);
        } else if (onNext && hasNext) {
          onNext();
        }
      } else if (e.key === 'ArrowLeft') {
        if (activeImageIndex > 0) {
          setActiveImageIndex((prev) => prev - 1);
        } else if (onPrev && hasPrev) {
          onPrev();
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose, onNext, onPrev, hasNext, hasPrev, activeImageIndex, allImages.length]);

  const categoryLabels = {
    'bus-exterior': 'Exterior Bus Body Design',
    '3d-bus': 'Exterior Bus Body Design',
    'digital-name-board': 'Digital LED Name Board',
  };

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  const handleContextMenu = (e) => {
    e.preventDefault();
    setShowCopyNotice(true);
    setTimeout(() => setShowCopyNotice(false), 2500);
  };

  const currentActiveImage = allImages[activeImageIndex] || design.imageUrl;

  return (
    <div
      onClick={handleBackdropClick}
      onContextMenu={handleContextMenu}
      className="fixed inset-0 z-50 bg-black/95 backdrop-blur-xl flex items-center justify-center p-4 sm:p-6 overflow-y-auto cursor-pointer select-none"
      role="dialog"
      aria-modal="true"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-6xl rounded-3xl bg-neutral-950 border border-[#E10600]/40 shadow-[0_0_50px_rgba(225,6,0,0.35)] overflow-hidden my-8 cursor-default select-none"
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-5 right-5 z-40 w-10 h-10 rounded-full bg-black/80 border border-neutral-700 text-neutral-300 hover:text-white hover:border-[#E10600] hover:bg-[#E10600] transition-all flex items-center justify-center cursor-pointer shadow-lg"
          aria-label="Close details"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Left: High-Res Image Container with multi-angle thumbnails & anti-download protection */}
          <div className="lg:col-span-7 bg-black flex flex-col justify-between p-4 sm:p-6 border-b lg:border-b-0 lg:border-r border-neutral-900 select-none">
            {/* View Mode Switcher (if video is available) */}
            {design.videoUrl && (
              <div className="flex items-center gap-2 mb-3">
                <button
                  type="button"
                  onClick={() => setViewMode('image')}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 transition-all cursor-pointer ${
                    viewMode === 'image'
                      ? 'bg-[#E10600] text-white shadow-[0_0_12px_#E10600]'
                      : 'bg-neutral-900 text-neutral-400 hover:text-white border border-neutral-800'
                  }`}
                >
                  <ImageIcon className="w-3.5 h-3.5" />
                  <span>Photo Angles ({allImages.length})</span>
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('video')}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 transition-all cursor-pointer ${
                    viewMode === 'video'
                      ? 'bg-[#E10600] text-white shadow-[0_0_12px_#E10600]'
                      : 'bg-neutral-900 text-neutral-400 hover:text-white border border-neutral-800'
                  }`}
                >
                  <Film className="w-3.5 h-3.5" />
                  <span>360° Walkaround Video</span>
                </button>
              </div>
            )}

            {/* Main Active Media View (Image or Video) */}
            <div
              onContextMenu={handleContextMenu}
              className="relative aspect-[16/10] sm:aspect-[16/11] w-full rounded-2xl overflow-hidden bg-neutral-950 flex items-center justify-center group select-none"
            >
              {viewMode === 'video' && design.videoUrl ? (
                <div className="relative w-full h-full flex items-center justify-center bg-black">
                  <video
                    src={design.videoUrl}
                    controls
                    autoPlay
                    loop
                    controlsList="nodownload"
                    onContextMenu={handleContextMenu}
                    className="w-full h-full object-contain"
                  />
                  {/* Automatic Signature Watermark */}
                  <div className="absolute inset-0 pointer-events-none flex items-center justify-center opacity-25 select-none">
                    <div className="rotate-[-22deg] text-center select-none">
                      <span className="font-heading font-black text-3xl sm:text-4xl text-white tracking-[0.25em] drop-shadow-[0_4px_12px_rgba(0,0,0,0.95)] block">
                        WH DESIGNS
                      </span>
                      <span className="text-xs font-bold uppercase tracking-[0.35em] text-[#E10600] block mt-1 drop-shadow-md">
                        WORK HITS DIFFERENT • COPYRIGHT PROTECTED
                      </span>
                    </div>
                  </div>
                </div>
              ) : (
                <>
                  <img
                    src={currentActiveImage}
                    alt={`${design.title} - View ${activeImageIndex + 1}`}
                    draggable="false"
                    onContextMenu={(e) => e.preventDefault()}
                    className="w-full h-full object-cover object-center transition-all duration-300 pointer-events-none select-none"
                  />

                  {/* Invisible Shield Layer: Prevents saving / dragging image */}
                  <div
                    onContextMenu={handleContextMenu}
                    className="absolute inset-0 z-10 bg-transparent select-none cursor-default"
                  ></div>

                  {/* Automatic Signature Watermark */}
                  <div className="absolute inset-0 z-10 pointer-events-none flex items-center justify-center opacity-30 select-none">
                    <div className="rotate-[-22deg] text-center select-none">
                      <span className="font-heading font-black text-3xl sm:text-4xl text-white tracking-[0.25em] drop-shadow-[0_4px_12px_rgba(0,0,0,0.95)] block">
                        WH DESIGNS
                      </span>
                      <span className="text-xs font-bold uppercase tracking-[0.35em] text-[#E10600] block mt-1 drop-shadow-md">
                        WORK HITS DIFFERENT • COPYRIGHT PROTECTED
                      </span>
                    </div>
                  </div>

                  {/* Watermark Pattern Repeated Micro-Marks */}
                  <div className="absolute top-4 right-4 z-10 pointer-events-none opacity-40 text-[9px] uppercase font-mono tracking-widest text-neutral-400">
                    WH-STUDIO // COPYRIGHT
                  </div>
                </>
              )}

              {/* Anti-Theft Toast */}
              {showCopyNotice && (
                <div className="absolute inset-0 z-30 bg-black/95 backdrop-blur-md flex flex-col items-center justify-center p-6 text-center animate-fadeIn">
                  <ShieldAlert className="w-10 h-10 text-[#E10600] mb-3 animate-bounce" />
                  <span className="text-sm font-black uppercase tracking-wider text-white">
                    Intellectual Property Protection Active
                  </span>
                  <p className="text-xs text-neutral-400 mt-2 max-w-sm leading-relaxed">
                    Image download, extraction, and direct right-clicking are restricted for WH Designs automotive wraps. Contact Ayush & Anoop for licensed print vectors.
                  </p>
                </div>
              )}

              {/* Angle Counter Tag */}
              {allImages.length > 1 && (
                <div className="absolute bottom-4 left-4 z-20 px-3 py-1 rounded-full bg-black/80 backdrop-blur-md border border-neutral-700 text-[11px] font-bold text-white flex items-center gap-1.5 shadow-lg pointer-events-none">
                  <ImageIcon className="w-3.5 h-3.5 text-[#E10600]" />
                  <span>Perspective {activeImageIndex + 1} of {allImages.length}</span>
                </div>
              )}

              {/* Previous Image View in Series */}
              {activeImageIndex > 0 ? (
                <button
                  type="button"
                  onClick={() => setActiveImageIndex((prev) => prev - 1)}
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/80 border border-neutral-700 hover:border-[#E10600] text-white flex items-center justify-center transition-all cursor-pointer shadow-lg hover:scale-110 z-20"
                  aria-label="Previous view angle"
                >
                  <ChevronLeft className="w-5 h-5 text-[#E10600]" />
                </button>
              ) : hasPrev ? (
                <button
                  type="button"
                  onClick={onPrev}
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/80 border border-neutral-700 hover:border-[#E10600] text-white flex items-center justify-center transition-all cursor-pointer shadow-lg hover:scale-110 z-20"
                  aria-label="Previous design"
                  title="Previous Design Project"
                >
                  <ChevronLeft className="w-5 h-5 text-[#E10600]" />
                </button>
              ) : null}

              {/* Next Image View in Series */}
              {activeImageIndex < allImages.length - 1 ? (
                <button
                  type="button"
                  onClick={() => setActiveImageIndex((prev) => prev + 1)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/80 border border-neutral-700 hover:border-[#E10600] text-white flex items-center justify-center transition-all cursor-pointer shadow-lg hover:scale-110 z-20"
                  aria-label="Next view angle"
                >
                  <ChevronRight className="w-5 h-5 text-[#E10600]" />
                </button>
              ) : hasNext ? (
                <button
                  type="button"
                  onClick={onNext}
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/80 border border-neutral-700 hover:border-[#E10600] text-white flex items-center justify-center transition-all cursor-pointer shadow-lg hover:scale-110 z-20"
                  aria-label="Next design"
                  title="Next Design Project"
                >
                  <ChevronRight className="w-5 h-5 text-[#E10600]" />
                </button>
              ) : null}
            </div>

            {/* Showcase Image Angle Thumbnails (Shows all 5+ multi-angle views and optional video) */}
            {(allImages.length > 1 || design.videoUrl) && (
              <div className="mt-4 pt-3 border-t border-neutral-900 select-none">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] uppercase tracking-wider font-extrabold text-neutral-400">
                    Full Vehicle Angles ({allImages.length} Perspectives{design.videoUrl ? ' + Video' : ''}):
                  </span>
                  <span className="text-[10px] text-[#E10600] font-bold">
                    Click any angle to inspect
                  </span>
                </div>
                <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-thin">
                  {allImages.map((img, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => {
                        setViewMode('image');
                        setActiveImageIndex(idx);
                      }}
                      className={`relative w-16 h-12 sm:w-20 sm:h-14 rounded-xl overflow-hidden shrink-0 border-2 transition-all cursor-pointer select-none ${
                        viewMode === 'image' && activeImageIndex === idx
                          ? 'border-[#E10600] shadow-[0_0_12px_#E10600] scale-105'
                          : 'border-neutral-800 opacity-60 hover:opacity-100 hover:border-neutral-600'
                      }`}
                    >
                      <img
                        src={img}
                        alt={`Angle ${idx + 1}`}
                        draggable="false"
                        onContextMenu={(e) => e.preventDefault()}
                        className="w-full h-full object-cover pointer-events-none select-none"
                      />
                      <span className="absolute bottom-0.5 right-1 text-[8px] font-black text-white bg-black/70 px-1 rounded">
                        #{idx + 1}
                      </span>
                    </button>
                  ))}

                  {/* Optional Video Thumbnail */}
                  {design.videoUrl && (
                    <button
                      type="button"
                      onClick={() => setViewMode('video')}
                      className={`relative w-16 h-12 sm:w-20 sm:h-14 rounded-xl overflow-hidden shrink-0 border-2 transition-all cursor-pointer select-none flex flex-col items-center justify-center bg-neutral-900/90 ${
                        viewMode === 'video'
                          ? 'border-[#E10600] shadow-[0_0_12px_#E10600] scale-105'
                          : 'border-neutral-800 opacity-60 hover:opacity-100 hover:border-neutral-600'
                      }`}
                      title="Watch 360° Walkaround Video"
                    >
                      <Play className="w-5 h-5 text-[#E10600]" />
                      <span className="text-[8px] font-black uppercase tracking-wider text-white mt-0.5">
                        Video
                      </span>
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Right: Specifications & Details */}
          <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between bg-neutral-950 select-none">
            <div>
              {/* Category Pill */}
              <div className="inline-block px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider bg-[#E10600]/20 text-[#E10600] border border-[#E10600]/40 mb-4">
                {categoryLabels[design.category] || 'Exterior Design'}
              </div>

              {/* Title */}
              <h2 className="text-2xl sm:text-3xl font-black text-white uppercase tracking-tight mb-4">
                {design.title}
              </h2>

              {/* Description */}
              <p className="text-neutral-300 text-sm leading-relaxed mb-6">
                {design.description}
              </p>

              {/* Meta information */}
              <div className="space-y-3 mb-6 pb-6 border-b border-neutral-850">
                <div className="flex items-center gap-3 text-xs text-neutral-400">
                  <User className="w-4 h-4 text-[#E10600]" />
                  <span>Client / Fleet: <strong className="text-white">{design.clientName || 'Private Operator'}</strong></span>
                </div>
                <div className="flex items-center gap-3 text-xs text-neutral-400">
                  <Calendar className="w-4 h-4 text-[#E10600]" />
                  <span>Year: <strong className="text-white">{new Date(design.createdAt || Date.now()).getFullYear()}</strong></span>
                </div>
              </div>

              {/* Technical Specifications Checklist */}
              {design.specifications && design.specifications.length > 0 && (
                <div>
                  <h4 className="text-xs uppercase font-extrabold tracking-wider text-[#E10600] mb-3">
                    Crafting Specifications
                  </h4>
                  <ul className="space-y-2">
                    {design.specifications.map((spec, i) => (
                      <li key={i} className="flex items-start gap-2 text-xs text-neutral-300">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#E10600] shrink-0 mt-0.5" />
                        <span>{spec}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* Bottom Actions */}
            <div className="pt-6 mt-6 border-t border-neutral-900 flex items-center justify-between">
              <a
                href="#contact"
                onClick={onClose}
                className="w-full text-center py-3 px-6 rounded-full bg-[#E10600] text-white font-black text-xs uppercase tracking-widest shadow-[0_0_20px_#E10600] hover:bg-[#ff201a] transition-all cursor-pointer"
              >
                Inquire For Similar Build
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
