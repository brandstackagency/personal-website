import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Navigation from '@/components/feature/Navigation';
import ScrollProgress from '@/components/feature/ScrollProgress';
import Reveal from '@/components/feature/Reveal';
import CaseStudyBlog from '@/pages/projects/components/CaseStudyBlog';
import ComingSoonNote from '@/pages/projects/components/ComingSoonNote';
import { getBrandById, loadBrands } from '@/pages/projects/brandsData';
import type { BrandData } from '@/pages/projects/components/BrandDetailModal';

export default function ProjectDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const numericId = Number(id);
  const [brand] = useState<BrandData | undefined>(() => getBrandById(numericId));
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [videoPlayer, setVideoPlayer] = useState<string | null>(null);

  // Siblings for next / previous navigation, alphabetical
  const siblings = loadBrands().slice().sort((a, b) => a.name.localeCompare(b.name));
  const currentIdx = siblings.findIndex((b) => b.id === numericId);
  const prev = currentIdx > 0 ? siblings[currentIdx - 1] : siblings[siblings.length - 1];
  const next = currentIdx < siblings.length - 1 ? siblings[currentIdx + 1] : siblings[0];

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [numericId]);

  useEffect(() => {
    document.body.style.overflow = lightboxIndex !== null || videoPlayer ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [lightboxIndex, videoPlayer]);

  const allImages = brand
    ? [{ url: brand.coverImage, caption: brand.coverCaption || '' }, ...brand.gallery]
    : [];

  if (!brand) {
    return (
      <div className="min-h-screen bg-silver-50 flex items-center justify-center px-6">
        <div className="text-center">
          <div className="w-16 h-16 flex items-center justify-center mx-auto mb-5 rounded-full bg-white border border-silver-200">
            <i className="ri-folder-open-line text-3xl text-silver-400"></i>
          </div>
          <h1 className="font-display text-2xl text-silver-950 mb-2">Project not found</h1>
          <p className="text-sm text-silver-600 mb-6">This case study may have been moved or removed.</p>
          <button
            onClick={() => navigate('/projects')}
            className="inline-flex items-center gap-2 px-6 py-3 bg-silver-950 text-white rounded-full text-sm tracking-wide hover:bg-black transition-colors cursor-pointer whitespace-nowrap"
          >
            <i className="ri-arrow-left-line"></i>
            <span>Back to all work</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen bg-silver-50 ${brand.keepColor ? 'brand-color' : ''}`}>
      <ScrollProgress />
      <Navigation />

      {/* ── HERO ── */}
      <header className="relative w-full h-[440px] sm:h-[540px] lg:h-[620px] overflow-hidden">
        <img
          src={brand.coverImage}
          alt={brand.name}
          className="absolute inset-0 w-full h-full object-cover object-top"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/20"></div>

        <div className="relative z-10 h-full max-w-6xl mx-auto px-6 flex flex-col justify-end pb-14 sm:pb-20">
          <button
            onClick={() => navigate('/projects')}
            className="absolute top-24 left-6 inline-flex items-center gap-2 text-xs tracking-widest uppercase text-white/80 hover:text-white transition-colors cursor-pointer whitespace-nowrap"
          >
            <i className="ri-arrow-left-line"></i>
            <span>All work</span>
          </button>

          <div className="flex flex-wrap gap-2 mb-5">
            {brand.categories.map((cat) => (
              <span key={cat} className="px-3 py-1 bg-white/15 backdrop-blur-sm text-white text-xs tracking-wide rounded-full border border-white/25">
                {cat}
              </span>
            ))}
          </div>

          <h1 className="font-display font-medium text-white leading-tight text-4xl sm:text-5xl lg:text-6xl max-w-3xl">
            {brand.name}
          </h1>
          <p className="text-sm sm:text-base text-white/75 mt-4 tracking-wide">{brand.tagline}</p>

          {brand.website && (
            <a
              href={brand.website}
              target="_blank"
              rel="nofollow noopener noreferrer"
              className="inline-flex items-center gap-2 mt-6 text-sm text-white/85 hover:text-white transition-colors cursor-pointer w-fit"
            >
              <i className="ri-external-link-line"></i>
              <span>{brand.website.replace(/^https?:\/\//, '')}</span>
            </a>
          )}
        </div>
      </header>

      {/* ── BODY ── */}
      <main className="max-w-6xl mx-auto px-6">
        {/* Overview + achievements */}
        <Reveal>
        <section className="py-14 sm:py-20 grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-16">
          <div className="lg:col-span-2">
            <h2 className="text-[11px] tracking-[0.3em] uppercase text-silver-500 mb-5">Overview</h2>
            <p className="text-base sm:text-lg text-silver-700 leading-relaxed">{brand.fullDescription}</p>
          </div>

          <div>
            <h2 className="text-[11px] tracking-[0.3em] uppercase text-silver-500 mb-5">Key Results</h2>
            <ul className="space-y-3">
              {brand.achievements.map((ach, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="w-5 h-5 flex items-center justify-center rounded-full bg-silver-100 border border-silver-200 flex-shrink-0 mt-0.5">
                    <i className="ri-check-line text-xs text-silver-700"></i>
                  </span>
                  <span className="text-sm text-silver-700 leading-snug">{ach}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
        </Reveal>

        {/* Case study narrative OR gallery intro */}
        {brand.caseStudy ? (
          <section className="py-6 sm:py-10 border-t border-silver-200">
            <CaseStudyBlog caseStudy={brand.caseStudy} variant="light" />
          </section>
        ) : (
          <ComingSoonNote brandName={brand.name} />
        )}

        {/* ── VIDEOS ── */}
        {(brand.videoGallery?.length || 0) > 0 && (
          <Reveal>
          <section className="py-14 sm:py-20 border-t border-silver-200">
            <h2 className="text-[11px] tracking-[0.3em] uppercase text-silver-500 mb-2">Video</h2>
            <p className="font-display text-2xl sm:text-3xl text-silver-950 mb-8">Motion & content</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {(brand.videoGallery || []).map((video, i) => (
                <button
                  key={i}
                  onClick={() => setVideoPlayer(video.url)}
                  className="group relative rounded-xl overflow-hidden bg-white border border-silver-200 cursor-pointer text-left"
                >
                  <div className="relative aspect-video">
                    <img
                      src={video.thumbnail || 'https://readdy.ai/api/search-image?query=video%20thumbnail%20placeholder%20minimal%20light%20design%20with%20play%20button&width=480&height=270&seq=detail-vid-thumb&orientation=landscape'}
                      alt={video.title}
                      className="w-full h-full object-cover object-top"
                    />
                    <div className="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition-colors"></div>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="w-14 h-14 flex items-center justify-center bg-white/90 rounded-full group-hover:scale-110 transition-transform">
                        <i className="ri-play-fill text-2xl text-silver-950"></i>
                      </span>
                    </div>
                  </div>
                  <div className="p-4">
                    <p className="text-sm font-medium text-silver-950 line-clamp-2">{video.title}</p>
                  </div>
                </button>
              ))}
            </div>
          </section>
          </Reveal>
        )}

        {/* ── CTA ── */}
        <Reveal>
        <section className="py-16 sm:py-20 border-t border-silver-200">
          <div className="bg-white border border-silver-200 rounded-2xl p-8 sm:p-12 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="text-center sm:text-left">
              <h3 className="font-display text-2xl sm:text-3xl text-silver-950 mb-2">Want results like this?</h3>
              <p className="text-sm text-silver-600">Let's talk about your brand's next chapter.</p>
            </div>
            <button
              onClick={() => navigate('/#contact')}
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-silver-950 text-white rounded-full text-sm tracking-wide hover:bg-black transition-all cursor-pointer whitespace-nowrap group"
            >
              <i className="ri-mail-send-line text-base"></i>
              <span>Get in touch</span>
              <i className="ri-arrow-right-line group-hover:translate-x-1 transition-transform"></i>
            </button>
          </div>
        </section>
        </Reveal>
      </main>

      {/* ── NEXT / PREV ── */}
      <section className="border-t border-silver-200 bg-silver-100">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-2 divide-x divide-silver-200">
          <button
            onClick={() => navigate(`/projects/${prev.id}`)}
            className="group py-10 pr-6 text-left cursor-pointer"
          >
            <span className="flex items-center gap-2 text-[11px] tracking-widest uppercase text-silver-500 mb-2">
              <i className="ri-arrow-left-line group-hover:-translate-x-1 transition-transform"></i>
              Previous
            </span>
            <span className="font-display text-lg sm:text-xl text-silver-900 group-hover:text-silver-950 transition-colors">{prev.name}</span>
          </button>
          <button
            onClick={() => navigate(`/projects/${next.id}`)}
            className="group py-10 pl-6 text-right cursor-pointer"
          >
            <span className="flex items-center justify-end gap-2 text-[11px] tracking-widest uppercase text-silver-500 mb-2">
              Next
              <i className="ri-arrow-right-line group-hover:translate-x-1 transition-transform"></i>
            </span>
            <span className="font-display text-lg sm:text-xl text-silver-900 group-hover:text-silver-950 transition-colors">{next.name}</span>
          </button>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="bg-silver-100 border-t border-silver-200 py-10">
        <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-center sm:text-left">
            <p className="font-display text-lg text-silver-900">Genevieve Joan</p>
            <p className="text-xs tracking-widest text-silver-500 uppercase mt-1">The Strategy Queen</p>
          </div>
          <button
            onClick={() => navigate('/projects')}
            className="text-sm text-silver-600 hover:text-silver-950 transition-colors cursor-pointer whitespace-nowrap"
          >
            Back to all work
          </button>
          <p className="text-xs text-silver-500">© {new Date().getFullYear()} Genevieve Joan</p>
        </div>
      </footer>

      {/* Lightbox */}
      {lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-[60] bg-black/95 backdrop-blur-sm flex items-center justify-center"
          onClick={() => setLightboxIndex(null)}
        >
          <button
            onClick={() => setLightboxIndex(null)}
            className="absolute top-5 right-5 w-11 h-11 flex items-center justify-center bg-white/10 hover:bg-white/20 text-white rounded-full transition-all cursor-pointer"
          >
            <i className="ri-close-line text-2xl"></i>
          </button>
          <div className="relative w-full h-full flex items-center justify-center p-4" onClick={(e) => e.stopPropagation()}>
            <img src={allImages[lightboxIndex].url} alt={allImages[lightboxIndex].caption || brand.name} className="max-w-full max-h-full object-contain" />
            {allImages[lightboxIndex].caption && (
              <div className="absolute bottom-8 left-1/2 -translate-x-1/2 max-w-2xl px-6 py-3 bg-black/70 text-white text-sm rounded-lg">
                {allImages[lightboxIndex].caption}
              </div>
            )}
            {allImages.length > 1 && (
              <>
                <button
                  onClick={() => setLightboxIndex((p) => (p === 0 ? allImages.length - 1 : (p as number) - 1))}
                  className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 flex items-center justify-center bg-white/10 hover:bg-white/20 text-white rounded-full transition-all cursor-pointer"
                >
                  <i className="ri-arrow-left-s-line text-3xl"></i>
                </button>
                <button
                  onClick={() => setLightboxIndex((p) => (p === allImages.length - 1 ? 0 : (p as number) + 1))}
                  className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 flex items-center justify-center bg-white/10 hover:bg-white/20 text-white rounded-full transition-all cursor-pointer"
                >
                  <i className="ri-arrow-right-s-line text-3xl"></i>
                </button>
              </>
            )}
          </div>
        </div>
      )}

      {/* Video player */}
      {videoPlayer && (
        <div className="fixed inset-0 z-[60] bg-black/95 backdrop-blur-sm flex items-center justify-center p-4" onClick={() => setVideoPlayer(null)}>
          <button
            onClick={() => setVideoPlayer(null)}
            className="absolute top-5 right-5 w-11 h-11 flex items-center justify-center bg-white/10 hover:bg-white/20 text-white rounded-full transition-all cursor-pointer z-10"
          >
            <i className="ri-close-line text-2xl"></i>
          </button>
          <div className="relative w-full max-w-5xl aspect-video" onClick={(e) => e.stopPropagation()}>
            {(() => {
              const url = videoPlayer;
              if (url.startsWith('data:video')) {
                return <video src={url} controls autoPlay className="w-full h-full rounded-xl" />;
              }
              const yt = url.match(/(?:youtube\.com\/(?:shorts\/|.*[?&]v=)|youtu\.be\/)([^"&?\/\s]{11})/);
              if (yt) {
                return (
                  <iframe
                    src={`https://www.youtube.com/embed/${yt[1]}`}
                    title="Project video"
                    className="w-full h-full rounded-xl"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                );
              }
              const vimeo = url.match(/vimeo\.com\/(?:.*\/)?(\d+)/);
              if (vimeo) {
                return (
                  <iframe
                    src={`https://player.vimeo.com/video/${vimeo[1]}`}
                    title="Project video"
                    className="w-full h-full rounded-xl"
                    allow="autoplay; fullscreen; picture-in-picture"
                    allowFullScreen
                  />
                );
              }
              return <video src={url} controls autoPlay className="w-full h-full rounded-xl" />;
            })()}
          </div>
        </div>
      )}
    </div>
  );
}
