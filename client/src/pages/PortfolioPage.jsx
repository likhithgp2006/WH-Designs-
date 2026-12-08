import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search } from 'lucide-react';
import api, { getLocalDesigns } from '../services/api';
import { supabase } from '../supabase';
import { DesignCard } from '../components/DesignCard';
import { LightboxModal } from '../components/LightboxModal';

const categories = [
  { id: 'all', label: 'All Works' },
  { id: 'bus-exterior', label: 'Exterior Bus Body Design' },
  { id: 'digital-name-board', label: 'Digital Name Boards' },
];

export const PortfolioPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get('category') || 'all';

  const [activeCategory, setActiveCategory] = useState(initialCategory);
  const [searchQuery, setSearchQuery] = useState('');
  const [designs, setDesigns] = useState(() => getLocalDesigns());
  const [loading, setLoading] = useState(false);
  const [selectedDesign, setSelectedDesign] = useState(null);

  // Sync with searchParams if URL changes
  useEffect(() => {
    const cat = searchParams.get('category');
    if (cat && cat !== activeCategory) {
      setActiveCategory(cat);
    }
  }, [searchParams]);

  // Fetch designs from backend API / Supabase
  useEffect(() => {
    let isMounted = true;
    const fetchDesigns = async () => {
      try {
        let remoteDesigns = null;
        try {
          const res = await api.get('/designs');
          if (res.data && Array.isArray(res.data.data)) {
            remoteDesigns = res.data.data;
          }
        } catch (apiErr) {
          console.warn('[PortfolioPage] API note, reading Supabase directly:', apiErr.message);
        }

        // Direct Supabase read fallback if API is warming up
        if (remoteDesigns === null) {
          try {
            const { data, error } = await supabase
              .from('designs')
              .select('*')
              .order('created_at', { ascending: false });
            if (!error && Array.isArray(data)) {
              remoteDesigns = data.map((row) => ({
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

        let allDesigns = remoteDesigns !== null ? remoteDesigns : getLocalDesigns();
        if (remoteDesigns !== null) {
          try {
            localStorage.setItem('wh_custom_designs', JSON.stringify(remoteDesigns));
          } catch (_) {}
        }

        if (activeCategory !== 'all') {
          allDesigns = allDesigns.filter((d) => d.category === activeCategory);
        }
        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase().trim();
          allDesigns = allDesigns.filter(
            (d) =>
              (d.title && d.title.toLowerCase().includes(q)) ||
              (d.clientName && d.clientName.toLowerCase().includes(q)) ||
              (d.description && d.description.toLowerCase().includes(q))
          );
        }

        if (isMounted) setDesigns(allDesigns);
      } catch (err) {
        if (isMounted) setDesigns(getLocalDesigns());
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    fetchDesigns();
    return () => {
      isMounted = false;
    };
  }, [activeCategory, searchQuery]);

  const handleCategoryChange = (catId) => {
    setActiveCategory(catId);
    if (catId === 'all') {
      searchParams.delete('category');
      setSearchParams(searchParams);
    } else {
      setSearchParams({ category: catId });
    }
  };

  return (
    <div className="bg-black min-h-screen pt-24 sm:pt-32 pb-16 sm:pb-24 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-16">
          <span className="text-xs uppercase tracking-[0.3em] font-extrabold text-[#E10600] inline-block mb-3">
            SHOWCASE & ARCHIVES
          </span>
          <h1 className="text-3xl sm:text-6xl font-black uppercase tracking-tight text-white">
            MASTERPIECE <span className="text-[#E10600] text-glow">PORTFOLIO</span>
          </h1>
          <div className="w-20 h-1 bg-[#E10600] mx-auto mt-4 mb-6 shadow-[0_0_12px_#E10600]"></div>
          <p className="text-neutral-300 text-sm sm:text-base leading-relaxed">
            Explore our signature exterior bus body designs, custom livery wraps, and dynamic LED digital name board displays built for premier fleets.
          </p>
        </div>

        {/* Filter Controls: Tabs + Search Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-12 bg-neutral-950 p-4 rounded-3xl border border-neutral-800">
          {/* Category Tabs (Responsive Scroll on Mobile) */}
          <div className="flex items-center gap-2 w-full md:w-auto overflow-x-auto no-scrollbar pb-1 md:pb-0">
            {categories.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => handleCategoryChange(cat.id)}
                  className={`whitespace-nowrap shrink-0 px-5 py-2.5 rounded-full text-xs font-black uppercase tracking-wider transition-all duration-300 cursor-pointer ${
                    isActive
                      ? 'bg-[#E10600] text-white shadow-[0_0_15px_rgba(225,6,0,0.5)]'
                      : 'text-neutral-400 hover:text-white hover:bg-neutral-900'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          {/* Search Input */}
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-neutral-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search design or fleet..."
              className="w-full pl-10 pr-4 py-2 rounded-full bg-black border border-neutral-800 text-white placeholder-neutral-500 text-xs focus:outline-none focus:border-[#E10600] focus:ring-1 focus:ring-[#E10600] transition-all"
            />
          </div>
        </div>

        {/* Designs Grid */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 py-12">
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <div
                key={n}
                className="rounded-3xl bg-neutral-950 border border-neutral-900 h-80 animate-pulse"
              ></div>
            ))}
          </div>
        ) : designs.length === 0 ? (
          <div className="min-h-[260px]"></div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {designs.map((design) => (
              <DesignCard
                key={design._id}
                design={design}
                onOpenLightbox={(d) => setSelectedDesign(d)}
              />
            ))}
          </div>
        )}
      </div>

      {/* Lightbox Modal with Next & Prev */}
      {selectedDesign && (
        <LightboxModal
          design={selectedDesign}
          onClose={() => setSelectedDesign(null)}
          onNext={() => {
            const idx = designs.findIndex((d) => d._id === selectedDesign._id);
            if (idx >= 0 && idx < designs.length - 1) {
              setSelectedDesign(designs[idx + 1]);
            }
          }}
          onPrev={() => {
            const idx = designs.findIndex((d) => d._id === selectedDesign._id);
            if (idx > 0) {
              setSelectedDesign(designs[idx - 1]);
            }
          }}
          hasPrev={designs.findIndex((d) => d._id === selectedDesign._id) > 0}
          hasNext={
            designs.findIndex((d) => d._id === selectedDesign._id) >= 0 &&
            designs.findIndex((d) => d._id === selectedDesign._id) < designs.length - 1
          }
        />
      )}
    </div>
  );
};
