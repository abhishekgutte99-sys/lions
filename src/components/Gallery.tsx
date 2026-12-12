import { useState, useEffect, useCallback } from 'react';
import { ChevronLeft, ChevronRight, Expand, X, Image as ImageIcon } from 'lucide-react';
import {
  INSTITUTE_CONFIG,
  type GalleryCategory,
  type GalleryItem,
} from '../data/institute';
import { SafeImage } from './SafeImage';

interface GalleryProps {
  maxItems?: number;
  showCategoryFilters?: boolean;
}

export function Gallery({
  maxItems,
  showCategoryFilters = true,
}: GalleryProps) {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('All');
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const filteredItems: GalleryItem[] =
    activeCategory === 'All'
      ? INSTITUTE_CONFIG.gallery.items
      : INSTITUTE_CONFIG.gallery.items.filter((item) => item.category === activeCategory);

  const visibleItems = maxItems ? filteredItems.slice(0, maxItems) : filteredItems;

  const closeLightbox = useCallback(() => setSelectedIndex(null), []);

  const showPrevious = useCallback(() => {
    setSelectedIndex((prev) => {
      if (prev === null) return null;
      return (prev - 1 + visibleItems.length) % visibleItems.length;
    });
  }, [visibleItems.length]);

  const showNext = useCallback(() => {
    setSelectedIndex((prev) => {
      if (prev === null) return null;
      return (prev + 1) % visibleItems.length;
    });
  }, [visibleItems.length]);

  useEffect(() => {
    if (selectedIndex === null) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showPrevious();
      if (e.key === 'ArrowRight') showNext();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedIndex, closeLightbox, showPrevious, showNext]);

  const activeItem = selectedIndex !== null ? visibleItems[selectedIndex] : null;

  return (
    <div>
      {/* Category Filter Bar — Functional Interactive Tabs */}
      {showCategoryFilters && (
        <div
          role="tablist"
          aria-label="Gallery categories"
          className="flex flex-wrap items-center gap-2 pb-6 border-b border-slate-200"
        >
          {INSTITUTE_CONFIG.gallery.categories.map((category) => {
            const isSelected = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => {
                  setActiveCategory(category);
                  setSelectedIndex(null);
                }}
                className={`min-h-[40px] px-4 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors duration-150 whitespace-nowrap ${
                  isSelected
                    ? 'bg-[#10264A] text-white'
                    : 'bg-[#F5F7FA] text-[#1D2939] hover:bg-slate-200/80'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      )}

      {/* Gallery Grid or Clean Empty Category State */}
      {visibleItems.length === 0 ? (
        <div className="mt-8 bg-[#F5F7FA] border border-slate-200 rounded-lg p-10 text-center">
          <div className="w-12 h-12 rounded-md bg-white border border-slate-200 flex items-center justify-center mx-auto text-[#174A7E]">
            <ImageIcon className="w-5 h-5" aria-hidden="true" />
          </div>
          <h3 className="mt-4 font-display text-xl font-semibold text-[#10264A]">
            Official {activeCategory} Photographs Pending
          </h3>
          <p className="mt-2 text-sm text-[#475467] max-w-lg mx-auto leading-relaxed">
            Verified institute photographs for this category will be published here once supplied and approved by management (with guardian permission wherever students appear).
          </p>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleItems.map((item, idx) => (
            <figure
              key={item.id}
              className="group bg-white border border-slate-200 rounded-lg overflow-hidden flex flex-col"
            >
              <button
                type="button"
                onClick={() => setSelectedIndex(idx)}
                aria-label={`Open full preview of ${item.title}`}
                className="relative aspect-[4/3] w-full overflow-hidden bg-[#10264A] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6AD55]"
              >
                <SafeImage
                  src={item.imageUrl}
                  alt={item.alt}
                  fallbackTitle={item.title}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
                <span
                  className="absolute top-3 right-3 w-9 h-9 rounded-md bg-[#10264A]/80 text-white flex items-center justify-center opacity-90 group-hover:opacity-100 transition-opacity"
                  aria-hidden="true"
                >
                  <Expand className="w-4 h-4" />
                </span>
              </button>
              <figcaption className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
                <div>
                  <p className="text-xs font-medium text-[#174A7E]">
                    {item.category}
                    {item.isSampleImage && (
                      <>
                        <span aria-hidden="true"> · </span>
                        <span className="text-[#475467]">Sample Image</span>
                      </>
                    )}
                  </p>
                  <h3 className="mt-1 font-display text-lg font-semibold text-[#10264A]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#475467]">
                    {item.caption}
                  </p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      )}

      {/* Accessible Lightbox Modal */}
      {activeItem && selectedIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          onClick={closeLightbox}
          className="fixed inset-0 z-50 bg-[#0B1B36]/92 p-4 sm:p-8 flex items-center justify-center"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-4xl w-full bg-white rounded-lg overflow-hidden shadow-2xl"
          >
            <div className="flex items-center justify-between gap-4 px-5 py-3.5 bg-[#10264A] text-white">
              <div className="min-w-0">
                <p className="text-xs text-[#D6AD55] font-medium">
                  {activeItem.category}
                  {activeItem.isSampleImage ? ' · Illustrative Sample Image' : ''}
                </p>
                <h3 className="font-display text-base sm:text-lg font-semibold truncate">
                  {activeItem.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Close image preview"
                className="w-10 h-10 rounded-md flex items-center justify-center text-white/85 hover:text-white hover:bg-white/10 transition-colors shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative bg-[#0B1B36] aspect-[16/10] max-h-[65vh] w-full flex items-center justify-center">
              <SafeImage
                src={activeItem.imageUrl}
                alt={activeItem.alt}
                fallbackTitle={activeItem.title}
                className="w-full h-full object-contain"
              />

              {visibleItems.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={showPrevious}
                    aria-label="Previous image"
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[#10264A]/85 hover:bg-[#10264A] text-white flex items-center justify-center border border-white/20 transition-colors"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={showNext}
                    aria-label="Next image"
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[#10264A]/85 hover:bg-[#10264A] text-white flex items-center justify-center border border-white/20 transition-colors"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            <div className="px-5 py-4 bg-white flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-xs text-[#475467]">
              <p>{activeItem.caption}</p>
              <p className="tabular-nums font-medium text-[#10264A] shrink-0">
                {selectedIndex + 1} / {visibleItems.length}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
