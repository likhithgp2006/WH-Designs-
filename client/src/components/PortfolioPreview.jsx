import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Eye, Sparkles, FolderKanban } from 'lucide-react';
import api, { getLocalDesigns } from '../services/api';
import { supabase } from '../supabase';
import { DesignCard } from './DesignCard';
import { LightboxModal } from './LightboxModal';

export const PortfolioPreview = () => {
  const [designs, setDesigns] = useState(() => getLocalDesigns().slice(0, 6));
  const [loading, setLoading] = useState(false);
  const [selectedDesign, setSelectedDesign] = useState(null);

  useEffect(() => {
    let isMounted = true;
    const fetchLatestDesigns = async () => {
      try {
        let remote = null;
        try {
          const res = await api.get('/designs?limit=6');
          if (res.data && Array.isArray(res.data.data)) {
            remote = res.data.data;
          }
        } catch (err) {
          console.warn('[PortfolioPreview] API notice:', err.message);
        }

        if (remote === null) {
          try {
            const { data, error } = await supabase
              .from('designs')
              .select('*')
              .order('created_at', { ascending: false })
              .limit(6);
            if (!error && Array.isArray(data)) {
              remote = data.map((row) => ({
                _id: row.id,
                title: row.title,
                category: row.category,
                description: row.description,
                imageUrl: row.image_url,
                images: Array.isArray(row.images) ? row.images : [],
                videoUrl: row.video_url || '',
                specifications: Array.isArray(row.specifications) ? row.specifications : [],
                clientName: row.client_name || 'WH Client Fleet',
                featured: Boolean(row.featured),
                createdAt: row.created_at,
              }));
            }
          } catch (_) {}
        }

        const all = (remote !== null ? remote : getLocalDesigns()).slice(0, 6);
        if (isMounted) {
          setDesigns(all);
        }
      } catch (err) {
        if (isMounted) setDesigns(getLocalDesigns().slice(0, 6));
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    fetchLatestDesigns();
    return () => {
      isMounted = false;
    };
  }, []);

  const currentIndex = designs.findIndex((d) => d._id === selectedDesign?._id);
  const handleNext = () => {
    if (currentIndex >= 0 && currentIndex < designs.length - 1) {
      setSelectedDesign(designs[currentIndex + 1]);
    }
  };
  const handlePrev = () => {
    if (currentIndex > 0) {
      setSelectedDesign(designs[currentIndex - 1]);
    }
  };

  return (
    <section className="relative py-16 sm:py-24 lg:py-28 bg-black overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 sm:mb-16 gap-5 sm:gap-6">
          <div>
            <span className="text-xs uppercase tracking-[0.3em] font-extrabold text-[#E10600] inline-block mb-3">
              CURATED GALLERY
            </span>
            <h2 className="text-2xl sm:text-5xl font-black uppercase text-white tracking-tight">
              LATEST STUDIO <span className="text-[#E10600] text-glow">WORKS</span>
            </h2>
            <div className="w-20 h-1 bg-[#E10600] mt-4 shadow-[0_0_12px_#E10600]"></div>
          </div>

          <Link
            to="/portfolio"
            className="group inline-flex items-center gap-3 px-6 py-3.5 rounded-full border border-neutral-800 bg-neutral-950 text-white text-xs font-black uppercase tracking-widest hover:border-[#E10600] hover:text-[#E10600] hover:shadow-[0_0_20px_rgba(225,6,0,0.3)] transition-all cursor-pointer"
          >
            <span>Explore All Categories</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* 6 Grid items or Clean Empty State */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 py-8">
            {[1, 2, 3].map((n) => (
              <div
                key={n}
                className="rounded-3xl bg-neutral-950 border border-neutral-900 h-80 animate-pulse"
              ></div>
            ))}
          </div>
        ) : designs.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {designs.map((design) => (
              <DesignCard
                key={design._id}
                design={design}
                onOpenLightbox={(d) => setSelectedDesign(d)}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 px-4 rounded-3xl bg-neutral-950/60 border border-neutral-900 max-w-2xl mx-auto">
            <div className="w-14 h-14 rounded-2xl bg-black border border-neutral-800 flex items-center justify-center text-[#E10600] mx-auto mb-4 shadow-[0_0_20px_rgba(225,6,0,0.2)]">
              <FolderKanban className="w-7 h-7" />
            </div>
            <h3 className="text-xl font-bold uppercase text-white mb-2">
              Portfolio In Progress
            </h3>
            <p className="text-neutral-400 text-xs sm:text-sm leading-relaxed mb-6">
              New exterior bus body and digital name board projects will appear here as they are published via your admin dashboard.
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#E10600] text-white text-xs font-bold uppercase tracking-wider shadow-[0_0_20px_#E10600] hover:bg-[#ff1e18] transition-all"
            >
              <span>Commission A Design</span>
            </Link>
          </div>
        )}

        {/* Bottom CTA to Gallery */}
        {designs.length > 0 && (
          <div className="mt-16 text-center">
            <Link
              to="/portfolio"
              className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-[#E10600] text-white font-black text-xs uppercase tracking-widest shadow-[0_0_25px_rgba(225,6,0,0.5)] hover:bg-[#ff201a] transition-all"
            >
              <span>View Full Archives</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        )}
      </div>

      {/* Lightbox Modal */}
      {selectedDesign && (
        <LightboxModal
          design={selectedDesign}
          onClose={() => setSelectedDesign(null)}
          onNext={handleNext}
          onPrev={handlePrev}
          hasPrev={currentIndex > 0}
          hasNext={currentIndex >= 0 && currentIndex < designs.length - 1}
        />
      )}
    </section>
  );
};
