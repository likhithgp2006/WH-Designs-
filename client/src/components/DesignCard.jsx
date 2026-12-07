import React, { useState } from 'react';
import { Eye, Sparkles, ShieldAlert, Layers } from 'lucide-react';

export const DesignCard = ({ design, onOpenLightbox }) => {
  const categoryLabels = {
    'bus-exterior': 'Exterior Bus Body Design',
    '3d-bus': 'Exterior Bus Body Design',
    'digital-name-board': 'Digital LED Board',
  };

  const [warningVisible, setWarningVisible] = useState(false);
  const [activeAngleIdx, setActiveAngleIdx] = useState(0);

  // Prevent right click on image
  const handleContextMenu = (e) => {
    e.preventDefault();
    setWarningVisible(true);
    setTimeout(() => setWarningVisible(false), 2000);
  };

  const allAngles = React.useMemo(() => {
    const list = [];
    if (design.imageUrl) list.push(design.imageUrl);
    if (Array.isArray(design.images)) {
      for (const img of design.images) {
        if (img && !list.includes(img)) list.push(img);
      }
    }
    return list;
  }, [design.imageUrl, design.images]);

  const imagesCount = allAngles.length || 1;
  const activeSrc = allAngles[activeAngleIdx] || design.imageUrl;

  return (
    <div
      onClick={() => onOpenLightbox(design)}
      onContextMenu={handleContextMenu}
      className="group relative rounded-3xl bg-neutral-950 border border-neutral-800 overflow-hidden cursor-pointer transition-all duration-500 hover:border-[#E10600] hover:shadow-[0_0_30px_rgba(225,6,0,0.35)] flex flex-col justify-between select-none"
    >
      {/* Image Container with Zoom effect & Anti-Download Protection */}
      <div className="relative aspect-[16/10] overflow-hidden bg-black select-none">
        <img
          src={activeSrc}
          alt={design.title}
          draggable="false"
          onContextMenu={(e) => e.preventDefault()}
          className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-110 filter brightness-90 group-hover:brightness-100 pointer-events-none select-none"
          loading="lazy"
        />

        {/* Protection transparent shield overlay (blocks right-click Save Image As and drag drop) */}
        <div
          onContextMenu={handleContextMenu}
          className="absolute inset-0 z-10 bg-transparent select-none"
        ></div>

        {/* Automatic Diagonal Watermark Overlay */}
        <div className="absolute inset-0 z-10 pointer-events-none flex items-center justify-center opacity-30 group-hover:opacity-45 transition-opacity">
          <div className="rotate-[-25deg] select-none text-center">
            <span className="font-heading font-black text-2xl sm:text-3xl text-white tracking-[0.25em] drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)] block">
              WH DESIGNS
            </span>
            <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#E10600] block mt-0.5">
              WORK HITS DIFFERENT • PROTECTED
            </span>
          </div>
        </div>

        {/* Anti-Theft / Screen Warning Toast */}
        {warningVisible && (
          <div className="absolute inset-0 z-30 bg-black/90 backdrop-blur-md flex flex-col items-center justify-center p-4 text-center animate-fadeIn">
            <ShieldAlert className="w-8 h-8 text-[#E10600] mb-2 animate-bounce" />
            <span className="text-xs font-bold uppercase tracking-wider text-white">
              Protected Intellectual Property
            </span>
            <span className="text-[10px] text-neutral-400 mt-1">
              Right-click and downloads are disabled for WH Designs livery assets.
            </span>
          </div>
        )}

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent opacity-80 group-hover:opacity-60 transition-opacity duration-300 pointer-events-none"></div>

        {/* Category Badge */}
        <div className="absolute top-4 left-4 z-20">
          <span className="px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider bg-black/80 backdrop-blur-md text-[#E10600] border border-[#E10600]/40 shadow-[0_0_10px_rgba(225,6,0,0.3)]">
            {categoryLabels[design.category] || 'Exterior Design'}
          </span>
        </div>

        {/* Angles Indicator Badge */}
        {imagesCount > 1 && (
          <div className="absolute bottom-4 left-4 z-20">
            <span className="px-2.5 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-black/80 backdrop-blur-md text-white border border-neutral-700 flex items-center gap-1 shadow-md">
              <Layers className="w-3 h-3 text-[#E10600]" />
              {imagesCount} Angles
            </span>
          </div>
        )}

        {/* Featured Tag */}
        {design.featured && (
          <div className="absolute top-4 right-4 z-20">
            <span className="px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-wider bg-[#E10600] text-white shadow-[0_0_12px_#E10600] flex items-center gap-1">
              <Sparkles className="w-3 h-3" />
              Featured
            </span>
          </div>
        )}

        {/* Hover Eye Icon Overlay */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20 pointer-events-none">
          <div className="w-14 h-14 rounded-full bg-[#E10600] text-white flex items-center justify-center shadow-[0_0_25px_#E10600] transform scale-75 group-hover:scale-100 transition-transform">
            <Eye className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* Details Container */}
      <div className="p-6 flex flex-col flex-1 justify-between select-none">
        <div>
          <h3 className="text-lg font-black text-white group-hover:text-[#E10600] transition-colors mb-2 uppercase tracking-wide line-clamp-1">
            {design.title}
          </h3>

          <p className="text-xs text-neutral-400 line-clamp-2 leading-relaxed mb-4">
            {design.description}
          </p>

          {/* Multi-Angle Thumbnail Strip on Card */}
          {allAngles.length > 1 && (
            <div
              onClick={(e) => e.stopPropagation()}
              className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-3"
            >
              {allAngles.map((img, idx) => (
                <button
                  key={idx}
                  type="button"
                  onMouseEnter={() => setActiveAngleIdx(idx)}
                  onClick={() => setActiveAngleIdx(idx)}
                  className={`relative w-12 h-9 rounded-lg overflow-hidden shrink-0 border transition-all cursor-pointer ${
                    activeAngleIdx === idx
                      ? 'border-[#E10600] shadow-[0_0_8px_rgba(225,6,0,0.6)] scale-105'
                      : 'border-neutral-800 opacity-65 hover:opacity-100'
                  }`}
                  title={`Angle #${idx + 1}`}
                >
                  <img
                    src={img}
                    alt={`Angle ${idx + 1}`}
                    draggable="false"
                    className="w-full h-full object-cover pointer-events-none"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="pt-4 border-t border-neutral-900 flex items-center justify-between text-xs">
          <span className="text-neutral-500 font-medium">
            {design.clientName || 'WH Client Project'}
          </span>
          <span className="text-[#E10600] font-bold uppercase tracking-wider group-hover:translate-x-1 transition-transform flex items-center gap-1">
            View All Angles &rarr;
          </span>
        </div>
      </div>
    </div>
  );
};
