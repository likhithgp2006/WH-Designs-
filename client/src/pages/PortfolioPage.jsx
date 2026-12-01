import React, { useState, useEffect, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, Sparkles, FolderOpen, LayoutGrid, Orbit } from 'lucide-react';
import api, { getLocalDesigns } from '../services/api';
import { DesignCard } from '../components/DesignCard';
import { LightboxModal } from '../components/LightboxModal';
import PhantomGallery, { DEMO_BUS_ITEMS } from '../components/ui/PhantomGallery';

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
  const [designs, setDesigns] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedDesign, setSelectedDesign] = useState(null);
  const [viewMode, setViewMode] = useState('phantom'); // 'phantom' | 'grid'

  // Sync with searchParams if URL changes
  useEffect(() => {
    const cat = searchParams.get('category');
    if (cat && cat !== activeCategory) {
      setActiveCategory(cat);
    }
  }, [searchParams]);

  // Fetch designs from backend API / database
  useEffect(() => {
    const fetchDesigns = async () => {
      setLoading(true);
      try {
        const queryParams = new URLSearchParams();
        if (activeCategory !== 'all') {
          queryParams.append('category', activeCategory);
        }
        if (searchQuery.trim()) {
          queryParams.append('search', searchQuery.trim());
        }

        let remoteDesigns = [];
        try {
          const res = await api.get(`/designs?${queryParams.toString()}`);
          if (res.data && res.data.data) {
            remoteDesigns = res.data.data;
          }
        } catch (apiErr) {
          console.warn('[PortfolioPage] API fetch note:', apiErr.message);
        }

        const local = getLocalDesigns();
        const mergedMap = new Map();
        local.forEach((d) => mergedMap.set(d._id, d));
        remoteDesigns.forEach((d) => mergedMap.set(d._id, d));

        let allDesigns = Array.from(mergedMap.values());
        if (activeCategory !== 'all') {
          allDesigns = allDesigns.filter((d) => d.category === activeCategory);
        }
        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase().trim();
          allDesigns = allDesigns.filter((d) =>
            (d.title && d.title.toLowerCase().includes(q)) ||
            (d.clientName && d.clientName.toLowerCase().includes(q)) ||
            (d.description && d.description.toLowerCase().includes(q))
          );
        }

        setDesigns(allDesigns);
      } catch (err) {
        console.warn('[PortfolioPage] Fallback display:', err.message);
        setDesigns(getLocalDesigns());
      } finally {
        setLoading(false);
      }
    };

    const debounceTimer = setTimeout(fetchDesigns, 250);
    return () => clearTimeout(debounceTimer);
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

  // Merge custom admin designs with curated demo bus showcase items
  const combinedItems = useMemo(() => {
    const adminPhantomItems = designs.map((d) => ({
      title: d.title,
      src: d.imageUrl,
      year: d.createdAt ? new Date(d.createdAt).getFullYear() : 2026,
      category: d.category || 'bus-exterior',
      desc: d.description || 'Custom WH Designs Automotive Livery.',
    }));

    let demoFiltered = DEMO_BUS_ITEMS;
    if (activeCategory !== 'all') {
      demoFiltered = demoFiltered.filter((item) => item.category === activeCategory);
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      demoFiltered = demoFiltered.filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.desc.toLowerCase().includes(q)
      );
    }

    return [...adminPhantomItems, ...demoFiltered];
  }, [designs, activeCategory, searchQuery]);

  const gridDesigns = useMemo(() => {
    if (designs.length > 0) return designs;
    let demoAsDesigns = DEMO_BUS_ITEMS.map((item, idx) => ({
      _id: `demo-bus-${idx}`,
      title: item.title,
      category: item.category,
      description: item.desc,
      imageUrl: item.src,
      images: [item.src],
      clientName: 'WH Demo Showcase',
      specifications: ['3D Full Body Wrap', '7-Year Cast Vinyl', '1:1 Blueprint Mapping'],
      featured: idx < 3,
    }));
    if (activeCategory !== 'all') {
      demoAsDesigns = demoAsDesigns.filter((d) => d.category === activeCategory);
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      demoAsDesigns = demoAsDesigns.filter(
        (d) =>
          d.title.toLowerCase().includes(q) ||
          d.description.toLowerCase().includes(q)
      );
    }
    return demoAsDesigns;
  }, [designs, activeCategory, searchQuery]);

  return (
    <div className="bg-black min-h-screen pt-32 pb-24 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-[0.3em] font-extrabold text-[#E10600] inline-block mb-3">
            SHOWCASE & ARCHIVES
          </span>
          <h1 className="text-4xl sm:text-6xl font-black uppercase tracking-tight text-white">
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

          {/* Search Input & View Mode Toggle */}
          <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto">
            <div className="relative w-full sm:w-64">
              <Search className="w-4 h-4 text-neutral-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search design or fleet..."
                className="w-full pl-10 pr-4 py-2 rounded-full bg-black border border-neutral-800 text-white placeholder-neutral-500 text-xs focus:outline-none focus:border-[#E10600] focus:ring-1 focus:ring-[#E10600] transition-all"
              />
            </div>

            <div className="flex items-center gap-1 p-1 rounded-full bg-black border border-neutral-800 shrink-0 w-full sm:w-auto justify-center">
              <button
                type="button"
                onClick={() => setViewMode('phantom')}
                className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-wider transition-all cursor-pointer ${
                  viewMode === 'phantom'
                    ? 'bg-[#E10600] text-white shadow-[0_0_12px_rgba(225,6,0,0.5)]'
                    : 'text-neutral-400 hover:text-white'
                }`}
              >
                <Orbit className="w-3.5 h-3.5" />
                <span>3D Stage</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-wider transition-all cursor-pointer ${
                  viewMode === 'grid'
                    ? 'bg-[#E10600] text-white shadow-[0_0_12px_rgba(225,6,0,0.5)]'
                    : 'text-neutral-400 hover:text-white'
                }`}
              >
                <LayoutGrid className="w-3.5 h-3.5" />
                <span>Grid View</span>
              </button>
            </div>
          </div>
        </div>

        {/* 3D Phantom Infinite Gallery OR Grid View */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 py-12">
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <div
                key={n}
                className="rounded-3xl bg-neutral-950 border border-neutral-900 h-80 animate-pulse"
              ></div>
            ))}
          </div>
        ) : viewMode === 'phantom' ? (
          <PhantomGallery items={combinedItems} />
        ) : gridDesigns.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {gridDesigns.map((design) => (
              <DesignCard
                key={design._id}
                design={design}
                onOpenLightbox={(d) => setSelectedDesign(d)}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-24 bg-neutral-950 rounded-3xl border border-neutral-900 p-8 max-w-xl mx-auto">
            <div className="w-16 h-16 rounded-2xl bg-black border border-neutral-800 flex items-center justify-center text-[#E10600] mx-auto mb-4 shadow-[0_0_20px_rgba(225,6,0,0.25)]">
              <FolderOpen className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold uppercase text-white mb-2">
              No Designs Published Yet
            </h3>
            <p className="text-neutral-400 text-xs sm:text-sm leading-relaxed mb-6">
              Your showcase gallery is ready. As soon as you add projects in your Admin Dashboard, they will automatically appear here.
            </p>
            <button
              onClick={() => {
                setActiveCategory('all');
                setSearchQuery('');
              }}
              className="px-6 py-2.5 rounded-full bg-[#E10600] text-white text-xs font-bold uppercase tracking-wider shadow-[0_0_15px_#E10600]"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>

      {/* Lightbox Modal with Next & Prev */}
      {selectedDesign && (
        <LightboxModal
          design={selectedDesign}
          onClose={() => setSelectedDesign(null)}
          onNext={() => {
            const idx = gridDesigns.findIndex((d) => d._id === selectedDesign._id);
            if (idx >= 0 && idx < gridDesigns.length - 1) {
              setSelectedDesign(gridDesigns[idx + 1]);
            }
          }}
          onPrev={() => {
            const idx = gridDesigns.findIndex((d) => d._id === selectedDesign._id);
            if (idx > 0) {
              setSelectedDesign(gridDesigns[idx - 1]);
            }
          }}
          hasPrev={gridDesigns.findIndex((d) => d._id === selectedDesign._id) > 0}
          hasNext={
            gridDesigns.findIndex((d) => d._id === selectedDesign._id) >= 0 &&
            gridDesigns.findIndex((d) => d._id === selectedDesign._id) < gridDesigns.length - 1
          }
        />
      )}
    </div>
  );
};
