import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navigation from '../../components/feature/Navigation';
import ScrollProgress from '../../components/feature/ScrollProgress';
import BrandDetailModal, { BrandData } from './components/BrandDetailModal';
import StillCookingSection from './components/StillCookingSection';
import ContactSection from '../home/components/ContactSection';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';
import {
  STORAGE_KEY,
  BIO_STORAGE_KEY,
  DEFAULT_BIO,
  initialBrands,
  loadBrands,
  ALL_CATEGORIES,
  categoryChipClass,
} from './brandsData';

const OWNER_EMAIL = 'genevievejoanchris@gmail.com';

const byName = (a: BrandData, b: BrandData) => a.name.localeCompare(b.name);

export default function ProjectsPage() {
  const [brands, setBrands] = useState<BrandData[]>(() => loadBrands());

  const [bio, setBio] = useState(() => {
    try {
      const stored = localStorage.getItem(BIO_STORAGE_KEY);
      if (stored) return JSON.parse(stored);
    } catch { /* ignore */ }
    return DEFAULT_BIO;
  });

  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedBrand, setSelectedBrand] = useState<BrandData | null>(null);
  const [isEditMode, setIsEditMode] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [authEmail, setAuthEmail] = useState('');
  const [authError, setAuthError] = useState('');
  const [showResetConfirm, setShowResetConfirm] = useState(false);
  const [draggedIndex, setDraggedIndex] = useState<number | null>(null);
  const [dragOverIndex, setDragOverIndex] = useState<number | null>(null);
  const [saveToast, setSaveToast] = useState(false);
  const [copyToast, setCopyToast] = useState<number | null>(null);

  // Bio editing states
  const [editingBio, setEditingBio] = useState(false);
  const [bioHeadline, setBioHeadline] = useState(bio.headline);
  const [bioSubheadline, setBioSubheadline] = useState(bio.subheadline);
  const [bioParagraph, setBioParagraph] = useState(bio.bio);

  const navigate = useNavigate();

  const { ref: headerRef, isVisible: headerVisible } = useScrollAnimation();
  const { ref: gridRef, isVisible: gridVisible } = useScrollAnimation();

  // Save brands to localStorage whenever they change
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(brands));
    } catch (error) {
      console.error('Failed to save brands to localStorage:', error);
    }
  }, [brands]);

  // Save bio to localStorage whenever it changes
  useEffect(() => {
    try {
      localStorage.setItem(BIO_STORAGE_KEY, JSON.stringify(bio));
    } catch { /* ignore */ }
  }, [bio]);

  const handleSaveChanges = () => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(brands));
      localStorage.setItem(BIO_STORAGE_KEY, JSON.stringify(bio));
      setSaveToast(true);
      setTimeout(() => setSaveToast(false), 3000);
    } catch (error) {
      console.error('Failed to save:', error);
    }
  };

  const handleEditToggle = () => {
    if (isEditMode) {
      handleSaveChanges();
      setIsEditMode(false);
      setEditingBio(false);
    } else {
      setShowAuthModal(true);
    }
  };

  const handleResetData = () => {
    setBrands(initialBrands);
    setBio(DEFAULT_BIO);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(initialBrands));
    localStorage.setItem(BIO_STORAGE_KEY, JSON.stringify(DEFAULT_BIO));
    setShowResetConfirm(false);
    setSaveToast(true);
    setTimeout(() => setSaveToast(false), 3000);
  };

  // ── Back to Top ──────────────────────────────────────────────────────────
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => setShowBackToTop(window.scrollY > 400);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  const handleUpdate = (brandId: number, partial: Partial<BrandData>) => {
    setBrands((prev) => prev.map((b) => (b.id === brandId ? { ...b, ...partial } : b)));
    setSelectedBrand((prev) => (prev && prev.id === brandId ? { ...prev, ...partial } : prev));
  };

  const handleToggleFeatured = (brandId: number, e: React.MouseEvent) => {
    e.stopPropagation();
    const featuredCount = brands.filter((b) => b.featured).length;
    setBrands((prev) =>
      prev.map((b) => {
        if (b.id !== brandId) return b;
        if (!b.featured && featuredCount >= 3) return b;
        return { ...b, featured: !b.featured };
      })
    );
  };

  const handleCopyLink = (brand: BrandData, e: React.MouseEvent) => {
    e.stopPropagation();
    const url = `${window.location.origin}/projects/${brand.id}`;
    navigator.clipboard.writeText(url).then(() => {
      setCopyToast(brand.id);
      setTimeout(() => setCopyToast(null), 2500);
    });
  };

  const handleSaveBio = () => {
    const updated = { headline: bioHeadline, subheadline: bioSubheadline, bio: bioParagraph };
    setBio(updated);
    setEditingBio(false);
  };

  const handleAuthSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (authEmail.trim().toLowerCase() === OWNER_EMAIL) {
      setIsEditMode(true);
      setShowAuthModal(false);
      setAuthError('');
    } else {
      setAuthError('Access denied. You are not authorised to edit this portfolio.');
    }
  };

  // Drag and drop handlers (operate on full brands array)
  const handleDragStart = (e: React.DragEvent, brandId: number) => {
    if (!isEditMode) return;
    const idx = brands.findIndex((b) => b.id === brandId);
    setDraggedIndex(idx);
    e.dataTransfer.effectAllowed = 'move';
    (e.target as HTMLElement).style.opacity = '0.5';
  };

  const handleDragEnd = (e: React.DragEvent) => {
    (e.target as HTMLElement).style.opacity = '1';
    setDraggedIndex(null);
    setDragOverIndex(null);
  };

  const handleDragOver = (e: React.DragEvent, brandId: number) => {
    e.preventDefault();
    if (!isEditMode || draggedIndex === null) return;
    e.dataTransfer.dropEffect = 'move';
    const idx = brands.findIndex((b) => b.id === brandId);
    setDragOverIndex(idx);
  };

  const handleDragLeave = () => setDragOverIndex(null);

  const handleDrop = (e: React.DragEvent, brandId: number) => {
    e.preventDefault();
    const dropIndex = brands.findIndex((b) => b.id === brandId);
    if (!isEditMode || draggedIndex === null || draggedIndex === dropIndex) {
      setDragOverIndex(null);
      return;
    }
    const newBrands = [...brands];
    const [dragged] = newBrands.splice(draggedIndex, 1);
    newBrands.splice(dropIndex, 0, dragged);
    setBrands(newBrands);
    setDraggedIndex(null);
    setDragOverIndex(null);
  };

  const usedCategories = Array.from(new Set(brands.flatMap((b) => b.categories)));
  const featuredCount = brands.filter((b) => b.featured).length;

  // Derived: published brands (those with a full case study) - featured pinned first, each group sorted alphabetically
  const filtered = (() => {
    const base =
      selectedCategory === 'All'
        ? brands
        : brands.filter((b) => b.categories.includes(selectedCategory));
    const published = base.filter((b) => b.caseStudy);
    const featured = published.filter((b) => b.featured).slice().sort(byName);
    const rest = published.filter((b) => !b.featured).slice().sort(byName);
    return [...featured, ...rest];
  })();

  // Brands still being written up (no full case study yet) - shown in the "Still Cooking" section
  const cookingBrands = (() => {
    const base =
      selectedCategory === 'All'
        ? brands
        : brands.filter((b) => b.categories.includes(selectedCategory));
    return base.filter((b) => !b.caseStudy).slice().sort(byName);
  })();

  // Open a project - full page for visitors, edit modal for the owner
  const openBrand = (brand: BrandData) => {
    if (isEditMode) {
      setSelectedBrand(brand);
      return;
    }
    navigate(`/projects/${brand.id}`);
  };

  const closeBrand = () => {
    setSelectedBrand(null);
    document.body.style.overflow = '';
  };

  return (
    <div className="min-h-screen bg-silver-50">
      <ScrollProgress />
      <Navigation />

      {/* Back to Top Button */}
      <button
        onClick={scrollToTop}
        aria-label="Back to top"
        className={`fixed bottom-8 right-6 z-[9998] w-12 h-12 flex items-center justify-center bg-silver-950 text-white rounded-full shadow-lg hover:bg-black hover:scale-110 transition-all duration-300 cursor-pointer whitespace-nowrap ${
          showBackToTop ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'
        }`}
      >
        <i className="ri-arrow-up-line text-xl"></i>
      </button>

      {/* Save Toast */}
      <div
        className={`fixed bottom-6 left-1/2 -translate-x-1/2 z-[9999] flex items-center gap-3 px-5 py-3 bg-silver-950 text-white text-sm font-medium rounded-full shadow-2xl transition-all duration-500 whitespace-nowrap ${
          saveToast ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'
        }`}
      >
        <div className="w-5 h-5 flex items-center justify-center bg-silver-200 rounded-full flex-shrink-0">
          <i className="ri-check-line text-xs text-silver-950"></i>
        </div>
        <span>All changes saved successfully!</span>
      </div>

      {/* Copy Link Toast */}
      <div
        className={`fixed top-20 left-1/2 -translate-x-1/2 z-[9999] flex items-center gap-2 px-5 py-3 bg-silver-950 text-white text-sm font-medium rounded-full shadow-2xl transition-all duration-300 whitespace-nowrap ${
          copyToast !== null ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-2 pointer-events-none'
        }`}
      >
        <div className="w-5 h-5 flex items-center justify-center">
          <i className="ri-links-line text-sm"></i>
        </div>
        <span>Link copied to clipboard!</span>
      </div>

      {/* Auth Modal */}
      {showAuthModal && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/40 backdrop-blur-sm px-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-sm p-8 relative border border-silver-200">
            <button
              onClick={() => setShowAuthModal(false)}
              className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-full hover:bg-silver-100 transition-colors cursor-pointer"
            >
              <i className="ri-close-line text-lg text-silver-600"></i>
            </button>
            <div className="w-12 h-12 flex items-center justify-center bg-silver-100 rounded-full mb-5 mx-auto">
              <i className="ri-lock-line text-xl text-silver-700"></i>
            </div>
            <h2 className="text-xl font-semibold text-silver-950 text-center mb-1">Owner Access Only</h2>
            <p className="text-sm text-silver-600 text-center mb-6">Enter your email to unlock editing.</p>
            <form onSubmit={handleAuthSubmit} className="space-y-4">
              <div>
                <input
                  type="email"
                  value={authEmail}
                  onChange={(e) => { setAuthEmail(e.target.value); setAuthError(''); }}
                  placeholder="Enter your email"
                  className="w-full px-4 py-3 rounded-xl border border-silver-200 text-sm text-silver-950 bg-silver-50 focus:outline-none focus:border-silver-500 transition-colors"
                  autoFocus
                />
                {authError && (
                  <p className="mt-2 text-xs text-red-600 flex items-center gap-1">
                    <i className="ri-error-warning-line"></i>
                    {authError}
                  </p>
                )}
              </div>
              <button
                type="submit"
                className="w-full py-3 bg-silver-950 text-white rounded-xl text-sm font-medium hover:bg-black transition-colors cursor-pointer whitespace-nowrap"
              >
                Unlock Edit Mode
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Reset Confirmation Modal */}
      {showResetConfirm && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/40 backdrop-blur-sm px-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-6 relative border border-silver-200">
            <div className="w-14 h-14 flex items-center justify-center bg-red-50 rounded-full mb-4 mx-auto">
              <i className="ri-alert-line text-2xl text-red-600"></i>
            </div>
            <h2 className="text-xl font-semibold text-silver-950 text-center mb-2">Reset All Portfolio Data?</h2>
            <p className="text-sm text-silver-600 text-center mb-6">
              This will permanently delete all your edits and restore the original portfolio data. This action cannot be undone.
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setShowResetConfirm(false)}
                className="flex-1 px-4 py-3 bg-silver-100 text-silver-700 rounded-xl text-sm font-medium hover:bg-silver-200 transition-colors cursor-pointer whitespace-nowrap"
              >
                Cancel
              </button>
              <button
                onClick={handleResetData}
                className="flex-1 px-4 py-3 bg-red-600 text-white rounded-xl text-sm font-medium hover:bg-red-700 transition-colors cursor-pointer whitespace-nowrap"
              >
                Reset Data
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Page Header */}
      <div
        ref={headerRef}
        className={`pt-28 sm:pt-36 pb-8 px-4 sm:px-6 lg:px-10 transition-all duration-1000 ${
          headerVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}
      >
        <div className="max-w-7xl mx-auto">
          <button
            onClick={() => navigate('/')}
            className="flex items-center gap-2 text-sm text-silver-600 hover:text-silver-950 transition-colors mb-8 group cursor-pointer whitespace-nowrap"
          >
            <div className="w-7 h-7 flex items-center justify-center rounded-full bg-white border border-silver-200 group-hover:border-silver-400 transition-all">
              <i className="ri-arrow-left-line text-sm"></i>
            </div>
            <span className="font-medium">Back to Home</span>
          </button>

          {/* ── BIO / INTRO SECTION ── */}
          <div className="mb-8 relative">
            {editingBio ? (
              <div className="bg-white border border-silver-200 rounded-2xl p-5 sm:p-6 shadow-sm">
                <p className="text-xs font-semibold text-silver-700 uppercase tracking-widest mb-4">Editing Intro</p>
                <div className="space-y-3 mb-4">
                  <div>
                    <label className="text-xs text-silver-600 font-medium mb-1 block">Page Headline</label>
                    <input
                      value={bioHeadline}
                      onChange={(e) => setBioHeadline(e.target.value)}
                      className="w-full px-4 py-2 text-sm border border-silver-200 rounded-lg bg-silver-50 focus:outline-none focus:border-silver-500 text-silver-950"
                    />
                  </div>
                  <div>
                    <label className="text-xs text-silver-600 font-medium mb-1 block">Sub-headline / Roles</label>
                    <input
                      value={bioSubheadline}
                      onChange={(e) => setBioSubheadline(e.target.value)}
                      className="w-full px-4 py-2 text-sm border border-silver-200 rounded-lg bg-silver-50 focus:outline-none focus:border-silver-500 text-silver-950"
                    />
                  </div>
                  <div>
                    <label className="text-xs text-silver-600 font-medium mb-1 block">Bio Paragraph</label>
                    <textarea
                      value={bioParagraph}
                      onChange={(e) => setBioParagraph(e.target.value)}
                      rows={3}
                      className="w-full px-4 py-2 text-sm border border-silver-200 rounded-lg bg-silver-50 focus:outline-none focus:border-silver-500 resize-none text-silver-950"
                    />
                  </div>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={handleSaveBio}
                    className="px-5 py-2 bg-silver-950 text-white text-sm font-medium rounded-lg hover:bg-black transition-colors cursor-pointer whitespace-nowrap"
                  >
                    Save Intro
                  </button>
                  <button
                    onClick={() => { setBioHeadline(bio.headline); setBioSubheadline(bio.subheadline); setBioParagraph(bio.bio); setEditingBio(false); }}
                    className="px-5 py-2 bg-silver-100 text-silver-700 text-sm font-medium rounded-lg hover:bg-silver-200 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              <div className="group relative">
                <div className="inline-block px-4 py-1.5 bg-white border border-silver-200 rounded-full mb-5">
                  <span className="text-xs font-semibold text-silver-600 tracking-widest uppercase">Portfolio</span>
                </div>
                <h1 className="font-display font-medium text-ink-gradient mb-3 leading-tight
                  text-3xl xs:text-4xl sm:text-5xl md:text-6xl">
                  {bio.headline}
                </h1>
                <p className="text-sm font-medium text-silver-800 mb-3 tracking-wide">{bio.subheadline}</p>
                <p className="text-sm sm:text-base text-silver-600 max-w-2xl leading-relaxed">{bio.bio}</p>
                {isEditMode && (
                  <button
                    onClick={() => { setBioHeadline(bio.headline); setBioSubheadline(bio.subheadline); setBioParagraph(bio.bio); setEditingBio(true); }}
                    className="mt-4 flex items-center gap-1.5 px-4 py-2 bg-white border border-silver-200 hover:border-silver-400 text-silver-600 hover:text-silver-950 text-xs font-medium rounded-full transition-all cursor-pointer whitespace-nowrap shadow-sm"
                  >
                    <i className="ri-pencil-line text-sm"></i>
                    Edit Intro
                  </button>
                )}
              </div>
            )}
          </div>

          {/* Edit Controls */}
          <div className="flex items-center gap-3 flex-wrap">
            <button
              onClick={handleEditToggle}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium transition-all whitespace-nowrap cursor-pointer border ${
                isEditMode
                  ? 'bg-silver-950 text-white border-silver-950'
                  : 'bg-white text-silver-600 border-silver-200 hover:border-silver-500 hover:text-silver-950'
              }`}
            >
              <i className={`${isEditMode ? 'ri-check-line' : 'ri-edit-line'} text-base`}></i>
              <span>{isEditMode ? 'Done Editing' : 'Edit Portfolio'}</span>
            </button>

            {isEditMode && (
              <button
                onClick={handleSaveChanges}
                className="flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium bg-silver-950 text-white border border-silver-950 hover:bg-black transition-all whitespace-nowrap cursor-pointer"
              >
                <i className="ri-save-line text-base"></i>
                <span>Save Changes</span>
              </button>
            )}
          </div>

          {isEditMode && (
            <div className="mt-4 space-y-3">
              <div className="p-4 bg-white border border-silver-200 rounded-xl text-sm text-silver-600 flex items-start gap-2">
                <i className="ri-information-line text-base flex-shrink-0 mt-0.5"></i>
                <span>
                  Edit mode is on. Tap any brand to open and edit it. Use the <strong>★ Featured</strong> button to pin up to 3 brands to the top.
                  Drag cards to reorder. Click <strong>Save Changes</strong> to save.
                </span>
              </div>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setShowResetConfirm(true)}
                  className="flex items-center gap-2 px-4 py-2 bg-white text-silver-600 border border-silver-200 rounded-lg text-sm font-medium hover:bg-silver-100 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <i className="ri-restart-line text-base"></i>
                  <span>Reset All Data</span>
                </button>
                <p className="text-xs text-silver-500">Restore original portfolio data</p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Stats Bar */}
      <div className="px-4 sm:px-6 lg:px-10 mb-10 sm:mb-12">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-3">
          {[
            { value: '8+', label: 'Brands Served' },
            { value: '20M+', label: 'Total Reach Generated' },
            { value: '20+', label: 'Events Coordinated' },
            { value: '45%', label: 'Sales Growth' },
          ].map((stat) => (
            <div key={stat.label} className="bg-white rounded-xl p-4 text-center border border-silver-200">
              <div className="font-bold text-silver-950 mb-0.5 leading-none
                text-2xl xs:text-3xl">{stat.value}</div>
              <div className="text-silver-500 leading-tight text-xs sm:text-sm">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="px-4 sm:px-6 lg:px-10 mb-8 relative">
        <div className="max-w-7xl mx-auto relative">
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
            {ALL_CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`flex-shrink-0 px-4 py-2.5 rounded-full text-xs sm:text-sm font-medium transition-all whitespace-nowrap cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-silver-950 text-white'
                    : 'bg-white text-silver-600 border border-silver-200 hover:border-silver-400 hover:text-silver-950'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
          <div className="absolute right-0 top-0 bottom-2 w-10 bg-gradient-to-l from-silver-50 to-transparent pointer-events-none" />
        </div>
      </div>

      {/* Featured label */}
      {filtered.some((b) => b.featured) && (
        <div className="px-4 sm:px-6 lg:px-10 mb-3">
          <div className="max-w-7xl mx-auto flex items-center gap-2">
            <i className="ri-star-fill text-silver-500 text-sm" />
            <span className="text-xs font-semibold text-silver-500 uppercase tracking-widest">Featured Work</span>
            <div className="flex-1 h-px bg-silver-200" />
          </div>
        </div>
      )}

      {/* Brand Grid */}
      <div ref={gridRef} className="px-4 sm:px-6 lg:px-10 pb-16">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5 lg:gap-6">
            {filtered.map((brand, index) => {
              const actualIndex = brands.findIndex((b) => b.id === brand.id);
              const isDragging = draggedIndex === actualIndex;
              const isDropTarget = dragOverIndex === actualIndex;

              return (
                <div
                  key={brand.id}
                  draggable={isEditMode}
                  onDragStart={(e) => handleDragStart(e, brand.id)}
                  onDragEnd={handleDragEnd}
                  onDragOver={(e) => handleDragOver(e, brand.id)}
                  onDragLeave={handleDragLeave}
                  onDrop={(e) => handleDrop(e, brand.id)}
                  className={`group cursor-pointer transition-all duration-700 ${
                    gridVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
                  } ${isDragging ? 'opacity-50' : ''} ${isDropTarget ? 'scale-105' : ''}`}
                  style={{ transitionDelay: `${index * 55}ms` }}
                >
                  <div className={`bg-white rounded-2xl overflow-hidden border transition-all duration-300 hover:-translate-y-1 relative h-full flex flex-col ${
                    isDropTarget ? 'border-silver-900 border-2' : brand.featured ? 'border-silver-400 border-2' : 'border-silver-200 hover:border-silver-400'
                  }`}>

                    {/* Featured badge */}
                    {brand.featured && (
                      <div className="absolute top-2 left-2 z-10 flex items-center gap-1 px-2 py-0.5 bg-silver-950 text-white text-[10px] font-bold rounded-full whitespace-nowrap">
                        <i className="ri-star-fill text-[10px]" />
                        <span>Featured</span>
                      </div>
                    )}

                    {/* Cover Image */}
                    <div className={`relative w-full overflow-hidden bg-silver-100 flex-shrink-0 ${brand.keepColor ? 'brand-color' : ''}
                      h-40 xs:h-44 sm:h-48 lg:h-52`}>
                      {isEditMode && (
                        <div className={`absolute z-10 w-7 h-7 flex items-center justify-center bg-white/90 border border-silver-200 rounded-lg cursor-move ${brand.featured ? 'top-2 left-16' : 'top-2 left-2'}`}>
                          <i className="ri-drag-move-2-line text-base text-silver-700" />
                        </div>
                      )}
                      <img
                        src={brand.coverImage}
                        alt={brand.name}
                        className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                        <div className="w-9 h-9 flex items-center justify-center bg-white rounded-full transform scale-0 group-hover:scale-100 transition-transform duration-300">
                          <i className="ri-eye-line text-base text-silver-950" />
                        </div>
                      </div>
                      <div className="absolute bottom-2 right-2 flex gap-1">
                        {brand.gallery.length > 0 && (
                          <div className="px-1.5 py-0.5 bg-black/50 text-white text-[10px] rounded-full flex items-center gap-0.5 whitespace-nowrap">
                            <i className="ri-image-line text-[10px]" />
                            <span>{brand.gallery.length + 1}</span>
                          </div>
                        )}
                        {(brand.videoGallery?.length || 0) > 0 && (
                          <div className="px-1.5 py-0.5 bg-black/50 text-white text-[10px] rounded-full flex items-center gap-0.5 whitespace-nowrap">
                            <i className="ri-video-line text-[10px]" />
                            <span>{brand.videoGallery?.length || 0}</span>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Card Content */}
                    <div className="p-4 sm:p-5 flex flex-col flex-1" onClick={() => openBrand(brand)}>
                      <div className="flex items-start justify-between gap-1.5 mb-1.5">
                        <h3 className="font-semibold text-silver-950 group-hover:text-silver-600 transition-colors leading-tight
                          text-sm sm:text-base">
                          {brand.name}
                        </h3>
                        <div className="flex flex-wrap gap-1 justify-end flex-shrink-0">
                          {brand.categories.slice(0, 1).map((cat) => (
                            <span key={cat} className={`text-[10px] xs:text-xs px-2 py-0.5 rounded-full font-medium whitespace-nowrap ${categoryChipClass}`}>
                              {cat}
                            </span>
                          ))}
                          {brand.categories.length > 1 && (
                            <span className="text-[10px] xs:text-xs px-2 py-0.5 rounded-full font-medium whitespace-nowrap bg-silver-100 text-silver-600 border border-silver-200">
                              +{brand.categories.length - 1}
                            </span>
                          )}
                        </div>
                      </div>
                      <p className="text-xs text-silver-500 font-medium mb-1.5">{brand.tagline}</p>
                      <p className="text-xs text-silver-600 line-clamp-2 leading-relaxed flex-1">{brand.description}</p>

                      {/* Footer */}
                      <div className="mt-3 flex items-center justify-between gap-2 pt-3 border-t border-silver-100">
                        <button
                          onClick={(e) => { e.stopPropagation(); openBrand(brand); }}
                          className="flex items-center gap-1 text-silver-950 text-xs font-medium cursor-pointer whitespace-nowrap"
                        >
                          <span>View case study</span>
                          <i className="ri-arrow-right-line text-sm group-hover:translate-x-0.5 transition-transform" />
                        </button>
                        <div className="flex items-center gap-1">
                          <button
                            onClick={(e) => { e.stopPropagation(); handleCopyLink(brand, e); }}
                            title="Copy shareable link"
                            className="w-7 h-7 flex items-center justify-center rounded-full bg-silver-50 hover:bg-silver-100 text-silver-500 hover:text-silver-950 transition-all cursor-pointer"
                          >
                            <i className="ri-links-line text-sm" />
                          </button>
                          {isEditMode && (
                            <button
                              onClick={(e) => { e.stopPropagation(); handleToggleFeatured(brand.id, e); }}
                              title={brand.featured ? 'Remove from featured' : featuredCount >= 3 ? 'Max 3 featured' : 'Pin as featured'}
                              className={`w-7 h-7 flex items-center justify-center rounded-full transition-all cursor-pointer ${
                                brand.featured
                                  ? 'bg-silver-950 text-white hover:bg-black'
                                  : featuredCount >= 3
                                  ? 'bg-silver-100 text-silver-300 cursor-not-allowed'
                                  : 'bg-silver-50 hover:bg-silver-200 text-silver-500 hover:text-silver-950'
                              }`}
                            >
                              <i className={`${brand.featured ? 'ri-star-fill' : 'ri-star-line'} text-sm`} />
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {filtered.length === 0 && cookingBrands.length === 0 && (
            <div className="text-center py-20">
              <div className="w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <i className="ri-folder-open-line text-5xl text-silver-300"></i>
              </div>
              <p className="text-silver-500">No brands found in this category.</p>
            </div>
          )}
        </div>
      </div>

      <StillCookingSection brands={cookingBrands} onOpen={openBrand} />

      <ContactSection />

      {isEditMode && selectedBrand && (
        <BrandDetailModal
          brand={selectedBrand}
          onClose={closeBrand}
          onUpdate={handleUpdate}
          isEditMode={isEditMode}
          allCategories={usedCategories}
        />
      )}
    </div>
  );
}