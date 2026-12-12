import { Info } from 'lucide-react';
import { INSTITUTE_CONFIG } from '../data/institute';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { PageHeader } from '../components/PageHeader';
import { Gallery } from '../components/Gallery';
import { InstagramSection } from '../components/InstagramSection';

export function GalleryPage() {
  useDocumentMeta({
    title: 'Campus & Gallery',
    description:
      'Explore campus spaces, classrooms, teaching resources, and institutional gallery categories for Latha Institute of Navodaya & Sainik (LIONS).',
  });

  return (
    <div>
      <PageHeader
        pageName="Gallery"
        title="Campus & Learning Gallery"
        description="Explore our official Instagram updates (@institute_latha_lions_) alongside categorised campus spaces, classrooms, teaching activities, and institute milestones."
      />

      {/* Official Instagram Profile Showcase */}
      <InstagramSection compact />

      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Transparent Sample Imagery Disclosure */}
          <div className="mb-10 bg-[#F5F7FA] border border-slate-200 rounded-lg p-5 flex items-start gap-3.5">
            <Info className="w-5 h-5 text-[#174A7E] shrink-0 mt-0.5" aria-hidden="true" />
            <p className="text-sm text-[#475467] leading-relaxed">
              <span className="font-semibold text-[#10264A]">Sample Imagery Notice:</span>{' '}
              {INSTITUTE_CONFIG.gallery.sampleNotice}
            </p>
          </div>

          <Gallery showCategoryFilters />
        </div>
      </section>
    </div>
  );
}
