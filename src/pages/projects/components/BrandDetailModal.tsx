import { useState, useRef, useEffect } from 'react';
import CaseStudyBlog from './CaseStudyBlog';

export interface GalleryPhoto {
  url: string;
  caption: string;
}

export interface VideoGallery {
  url: string;
  title: string;
  thumbnail?: string;
  isLocal?: boolean;
}

export interface CaseStudyMeta {
  label: string;
  value: string;
}

export interface CaseStudySection {
  heading: string;
  body: string[];
}

export interface CaseStudyImpact {
  heading: string;
  stats: { value: string; label: string }[];
  body: string[];
}

export interface CaseStudy {
  title: string;
  disciplines: string[];
  meta: CaseStudyMeta[];
  sections: CaseStudySection[];
  impact: CaseStudyImpact;
  /** Optional key-deliverables grid rendered between the impact and closing blocks. */
  deliverables?: { title: string; description: string }[];
  /** Optional closing section rendered after the impact block (e.g. a takeaway). */
  closing?: CaseStudySection;
}

export interface BrandData {
  id: number;
  name: string;
  categories: string[];
  tagline: string;
  description: string;
  fullDescription: string;
  logo: string;
  coverImage: string;
  coverCaption: string;
  gallery: GalleryPhoto[];
  videoGallery: VideoGallery[];
  website?: string;
  achievements: string[];
  links?: { label: string; url: string }[];
  featured?: boolean;
  /** When true, this brand's imagery keeps its original colours (opts out of the monochrome theme). */
  keepColor?: boolean;
  caseStudy?: CaseStudy;
}

interface BrandDetailModalProps {
  brand: BrandData;
  onClose: () => void;
  onUpdate: (brandId: number, updated: Partial<BrandData>) => void;
  isEditMode: boolean;
  allCategories: string[];
}

const ALL_CATEGORY_OPTIONS = [
  'Brand Strategy',
  'Campaign',
  'Experiential',
  'Community Building',
  'PR & Media',
  'Influencer Marketing',
  'Content Creation',
  'Performance Marketing',
];

export default function BrandDetailModal({
  brand,
  onClose,
  onUpdate,
  isEditMode,
  allCategories,
}: BrandDetailModalProps) {
  const [activeImage, setActiveImage] = useState(0);
  const [activeTab, setActiveTab] = useState<'overview' | 'photos' | 'videos' | 'contact'>('overview');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [videoPlayerUrl, setVideoPlayerUrl] = useState<string | null>(null);
  const [videoPlayerIsLocal, setVideoPlayerIsLocal] = useState(false);
  const [imgLoading, setImgLoading] = useState(true);
  const [imgError, setImgError] = useState(false);

  // Contact form states
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactMessage, setContactMessage] = useState('');
  const [contactSubmitting, setContactSubmitting] = useState(false);
  const [contactStatus, setContactStatus] = useState<'idle' | 'success' | 'error'>('idle');

  // Edit states
  const [editingField, setEditingField] = useState<string | null>(null);
  const [nameVal, setNameVal] = useState(brand.name);
  const [taglineVal, setTaglineVal] = useState(brand.tagline);
  const [descVal, setDescVal] = useState(brand.fullDescription);
  const [coverCaptionVal, setCoverCaptionVal] = useState(brand.coverCaption || '');
  const [achievementsVal, setAchievementsVal] = useState<string[]>(brand.achievements);
  const [newAchievement, setNewAchievement] = useState('');
  const [selectedCategories, setSelectedCategories] = useState<string[]>(brand.categories);
  const [showCategoryEdit, setShowCategoryEdit] = useState(false);
  const [newCategoryInput, setNewCategoryInput] = useState('');
  const [websiteVal, setWebsiteVal] = useState(brand.website || '');
  const [websiteError, setWebsiteError] = useState('');

  // Logo edit
  const [showLogoEdit, setShowLogoEdit] = useState(false);
  const [logoInput, setLogoInput] = useState('');
  const logoFileRef = useRef<HTMLInputElement>(null);

  // Cover image edit
  const [showCoverEdit, setShowCoverEdit] = useState(false);
  const [coverInput, setCoverInput] = useState('');
  const coverFileRef = useRef<HTMLInputElement>(null);

  // Gallery edit
  const [showGalleryEdit, setShowGalleryEdit] = useState(false);
  const [galleryInput, setGalleryInput] = useState('');
  const [galleryCaption, setGalleryCaption] = useState('');
  const [editingCaptionIdx, setEditingCaptionIdx] = useState<number | null>(null);
  const [captionEditVal, setCaptionEditVal] = useState('');
  const galleryFileRef = useRef<HTMLInputElement>(null);

  // Video edit
  const [showVideoEdit, setShowVideoEdit] = useState(false);
  const [videoUrlInput, setVideoUrlInput] = useState('');
  const [videoTitleInput, setVideoTitleInput] = useState('');
  const [videoThumbnailInput, setVideoThumbnailInput] = useState('');
  const [videoUploadMode, setVideoUploadMode] = useState<'url' | 'file'>('url');
  const videoFileRef = useRef<HTMLInputElement>(null);
  const [videoUploadProgress, setVideoUploadProgress] = useState(false);

  // Always derive allImages fresh from current brand prop
  const allImages: { url: string; caption: string }[] = [
    { url: brand.coverImage, caption: brand.coverCaption || '' },
    ...brand.gallery,
  ];

  // Reset activeImage if it goes out of bounds after gallery changes
  useEffect(() => {
    if (activeImage >= allImages.length) {
      setActiveImage(0);
    }
  }, [allImages.length, activeImage]);

  // Reset loading/error state whenever the active image URL changes
  useEffect(() => {
    setImgLoading(true);
    setImgError(false);
  }, [allImages[activeImage]?.url]);

  // Preload next image for faster navigation
  useEffect(() => {
    if (allImages.length > 1) {
      const nextIndex = (activeImage + 1) % allImages.length;
      const nextImg = new Image();
      nextImg.src = allImages[nextIndex]?.url;
    }
  }, [activeImage, allImages]);

  // ── Helpers ──────────────────────────────────────────────────────────────

  const save = (partial: Partial<BrandData>) => onUpdate(brand.id, partial);

  const fileToBase64 = (file: File): Promise<string> =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });

  const handleLogoFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const base64 = await fileToBase64(file);
      save({ logo: base64 });
      setShowLogoEdit(false);
    }
    e.target.value = '';
  };

  const handleLogoUrl = () => {
    if (logoInput.trim()) { save({ logo: logoInput.trim() }); setLogoInput(''); setShowLogoEdit(false); }
  };

  const handleCoverFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const base64 = await fileToBase64(file);
      save({ coverImage: base64 });
      setShowCoverEdit(false);
      setActiveImage(0);
    }
    e.target.value = '';
  };

  const handleCoverUrl = () => {
    if (coverInput.trim()) { save({ coverImage: coverInput.trim() }); setCoverInput(''); setShowCoverEdit(false); setActiveImage(0); }
  };

  const handleGalleryFiles = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (files.length > 0) {
      const newPhotos: GalleryPhoto[] = await Promise.all(
        files.map(async (f) => ({ url: await fileToBase64(f), caption: '' }))
      );
      save({ gallery: [...brand.gallery, ...newPhotos] });
    }
    e.target.value = '';
  };

  const handleAddGalleryUrl = () => {
    if (galleryInput.trim()) {
      save({ gallery: [...brand.gallery, { url: galleryInput.trim(), caption: galleryCaption.trim() }] });
      setGalleryInput('');
      setGalleryCaption('');
    }
  };

  const handleRemoveGallery = (idx: number) => {
    const updated = brand.gallery.filter((_, i) => i !== idx);
    save({ gallery: updated });
    if (activeImage > 0 && activeImage >= updated.length + 1) setActiveImage(updated.length);
  };

  const handleSaveCaption = (idx: number) => {
    if (idx === 0) {
      save({ coverCaption: captionEditVal });
    } else {
      const updated = brand.gallery.map((p, i) =>
        i === idx - 1 ? { ...p, caption: captionEditVal } : p
      );
      save({ gallery: updated });
    }
    setEditingCaptionIdx(null);
  };

  const toggleCategory = (cat: string) => {
    const next = selectedCategories.includes(cat)
      ? selectedCategories.filter((c) => c !== cat)
      : [...selectedCategories, cat];
    setSelectedCategories(next);
    save({ categories: next });
  };

  const addCustomCategory = () => {
    const trimmed = newCategoryInput.trim();
    if (trimmed && !selectedCategories.includes(trimmed)) {
      const next = [...selectedCategories, trimmed];
      setSelectedCategories(next);
      save({ categories: next });
    }
    setNewCategoryInput('');
  };

  const handleSaveWebsite = () => {
    const trimmed = websiteVal.trim();
    if (!trimmed) {
      save({ website: undefined });
      setEditingField(null);
      setWebsiteError('');
      return;
    }
    if (!trimmed.startsWith('http://') && !trimmed.startsWith('https://')) {
      setWebsiteError('URL must start with http:// or https://');
      return;
    }
    try {
      new URL(trimmed);
      save({ website: trimmed });
      setEditingField(null);
      setWebsiteError('');
    } catch {
      setWebsiteError('Please enter a valid URL');
    }
  };

  // ── Video helpers ─────────────────────────────────────────────────────────

  const handleVideoFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!videoTitleInput.trim()) {
      setVideoTitleInput(file.name.replace(/\.[^/.]+$/, ''));
    }
    setVideoUploadProgress(true);
    try {
      const base64 = await fileToBase64(file);
      const newVideo: VideoGallery = {
        url: base64,
        title: videoTitleInput.trim() || file.name.replace(/\.[^/.]+$/, ''),
        isLocal: true,
      };
      save({ videoGallery: [...(brand.videoGallery || []), newVideo] });
      setVideoTitleInput('');
      setShowVideoEdit(false);
    } finally {
      setVideoUploadProgress(false);
    }
    e.target.value = '';
  };

  const handleAddVideo = () => {
    if (videoUrlInput.trim() && videoTitleInput.trim()) {
      const newVideo: VideoGallery = {
        url: videoUrlInput.trim(),
        title: videoTitleInput.trim(),
        thumbnail: videoThumbnailInput.trim() || undefined,
        isLocal: false,
      };
      save({ videoGallery: [...(brand.videoGallery || []), newVideo] });
      setVideoUrlInput('');
      setVideoTitleInput('');
      setVideoThumbnailInput('');
    }
  };

  const handleRemoveVideo = (idx: number) => {
    const updated = (brand.videoGallery || []).filter((_, i) => i !== idx);
    save({ videoGallery: updated });
  };

  // ── Contact form ──────────────────────────────────────────────────────────

  const handleContactSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (contactMessage.length > 500) return;
    setContactSubmitting(true);
    setContactStatus('idle');
    try {
      const formData = new URLSearchParams();
      formData.append('name', contactName);
      formData.append('email', contactEmail);
      formData.append('brand', brand.name);
      formData.append('message', contactMessage);
      const res = await fetch('https://readdy.ai/api/form/d6lfr1tv117fnkj2gp4g', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: formData.toString(),
      });
      if (res.ok) {
        setContactStatus('success');
        setContactName('');
        setContactEmail('');
        setContactMessage('');
      } else {
        setContactStatus('error');
      }
    } catch {
      setContactStatus('error');
    } finally {
      setContactSubmitting(false);
    }
  };

  // ── Misc helpers ──────────────────────────────────────────────────────────

  const categoryColorMap: Record<string, string> = {
    'Brand Strategy': 'bg-silver-200/10 text-[#AEB6C1] border-silver-300/20',
    'Campaign': 'bg-silver-200/10 text-[#AEB6C1] border-silver-300/20',
    'Experiential': 'bg-silver-200/10 text-[#AEB6C1] border-silver-300/20',
    'Community Building': 'bg-silver-200/10 text-[#AEB6C1] border-silver-300/20',
    'PR & Media': 'bg-silver-200/10 text-[#AEB6C1] border-silver-300/20',
    'Influencer Marketing': 'bg-silver-200/10 text-[#AEB6C1] border-silver-300/20',
    'Content Creation': 'bg-silver-200/10 text-[#AEB6C1] border-silver-300/20',
    'Performance Marketing': 'bg-silver-200/10 text-[#AEB6C1] border-silver-300/20',
  };

  const getCatColor = (cat: string) => categoryColorMap[cat] || 'bg-silver-200/10 text-[#AEB6C1] border-silver-300/20';

  const extractVideoId = (url: string): { type: 'youtube' | 'vimeo' | 'direct' | 'local'; id: string } | null => {
    if (url.startsWith('data:video')) return { type: 'local', id: url };
    const ytRegex = /(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|shorts\/|.*[?&]v=)|youtu\.be\/)([^"&?\/\s]{11})/;
    const ytMatch = url.match(ytRegex);
    if (ytMatch) return { type: 'youtube', id: ytMatch[1] };
    const vimeoRegex = /vimeo\.com\/(?:.*\/)?(\d+)/;
    const vimeoMatch = url.match(vimeoRegex);
    if (vimeoMatch) return { type: 'vimeo', id: vimeoMatch[1] };
    if (url.match(/\.(mp4|webm|ogg)$/i)) return { type: 'direct', id: url };
    return null;
  };

  const getVideoThumbnail = (video: VideoGallery): string => {
    if (video.thumbnail) return video.thumbnail;
    if (video.isLocal || video.url.startsWith('data:video')) {
      return 'https://readdy.ai/api/search-image?query=video%20file%20upload%20local%20device%20minimal%20dark%20thumbnail%20with%20play%20button%20clean%20design&width=480&height=270&seq=local-vid-thumb&orientation=landscape';
    }
    const parsed = extractVideoId(video.url);
    if (parsed?.type === 'youtube') {
      return `https://img.youtube.com/vi/${parsed.id}/maxresdefault.jpg`;
    }
    return 'https://readdy.ai/api/search-image?query=video%20placeholder%20thumbnail%20with%20play%20button%20modern%20minimal%20design&width=480&height=270&seq=vimeo-thumb&orientation=landscape';
  };

  const getVideoEmbedUrl = (video: VideoGallery): string => {
    if (video.isLocal || video.url.startsWith('data:video')) return video.url;
    const parsed = extractVideoId(video.url);
    if (parsed?.type === 'youtube') return `https://www.youtube.com/embed/${parsed.id}`;
    if (parsed?.type === 'vimeo') return `https://player.vimeo.com/video/${parsed.id}`;
    return video.url;
  };

  const openLightbox = (index: number) => {
    setLightboxIndex(index);
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
    document.body.style.overflow = '';
  };

  const openVideoPlayer = (url: string, isLocal = false) => {
    setVideoPlayerUrl(url);
    setVideoPlayerIsLocal(isLocal);
    document.body.style.overflow = 'hidden';
  };

  const closeVideoPlayer = () => {
    setVideoPlayerUrl(null);
    setVideoPlayerIsLocal(false);
    document.body.style.overflow = '';
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-0 sm:p-4 bg-black/85 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className={`relative bg-[#15171B] w-full h-full sm:h-auto sm:max-w-5xl sm:max-h-[96vh] overflow-y-auto sm:rounded-2xl shadow-2xl ${brand.keepColor ? 'brand-color' : ''}`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Hidden file inputs */}
        <input ref={logoFileRef} type="file" accept="image/*" className="hidden" onChange={handleLogoFile} />
        <input ref={coverFileRef} type="file" accept="image/*" className="hidden" onChange={handleCoverFile} />
        <input ref={galleryFileRef} type="file" accept="image/*" multiple className="hidden" onChange={handleGalleryFiles} />
        <input ref={videoFileRef} type="file" accept="video/*" className="hidden" onChange={handleVideoFile} />

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 sm:top-4 sm:right-4 z-20 w-11 h-11 sm:w-10 sm:h-10 flex items-center justify-center bg-silver-100/90 text-[#0A0A0A] hover:bg-[#0A0A0A] hover:text-white rounded-full shadow-md transition-all cursor-pointer whitespace-nowrap"
        >
          <i className="ri-close-line text-2xl sm:text-xl"></i>
        </button>

        {/* Tab Navigation */}
        <div className="sticky top-0 z-10 bg-[#15171B] border-b border-[#2A2D33] pl-2 xs:pl-3 sm:pl-6 pr-14 sm:pr-6 pt-3 sm:pt-4">
          <div className="flex gap-1 mb-0 overflow-x-auto scrollbar-hide">
            {(['overview', 'photos', 'videos', 'contact'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`flex-shrink-0 flex-1 sm:flex-none px-2 xs:px-3 sm:px-6 py-2.5 sm:py-3 text-xs sm:text-sm font-medium rounded-t-xl transition-all whitespace-nowrap cursor-pointer ${
                  activeTab === tab
                    ? 'bg-[#DFE3E9] text-[#0A0A0A]'
                    : 'bg-[#1A1D23] text-[#949DA9] hover:bg-[#2A2D33]'
                }`}
              >
                <i className={`${
                  tab === 'overview' ? 'ri-file-text-line' :
                  tab === 'photos' ? 'ri-image-line' :
                  tab === 'videos' ? 'ri-video-line' :
                  'ri-mail-send-line'
                } mr-1.5`}></i>
                <span className="hidden sm:inline">{tab.charAt(0).toUpperCase() + tab.slice(1)}</span>
                <span className="sm:hidden">{tab === 'overview' ? 'Info' : tab === 'contact' ? 'Contact' : tab.charAt(0).toUpperCase() + tab.slice(1)}</span>
                {tab === 'photos' && brand.gallery.length > 0 && (
                  <span className="ml-1 sm:ml-1.5 px-1 xs:px-1.5 py-0.5 bg-silver-200/20 rounded-full text-[10px] sm:text-xs">{brand.gallery.length + 1}</span>
                )}
                {tab === 'videos' && (brand.videoGallery?.length || 0) > 0 && (
                  <span className="ml-1 sm:ml-1.5 px-1 xs:px-1.5 py-0.5 bg-silver-200/20 rounded-full text-[10px] sm:text-xs">{brand.videoGallery?.length || 0}</span>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* ── OVERVIEW TAB ── */}
        {activeTab === 'overview' && (
          <>
            {/* MAIN IMAGE VIEWER */}
            <div className="relative w-full bg-black sm:rounded-t-2xl overflow-hidden min-h-[220px] xs:min-h-[280px] sm:min-h-[360px] max-h-[520px]">
              {imgLoading && !imgError && (
                <div className="absolute inset-0 bg-gradient-to-r from-[#1A1D23] via-[#2A2D33] to-[#1A1D23] animate-pulse z-10">
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent animate-shimmer"></div>
                </div>
              )}
              {imgError && (
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#1A1D23] z-10 gap-2">
                  <i className="ri-image-2-line text-4xl text-[#949DA9]/30"></i>
                  <p className="text-xs text-[#949DA9]/50">Image could not be loaded</p>
                </div>
              )}
              <img
                key={allImages[activeImage]?.url}
                src={allImages[activeImage]?.url}
                alt={allImages[activeImage]?.caption || brand.name}
                className={`w-full h-full object-contain transition-opacity duration-300 min-h-[220px] xs:min-h-[280px] sm:min-h-[360px] max-h-[520px] ${imgLoading || imgError ? 'opacity-0' : 'opacity-100'}`}
                decoding="async"
                onLoad={() => { setImgLoading(false); setImgError(false); }}
                onError={() => { setImgLoading(false); setImgError(true); }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent pointer-events-none"></div>

              <div className="absolute top-3 left-3 sm:top-4 sm:left-4 flex flex-wrap gap-1.5">
                {(brand.categories || []).map((cat) => (
                  <span key={cat} className="px-2.5 sm:px-3 py-1 bg-[#DFE3E9] text-[#0A0A0A] text-xs font-semibold rounded-full whitespace-nowrap shadow">
                    {cat}
                  </span>
                ))}
                {isEditMode && (
                  <button
                    onClick={() => setShowCategoryEdit((v) => !v)}
                    className="px-2.5 sm:px-3 py-1 bg-silver-200/20 hover:bg-silver-200/40 text-white text-xs font-semibold rounded-full whitespace-nowrap border border-silver-300/40 transition-all cursor-pointer"
                  >
                    <i className="ri-edit-line mr-1"></i>Edit
                  </button>
                )}
              </div>

              {isEditMode && (
                <button
                  onClick={() => setShowCoverEdit((v) => !v)}
                  className="absolute top-3 right-16 sm:top-4 sm:right-14 z-10 flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 bg-black/50 text-white hover:bg-[#DFE3E9] hover:text-[#0A0A0A] text-xs font-medium rounded-full border border-silver-300/30 transition-all cursor-pointer whitespace-nowrap"
                >
                  <i className="ri-image-edit-line text-sm"></i>
                  <span className="hidden sm:inline">Change Cover</span>
                </button>
              )}

              {allImages.length > 1 && (
                <>
                  <button
                    onClick={() => setActiveImage((p) => (p === 0 ? allImages.length - 1 : p - 1))}
                    className="absolute left-2 sm:left-3 top-1/2 -translate-y-1/2 w-11 h-11 sm:w-10 sm:h-10 flex items-center justify-center bg-silver-100/80 hover:bg-[#15171B] rounded-full shadow-lg transition-all cursor-pointer whitespace-nowrap"
                  >
                    <i className="ri-arrow-left-s-line text-2xl text-[#0A0A0A]"></i>
                  </button>
                  <button
                    onClick={() => setActiveImage((p) => (p === allImages.length - 1 ? 0 : p + 1))}
                    className="absolute right-2 sm:right-3 top-1/2 -translate-y-1/2 w-11 h-11 sm:w-10 sm:h-10 flex items-center justify-center bg-silver-100/80 hover:bg-[#15171B] rounded-full shadow-lg transition-all cursor-pointer whitespace-nowrap"
                  >
                    <i className="ri-arrow-right-s-line text-2xl text-[#0A0A0A]"></i>
                  </button>
                </>
              )}

              <div className="absolute bottom-3 right-3 sm:bottom-4 sm:right-4 px-3 py-1 bg-black/60 text-white text-xs rounded-full whitespace-nowrap font-medium">
                {activeImage + 1} / {allImages.length}
              </div>

              <div className="absolute bottom-3 left-3 right-16 sm:bottom-4 sm:left-4 sm:right-20">
                {editingCaptionIdx === activeImage && isEditMode ? (
                  <div className="flex gap-2" onClick={(e) => e.stopPropagation()}>
                    <input
                      autoFocus
                      value={captionEditVal}
                      onChange={(e) => setCaptionEditVal(e.target.value)}
                      placeholder="Add a caption..."
                      className="flex-1 px-3 py-1.5 text-sm bg-black/70 text-white border border-silver-300/40 rounded-lg focus:outline-none focus:border-white placeholder-white/50"
                    />
                    <button onClick={() => handleSaveCaption(activeImage)} className="px-3 py-1.5 bg-[#DFE3E9] text-[#0A0A0A] text-xs rounded-lg hover:bg-[#EFF1F5] transition-colors cursor-pointer whitespace-nowrap">Save</button>
                    <button onClick={() => setEditingCaptionIdx(null)} className="hidden sm:block px-3 py-1.5 bg-silver-200/20 text-white text-xs rounded-lg hover:bg-silver-200/30 transition-colors cursor-pointer whitespace-nowrap">Cancel</button>
                  </div>
                ) : (
                  <div className="flex items-end gap-2">
                    {allImages[activeImage]?.caption && (
                      <p className="text-white text-xs sm:text-sm font-medium drop-shadow-lg bg-black/30 px-2 sm:px-3 py-1 rounded-lg">
                        {allImages[activeImage].caption}
                      </p>
                    )}
                    {isEditMode && (
                      <button
                        onClick={() => { setEditingCaptionIdx(activeImage); setCaptionEditVal(allImages[activeImage]?.caption || ''); }}
                        className="flex items-center gap-1 px-2 sm:px-2.5 py-1 bg-black/40 hover:bg-black/60 text-white text-xs rounded-lg border border-silver-300/30 transition-all cursor-pointer whitespace-nowrap"
                      >
                        <i className="ri-pencil-line text-xs"></i>
                        <span className="hidden sm:inline">{allImages[activeImage]?.caption ? 'Edit caption' : 'Add caption'}</span>
                      </button>
                    )}
                  </div>
                )}
              </div>
            </div>

            {/* Cover Edit Panel */}
            {isEditMode && showCoverEdit && (
              <div className="px-4 sm:px-6 py-4 bg-[#DFE3E9]/10 border-b border-[#DFE3E9]/30">
                <p className="text-sm font-semibold text-[#EFF1F5] mb-3">Change Cover / Main Photo</p>
                <button onClick={() => coverFileRef.current?.click()} className="w-full flex items-center justify-center gap-2 px-4 py-3 mb-3 bg-[#DFE3E9] text-[#0A0A0A] text-sm font-medium rounded-lg hover:bg-[#EFF1F5] transition-colors cursor-pointer whitespace-nowrap">
                  <i className="ri-upload-2-line text-base"></i>Upload from Device
                </button>
                <div className="flex items-center gap-2 mb-3">
                  <div className="flex-1 h-px bg-[#DFE3E9]/30"></div>
                  <span className="text-xs text-[#C7CDD6]">or paste a URL</span>
                  <div className="flex-1 h-px bg-[#DFE3E9]/30"></div>
                </div>
                <div className="flex flex-col sm:flex-row gap-2">
                  <input type="text" value={coverInput} onChange={(e) => setCoverInput(e.target.value)} placeholder="https://example.com/cover.jpg" className="flex-1 px-3 py-2 text-sm border border-[#DFE3E9]/30 rounded-lg focus:outline-none focus:border-[#DFE3E9]" />
                  <button onClick={handleCoverUrl} className="px-4 py-2 bg-[#DFE3E9] text-[#0A0A0A] text-sm rounded-lg hover:bg-[#EFF1F5] transition-colors cursor-pointer whitespace-nowrap">Save</button>
                </div>
                <button onClick={() => setShowCoverEdit(false)} className="mt-2 text-xs text-[#C7CDD6] hover:text-[#DFE3E9] cursor-pointer whitespace-nowrap">Cancel</button>
              </div>
            )}

            {/* Category Edit Panel */}
            {isEditMode && showCategoryEdit && (
              <div className="px-4 sm:px-6 py-4 bg-[#1A1D23] border-b border-[#2A2D33]">
                <p className="text-sm font-semibold text-[#EFF1F5] mb-3">Edit Categories (select all that apply)</p>
                <div className="flex flex-wrap gap-2 mb-3">
                  {ALL_CATEGORY_OPTIONS.map((cat) => (
                    <button key={cat} onClick={() => toggleCategory(cat)} className={`px-3 py-1.5 text-xs font-medium rounded-full border transition-all cursor-pointer whitespace-nowrap ${selectedCategories.includes(cat) ? 'bg-[#DFE3E9] text-[#0A0A0A] border-[#DFE3E9]' : 'bg-[#15171B] text-[#949DA9] border-[#2A2D33] hover:border-[#DFE3E9]'}`}>
                      {selectedCategories.includes(cat) && <i className="ri-check-line mr-1"></i>}{cat}
                    </button>
                  ))}
                </div>
                <div className="flex flex-col sm:flex-row gap-2 mb-2">
                  <input type="text" value={newCategoryInput} onChange={(e) => setNewCategoryInput(e.target.value)} placeholder="Add custom category..." className="flex-1 px-3 py-2 text-sm border border-[#2A2D33] rounded-lg focus:outline-none focus:border-[#DFE3E9]" />
                  <button onClick={addCustomCategory} className="px-4 py-2 bg-[#DFE3E9] text-[#0A0A0A] text-sm rounded-lg hover:bg-[#EFF1F5] transition-colors cursor-pointer whitespace-nowrap">Add</button>
                </div>
                <button onClick={() => setShowCategoryEdit(false)} className="text-xs text-[#949DA9] hover:text-[#DFE3E9] cursor-pointer whitespace-nowrap">Done</button>
              </div>
            )}

            {/* THUMBNAIL STRIP */}
            <div className="flex gap-2 px-4 sm:px-6 py-3 overflow-x-auto bg-[#1A1D23] border-b border-[#2A2D33]">
              {allImages.map((img, i) => (
                <button key={`${img.url}-${i}`} onClick={() => setActiveImage(i)} className={`relative flex-shrink-0 rounded-xl overflow-hidden border-2 transition-all cursor-pointer ${activeImage === i ? 'border-[#DFE3E9] shadow-md' : 'border-transparent opacity-60 hover:opacity-100'}`} style={{ width: '90px', height: '68px' }}>
                  <img src={img.url} alt="" className="w-full h-full object-cover object-top" loading={i < 3 ? 'eager' : 'lazy'} decoding="async" />
                  {img.caption && (
                    <div className="absolute bottom-0 left-0 right-0 bg-black/50 px-1 py-0.5">
                      <p className="text-white text-[9px] truncate">{img.caption}</p>
                    </div>
                  )}
                </button>
              ))}
              {isEditMode && (
                <button onClick={() => setShowGalleryEdit((v) => !v)} className="flex-shrink-0 rounded-xl border-2 border-dashed border-[#DFE3E9] flex flex-col items-center justify-center text-[#DFE3E9] hover:bg-[#DFE3E9]/10 transition-all cursor-pointer whitespace-nowrap" style={{ width: '90px', height: '68px' }}>
                  <i className="ri-add-line text-xl"></i>
                  <span className="text-[9px] font-medium">Add Photo</span>
                </button>
              )}
            </div>

            {/* Gallery Edit Panel */}
            {isEditMode && showGalleryEdit && (
              <div className="px-4 sm:px-6 py-4 bg-[#1A1D23] border-b border-[#2A2D33]">
                <p className="text-sm font-semibold text-[#EFF1F5] mb-3">Manage Gallery Photos</p>
                <button onClick={() => galleryFileRef.current?.click()} className="w-full flex items-center justify-center gap-2 px-4 py-3 mb-3 bg-[#DFE3E9] text-[#0A0A0A] text-sm font-medium rounded-lg hover:bg-[#EFF1F5] transition-colors cursor-pointer whitespace-nowrap">
                  <i className="ri-image-add-line text-base"></i>Upload Photos from Device
                </button>
                <div className="flex items-center gap-2 mb-3">
                  <div className="flex-1 h-px bg-[#2A2D33]"></div>
                  <span className="text-xs text-[#949DA9]">or paste a URL</span>
                  <div className="flex-1 h-px bg-[#2A2D33]"></div>
                </div>
                <div className="flex flex-col gap-2 mb-4">
                  <input type="text" value={galleryInput} onChange={(e) => setGalleryInput(e.target.value)} placeholder="https://example.com/photo.jpg" className="w-full px-3 py-2 text-sm border border-[#2A2D33] rounded-lg focus:outline-none focus:border-[#DFE3E9]" />
                  <input type="text" value={galleryCaption} onChange={(e) => setGalleryCaption(e.target.value)} placeholder="Caption (optional)" className="w-full px-3 py-2 text-sm border border-[#2A2D33] rounded-lg focus:outline-none focus:border-[#DFE3E9]" />
                  <button onClick={handleAddGalleryUrl} className="w-full px-4 py-2 bg-[#DFE3E9] text-[#0A0A0A] text-sm rounded-lg hover:bg-[#EFF1F5] transition-colors cursor-pointer whitespace-nowrap">Add</button>
                </div>
                {brand.gallery.length > 0 && (
                  <div className="space-y-2 max-h-48 overflow-y-auto">
                    <p className="text-xs text-[#949DA9] font-medium">Gallery photos ({brand.gallery.length}):</p>
                    {brand.gallery.map((photo, i) => (
                      <div key={i} className="flex items-center gap-2 bg-[#15171B] rounded-lg px-3 py-2 border border-[#2A2D33]">
                        <img src={photo.url} alt="" className="w-12 h-9 object-cover rounded flex-shrink-0" />
                        <div className="flex-1 min-w-0">
                          <p className="text-xs text-[#949DA9] truncate">{photo.url.startsWith('data:') ? 'Uploaded photo' : photo.url}</p>
                        </div>
                        <button onClick={() => handleRemoveGallery(i)} className="w-7 h-7 flex items-center justify-center text-[#DFE3E9] hover:bg-[#DFE3E9]/10 rounded transition-all cursor-pointer whitespace-nowrap flex-shrink-0">
                          <i className="ri-delete-bin-line text-sm"></i>
                        </button>
                      </div>
                    ))}
                  </div>
                )}
                <button onClick={() => setShowGalleryEdit(false)} className="mt-3 text-sm text-[#949DA9] hover:text-[#DFE3E9] transition-colors cursor-pointer whitespace-nowrap">Done</button>
              </div>
            )}

            {/* CONTENT */}
            <div className="p-4 sm:p-6 md:p-8">
              {/* Brand Header */}
              <div className="flex items-start gap-3 sm:gap-4 mb-5 sm:mb-6">
                {/* Logo */}
                <div className="relative flex-shrink-0">
                  <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl overflow-hidden bg-[#1A1D23] border border-[#2A2D33] flex items-center justify-center shadow-sm">
                    {brand.logo ? (
                      <img src={brand.logo} alt={brand.name} className="w-full h-full object-cover" />
                    ) : (
                      <span className="text-2xl sm:text-3xl font-bold text-[#DFE3E9]">
                        {brand.name.charAt(0)}
                      </span>
                    )}
                  </div>
                  {isEditMode && (
                    <button
                      onClick={() => setShowLogoEdit((v) => !v)}
                      className="absolute -bottom-1 -right-1 w-6 h-6 flex items-center justify-center bg-[#DFE3E9] text-[#0A0A0A] rounded-full shadow cursor-pointer whitespace-nowrap hover:bg-[#EFF1F5] transition-colors"
                    >
                      <i className="ri-pencil-line text-xs"></i>
                    </button>
                  )}
                </div>

                {/* Name + Tagline */}
                <div className="flex-1 min-w-0">
                  {isEditMode && editingField === 'name' ? (
                    <div className="flex gap-2 mb-1">
                      <input
                        autoFocus
                        value={nameVal}
                        onChange={(e) => setNameVal(e.target.value)}
                        className="flex-1 px-3 py-1.5 text-xl font-semibold border border-[#DFE3E9] rounded-lg focus:outline-none text-[#EFF1F5]"
                      />
                      <button onClick={() => { save({ name: nameVal }); setEditingField(null); }} className="px-3 py-1.5 bg-[#DFE3E9] text-[#0A0A0A] text-xs rounded-lg cursor-pointer whitespace-nowrap">Save</button>
                      <button onClick={() => setEditingField(null)} className="px-3 py-1.5 bg-[#1F2228] text-[#AEB6C1] text-xs rounded-lg cursor-pointer whitespace-nowrap">Cancel</button>
                    </div>
                  ) : (
                    <div className="flex items-center gap-2 mb-1">
                      <h2 className="text-xl sm:text-2xl md:text-3xl font-semibold text-[#EFF1F5] leading-tight">{brand.name}</h2>
                      {isEditMode && (
                        <button onClick={() => { setNameVal(brand.name); setEditingField('name'); }} className="w-6 h-6 flex items-center justify-center text-[#949DA9] hover:text-[#DFE3E9] cursor-pointer whitespace-nowrap">
                          <i className="ri-pencil-line text-sm"></i>
                        </button>
                      )}
                    </div>
                  )}

                  {isEditMode && editingField === 'tagline' ? (
                    <div className="flex gap-2">
                      <input
                        autoFocus
                        value={taglineVal}
                        onChange={(e) => setTaglineVal(e.target.value)}
                        className="flex-1 px-3 py-1.5 text-sm border border-[#DFE3E9] rounded-lg focus:outline-none text-[#949DA9]"
                      />
                      <button onClick={() => { save({ tagline: taglineVal }); setEditingField(null); }} className="px-3 py-1.5 bg-[#DFE3E9] text-[#0A0A0A] text-xs rounded-lg cursor-pointer whitespace-nowrap">Save</button>
                      <button onClick={() => setEditingField(null)} className="px-3 py-1.5 bg-[#1F2228] text-[#AEB6C1] text-xs rounded-lg cursor-pointer whitespace-nowrap">Cancel</button>
                    </div>
                  ) : (
                    <div className="flex items-center gap-2">
                      <p className="text-sm text-[#DFE3E9] font-medium">{brand.tagline}</p>
                      {isEditMode && (
                        <button onClick={() => { setTaglineVal(brand.tagline); setEditingField('tagline'); }} className="w-6 h-6 flex items-center justify-center text-[#949DA9] hover:text-[#DFE3E9] cursor-pointer whitespace-nowrap">
                          <i className="ri-pencil-line text-sm"></i>
                        </button>
                      )}
                    </div>
                  )}

                  {brand.website && (
                    <a
                      href={brand.website}
                      target="_blank"
                      rel="nofollow noopener noreferrer"
                      className="inline-flex items-center gap-1 mt-1.5 text-xs text-[#949DA9] hover:text-[#DFE3E9] transition-colors cursor-pointer"
                    >
                      <i className="ri-external-link-line text-xs"></i>
                      <span className="truncate max-w-[200px]">{brand.website.replace(/^https?:\/\//, '')}</span>
                    </a>
                  )}
                  {isEditMode && (
                    <div className="mt-1">
                      {editingField === 'website' ? (
                        <div className="flex flex-col gap-1">
                          <div className="flex gap-2">
                            <input
                              autoFocus
                              value={websiteVal}
                              onChange={(e) => { setWebsiteVal(e.target.value); setWebsiteError(''); }}
                              placeholder="https://example.com"
                              className="flex-1 px-3 py-1.5 text-xs border border-[#DFE3E9] rounded-lg focus:outline-none"
                            />
                            <button onClick={handleSaveWebsite} className="px-3 py-1.5 bg-[#DFE3E9] text-[#0A0A0A] text-xs rounded-lg cursor-pointer whitespace-nowrap">Save</button>
                            <button onClick={() => { setEditingField(null); setWebsiteError(''); }} className="px-3 py-1.5 bg-[#1F2228] text-[#AEB6C1] text-xs rounded-lg cursor-pointer whitespace-nowrap">Cancel</button>
                          </div>
                          {websiteError && <p className="text-xs text-red-500">{websiteError}</p>}
                        </div>
                      ) : (
                        <button onClick={() => { setWebsiteVal(brand.website || ''); setEditingField('website'); }} className="flex items-center gap-1 text-xs text-[#949DA9] hover:text-[#DFE3E9] cursor-pointer whitespace-nowrap">
                          <i className="ri-pencil-line text-xs"></i>
                          <span>{brand.website ? 'Edit website' : 'Add website'}</span>
                        </button>
                      )}
                    </div>
                  )}
                </div>
              </div>

              {/* Logo Edit Panel */}
              {isEditMode && showLogoEdit && (
                <div className="mb-5 p-4 bg-[#1A1D23] rounded-xl border border-[#2A2D33]">
                  <p className="text-sm font-semibold text-[#EFF1F5] mb-3">Change Logo</p>
                  <button onClick={() => logoFileRef.current?.click()} className="w-full flex items-center justify-center gap-2 px-4 py-2.5 mb-3 bg-[#DFE3E9] text-[#0A0A0A] text-sm font-medium rounded-lg hover:bg-[#EFF1F5] transition-colors cursor-pointer whitespace-nowrap">
                    <i className="ri-upload-2-line text-base"></i>Upload from Device
                  </button>
                  <div className="flex items-center gap-2 mb-3">
                    <div className="flex-1 h-px bg-[#2A2D33]"></div>
                    <span className="text-xs text-[#949DA9]">or paste a URL</span>
                    <div className="flex-1 h-px bg-[#2A2D33]"></div>
                  </div>
                  <div className="flex gap-2">
                    <input type="text" value={logoInput} onChange={(e) => setLogoInput(e.target.value)} placeholder="https://example.com/logo.png" className="flex-1 px-3 py-2 text-sm border border-[#2A2D33] rounded-lg focus:outline-none focus:border-[#DFE3E9]" />
                    <button onClick={handleLogoUrl} className="px-4 py-2 bg-[#DFE3E9] text-[#0A0A0A] text-sm rounded-lg hover:bg-[#EFF1F5] transition-colors cursor-pointer whitespace-nowrap">Save</button>
                  </div>
                  <button onClick={() => setShowLogoEdit(false)} className="mt-2 text-xs text-[#949DA9] hover:text-[#DFE3E9] cursor-pointer whitespace-nowrap">Cancel</button>
                </div>
              )}

              {brand.caseStudy ? (
                <CaseStudyBlog caseStudy={brand.caseStudy} />
              ) : (
                <>
              {/* Description */}
              <div className="mb-6">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-sm font-semibold text-[#EFF1F5] uppercase tracking-widest">About This Project</h3>
                  {isEditMode && editingField !== 'desc' && (
                    <button onClick={() => { setDescVal(brand.fullDescription); setEditingField('desc'); }} className="flex items-center gap-1 text-xs text-[#949DA9] hover:text-[#DFE3E9] cursor-pointer whitespace-nowrap">
                      <i className="ri-pencil-line text-xs"></i>Edit
                    </button>
                  )}
                </div>
                {isEditMode && editingField === 'desc' ? (
                  <div className="space-y-2">
                    <textarea
                      autoFocus
                      value={descVal}
                      onChange={(e) => setDescVal(e.target.value)}
                      rows={5}
                      className="w-full px-4 py-3 text-sm border border-[#DFE3E9] rounded-xl focus:outline-none resize-none text-[#EFF1F5] leading-relaxed"
                    />
                    <div className="flex gap-2">
                      <button onClick={() => { save({ fullDescription: descVal }); setEditingField(null); }} className="px-4 py-2 bg-[#DFE3E9] text-[#0A0A0A] text-sm rounded-lg cursor-pointer whitespace-nowrap">Save</button>
                      <button onClick={() => setEditingField(null)} className="px-4 py-2 bg-[#1F2228] text-[#AEB6C1] text-sm rounded-lg cursor-pointer whitespace-nowrap">Cancel</button>
                    </div>
                  </div>
                ) : (
                  <p className="text-sm text-[#949DA9] leading-relaxed">{brand.fullDescription}</p>
                )}
              </div>

              {/* Metrics / Achievements */}
              <div className="mb-6">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-sm font-semibold text-[#EFF1F5] uppercase tracking-widest">Key Results & Achievements</h3>
                  {isEditMode && (
                    <button
                      onClick={() => setEditingField(editingField === 'achievements' ? null : 'achievements')}
                      className="flex items-center gap-1 text-xs text-[#949DA9] hover:text-[#DFE3E9] cursor-pointer whitespace-nowrap"
                    >
                      <i className="ri-pencil-line text-xs"></i>Edit
                    </button>
                  )}
                </div>

                {isEditMode && editingField === 'achievements' ? (
                  <div className="space-y-2 p-4 bg-[#1A1D23] rounded-xl border border-[#2A2D33]">
                    {achievementsVal.map((ach, i) => (
                      <div key={i} className="flex items-center gap-2">
                        <input
                          value={ach}
                          onChange={(e) => {
                            const updated = [...achievementsVal];
                            updated[i] = e.target.value;
                            setAchievementsVal(updated);
                          }}
                          className="flex-1 px-3 py-1.5 text-sm border border-[#2A2D33] rounded-lg focus:outline-none focus:border-[#DFE3E9]"
                        />
                        <button
                          onClick={() => setAchievementsVal(achievementsVal.filter((_, idx) => idx !== i))}
                          className="w-7 h-7 flex items-center justify-center text-red-500 hover:bg-red-50 rounded-lg cursor-pointer whitespace-nowrap"
                        >
                          <i className="ri-delete-bin-line text-sm"></i>
                        </button>
                      </div>
                    ))}
                    <div className="flex gap-2 mt-2">
                      <input
                        value={newAchievement}
                        onChange={(e) => setNewAchievement(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' && newAchievement.trim()) {
                            setAchievementsVal([...achievementsVal, newAchievement.trim()]);
                            setNewAchievement('');
                          }
                        }}
                        placeholder="Add a result or achievement..."
                        className="flex-1 px-3 py-1.5 text-sm border border-[#2A2D33] rounded-lg focus:outline-none focus:border-[#DFE3E9]"
                      />
                      <button
                        onClick={() => { if (newAchievement.trim()) { setAchievementsVal([...achievementsVal, newAchievement.trim()]); setNewAchievement(''); } }}
                        className="px-3 py-1.5 bg-[#DFE3E9] text-[#0A0A0A] text-sm rounded-lg cursor-pointer whitespace-nowrap"
                      >
                        Add
                      </button>
                    </div>
                    <div className="flex gap-2 pt-1">
                      <button onClick={() => { save({ achievements: achievementsVal }); setEditingField(null); }} className="px-4 py-2 bg-[#DFE3E9] text-[#0A0A0A] text-sm rounded-lg cursor-pointer whitespace-nowrap">Save</button>
                      <button onClick={() => { setAchievementsVal(brand.achievements); setEditingField(null); }} className="px-4 py-2 bg-[#1F2228] text-[#AEB6C1] text-sm rounded-lg cursor-pointer whitespace-nowrap">Cancel</button>
                    </div>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {brand.achievements.map((ach, i) => (
                      <div key={i} className="flex items-start gap-3 p-3 bg-[#1A1D23] rounded-xl border border-[#2A2D33]">
                        <div className="w-6 h-6 flex items-center justify-center bg-[#DFE3E9]/10 rounded-full flex-shrink-0 mt-0.5">
                          <i className="ri-check-line text-xs text-[#DFE3E9]"></i>
                        </div>
                        <p className="text-sm text-[#EFF1F5] leading-snug">{ach}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
                </>
              )}

              {/* Get in Touch CTA */}
              <div className="pt-4 border-t border-[#2A2D33]">
                <button
                  onClick={() => setActiveTab('contact')}
                  className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3 bg-[#DFE3E9] text-[#0A0A0A] text-sm font-semibold rounded-xl hover:bg-[#EFF1F5] transition-all hover:scale-[1.01] cursor-pointer whitespace-nowrap shadow-md shadow-[#DFE3E9]/20"
                >
                  <i className="ri-mail-send-line text-base"></i>
                  <span>Get in Touch About This Project</span>
                </button>
              </div>
            </div>
          </>
        )}

        {/* ── PHOTOS TAB ── */}
        {activeTab === 'photos' && (
          <div className="p-4 sm:p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-xl sm:text-2xl font-light text-[#EFF1F5] mb-1">Photo Gallery</h2>
                <p className="text-sm text-[#949DA9]">{allImages.length} photos</p>
              </div>
              {isEditMode && (
                <button onClick={() => setShowGalleryEdit((v) => !v)} className="flex items-center gap-2 px-4 py-2 bg-[#DFE3E9] text-[#0A0A0A] text-sm font-medium rounded-lg hover:bg-[#EFF1F5] transition-colors cursor-pointer whitespace-nowrap">
                  <i className="ri-add-line text-base"></i>Add Photos
                </button>
              )}
            </div>

            {isEditMode && showGalleryEdit && (
              <div className="mb-6 p-4 bg-[#1A1D23] rounded-xl border border-[#2A2D33]">
                <p className="text-sm font-semibold text-[#EFF1F5] mb-3">Add Photos to Gallery</p>
                <button onClick={() => galleryFileRef.current?.click()} className="w-full flex items-center justify-center gap-2 px-4 py-3 mb-3 bg-[#DFE3E9] text-[#0A0A0A] text-sm font-medium rounded-lg hover:bg-[#EFF1F5] transition-colors cursor-pointer whitespace-nowrap">
                  <i className="ri-image-add-line text-base"></i>Upload Photos from Device
                </button>
                <div className="flex items-center gap-2 mb-3">
                  <div className="flex-1 h-px bg-[#2A2D33]"></div>
                  <span className="text-xs text-[#949DA9]">or paste a URL</span>
                  <div className="flex-1 h-px bg-[#2A2D33]"></div>
                </div>
                <div className="flex flex-col gap-2 mb-4">
                  <input type="text" value={galleryInput} onChange={(e) => setGalleryInput(e.target.value)} placeholder="https://example.com/photo.jpg" className="w-full px-3 py-2 text-sm border border-[#2A2D33] rounded-lg focus:outline-none focus:border-[#DFE3E9]" />
                  <input type="text" value={galleryCaption} onChange={(e) => setGalleryCaption(e.target.value)} placeholder="Caption (optional)" className="w-full px-3 py-2 text-sm border border-[#2A2D33] rounded-lg focus:outline-none focus:border-[#DFE3E9]" />
                  <button onClick={handleAddGalleryUrl} className="w-full px-4 py-2 bg-[#DFE3E9] text-[#0A0A0A] text-sm rounded-lg hover:bg-[#EFF1F5] transition-colors cursor-pointer whitespace-nowrap">Add</button>
                </div>
                <button onClick={() => setShowGalleryEdit(false)} className="text-sm text-[#949DA9] hover:text-[#DFE3E9] transition-colors cursor-pointer whitespace-nowrap">Done</button>
              </div>
            )}

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 xs:gap-3 sm:gap-4">
              {allImages.map((img, i) => (
                <div key={`${img.url}-${i}`} className="relative group cursor-pointer rounded-xl overflow-hidden bg-[#1A1D23] aspect-[4/3]" onClick={() => openLightbox(i)}>
                  <img src={img.url} alt={img.caption || brand.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" loading="lazy" decoding="async" onError={(e) => { (e.currentTarget as HTMLImageElement).src = 'https://readdy.ai/api/search-image?query=image%20placeholder%20minimal%20clean&width=400&height=300&seq=ph-err&orientation=landscape'; }} />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  {img.caption && <div className="absolute bottom-0 left-0 right-0 p-3 text-white text-xs font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300">{img.caption}</div>}
                  <div className="absolute top-2 right-2 w-8 h-8 flex items-center justify-center bg-silver-100/90 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <i className="ri-eye-line text-[#0A0A0A]"></i>
                  </div>
                  {i === 0 && <div className="absolute top-2 left-2 px-2 py-1 bg-[#DFE3E9] text-[#0A0A0A] text-xs rounded-full font-medium">Cover</div>}
                  {isEditMode && i > 0 && (
                    <button onClick={(e) => { e.stopPropagation(); handleRemoveGallery(i - 1); }} className="absolute top-2 left-2 w-7 h-7 flex items-center justify-center bg-red-600 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 hover:bg-red-700 cursor-pointer whitespace-nowrap">
                      <i className="ri-delete-bin-line text-sm"></i>
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ── VIDEOS TAB ── */}
        {activeTab === 'videos' && (
          <div className="p-4 sm:p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-xl sm:text-2xl font-light text-[#EFF1F5] mb-1">Video Gallery</h2>
                <p className="text-sm text-[#949DA9]">{brand.videoGallery?.length || 0} videos</p>
              </div>
              {isEditMode && (
                <button onClick={() => setShowVideoEdit((v) => !v)} className="flex items-center gap-2 px-4 py-2 bg-[#DFE3E9] text-[#0A0A0A] text-sm font-medium rounded-lg hover:bg-[#EFF1F5] transition-colors cursor-pointer whitespace-nowrap">
                  <i className="ri-add-line text-base"></i>Add Video
                </button>
              )}
            </div>

            {/* Video Edit Panel */}
            {isEditMode && showVideoEdit && (
              <div className="mb-6 p-4 bg-[#1A1D23] rounded-xl border border-[#2A2D33]">
                <p className="text-sm font-semibold text-[#EFF1F5] mb-3">Add Video to Gallery</p>

                {/* Mode toggle */}
                <div className="flex gap-1 p-1 bg-[#2A2D33] rounded-xl mb-4">
                  <button
                    onClick={() => setVideoUploadMode('url')}
                    className={`flex-1 flex items-center justify-center gap-2 py-2 text-sm font-medium rounded-lg transition-all cursor-pointer whitespace-nowrap ${videoUploadMode === 'url' ? 'bg-[#15171B] text-[#DFE3E9] shadow-sm' : 'text-[#949DA9] hover:text-[#EFF1F5]'}`}
                  >
                    <i className="ri-links-line"></i>Paste URL
                  </button>
                  <button
                    onClick={() => setVideoUploadMode('file')}
                    className={`flex-1 flex items-center justify-center gap-2 py-2 text-sm font-medium rounded-lg transition-all cursor-pointer whitespace-nowrap ${videoUploadMode === 'file' ? 'bg-[#15171B] text-[#DFE3E9] shadow-sm' : 'text-[#949DA9] hover:text-[#EFF1F5]'}`}
                  >
                    <i className="ri-upload-cloud-line"></i>Upload File
                  </button>
                </div>

                {videoUploadMode === 'url' ? (
                  <div className="flex flex-col gap-3">
                    <p className="text-xs text-[#949DA9]">Supports YouTube, Vimeo, and direct video file URLs (.mp4, .webm, .ogg)</p>
                    <input type="text" value={videoUrlInput} onChange={(e) => setVideoUrlInput(e.target.value)} placeholder="Video URL (YouTube, Vimeo, or direct link)" className="w-full px-3 py-2 text-sm border border-[#2A2D33] rounded-lg focus:outline-none focus:border-[#DFE3E9]" />
                    <input type="text" value={videoTitleInput} onChange={(e) => setVideoTitleInput(e.target.value)} placeholder="Video title *" className="w-full px-3 py-2 text-sm border border-[#2A2D33] rounded-lg focus:outline-none focus:border-[#DFE3E9]" />
                    <input type="text" value={videoThumbnailInput} onChange={(e) => setVideoThumbnailInput(e.target.value)} placeholder="Custom thumbnail URL (optional)" className="w-full px-3 py-2 text-sm border border-[#2A2D33] rounded-lg focus:outline-none focus:border-[#DFE3E9]" />
                    <button onClick={handleAddVideo} disabled={!videoUrlInput.trim() || !videoTitleInput.trim()} className="w-full px-4 py-2.5 bg-[#DFE3E9] text-[#0A0A0A] text-sm rounded-lg hover:bg-[#EFF1F5] transition-colors cursor-pointer whitespace-nowrap disabled:opacity-50 disabled:cursor-not-allowed">
                      Add Video
                    </button>
                  </div>
                ) : (
                  <div className="flex flex-col gap-3">
                    <p className="text-xs text-[#949DA9]">Upload a video file directly from your device. Supports MP4, WebM, MOV, AVI and more.</p>
                    <input type="text" value={videoTitleInput} onChange={(e) => setVideoTitleInput(e.target.value)} placeholder="Video title (optional - auto-filled from filename)" className="w-full px-3 py-2 text-sm border border-[#2A2D33] rounded-lg focus:outline-none focus:border-[#DFE3E9]" />
                    <button
                      onClick={() => videoFileRef.current?.click()}
                      disabled={videoUploadProgress}
                      className="w-full flex items-center justify-center gap-2 px-4 py-4 bg-[#DFE3E9] text-[#0A0A0A] text-sm font-medium rounded-xl hover:bg-[#EFF1F5] transition-colors cursor-pointer whitespace-nowrap disabled:opacity-60 disabled:cursor-not-allowed border-2 border-dashed border-[#EFF1F5]"
                    >
                      {videoUploadProgress ? (
                        <>
                          <div className="w-4 h-4 border-2 border-silver-300/40 border-t-white rounded-full animate-spin"></div>
                          <span>Processing video...</span>
                        </>
                      ) : (
                        <>
                          <i className="ri-upload-cloud-2-line text-xl"></i>
                          <span>Choose Video File</span>
                        </>
                      )}
                    </button>
                    <p className="text-xs text-[#949DA9]/70 text-center">
                      <i className="ri-information-line mr-1"></i>
                      Large video files may take a moment to process. The video is stored locally in your browser.
                    </p>
                  </div>
                )}

                <button onClick={() => setShowVideoEdit(false)} className="mt-3 text-sm text-[#949DA9] hover:text-[#DFE3E9] transition-colors cursor-pointer whitespace-nowrap">Done</button>
              </div>
            )}

            {(brand.videoGallery?.length || 0) > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                {(brand.videoGallery || []).map((video, i) => (
                  <div key={i} className="relative group cursor-pointer rounded-xl overflow-hidden bg-[#1A1D23] shadow-sm hover:shadow-lg transition-all" onClick={() => openVideoPlayer(getVideoEmbedUrl(video), !!(video.isLocal || video.url.startsWith('data:video')))}>
                    <div className="relative aspect-video">
                      <img src={getVideoThumbnail(video)} alt={video.title} className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105" loading="lazy" decoding="async" onError={(e) => { (e.currentTarget as HTMLImageElement).src = 'https://readdy.ai/api/search-image?query=video%20thumbnail%20placeholder%20minimal%20dark&width=480&height=270&seq=vid-err&orientation=landscape'; }} />
                      <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition-colors duration-300"></div>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-16 h-16 flex items-center justify-center bg-silver-100/90 rounded-full group-hover:bg-[#DFE3E9] group-hover:scale-110 transition-all duration-300">
                          <i className="ri-play-fill text-3xl text-[#0A0A0A] group-hover:text-[#0A0A0A]"></i>
                        </div>
                      </div>
                      {(video.isLocal || video.url.startsWith('data:video')) && (
                        <div className="absolute top-2 left-2 flex items-center gap-1 px-2 py-1 bg-black/60 text-white text-xs rounded-full">
                          <i className="ri-device-line text-xs"></i>
                          <span>Local</span>
                        </div>
                      )}
                    </div>
                    <div className="p-4 bg-[#15171B]">
                      <h3 className="text-sm font-semibold text-[#EFF1F5] line-clamp-2 group-hover:text-[#DFE3E9] transition-colors">{video.title}</h3>
                    </div>
                    {isEditMode && (
                      <button onClick={(e) => { e.stopPropagation(); handleRemoveVideo(i); }} className="absolute top-3 right-3 w-8 h-8 flex items-center justify-center bg-red-600 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 hover:bg-red-700 cursor-pointer whitespace-nowrap">
                        <i className="ri-delete-bin-line text-sm"></i>
                      </button>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-16">
                <div className="w-16 h-16 flex items-center justify-center mx-auto mb-4 bg-[#1A1D23] rounded-full">
                  <i className="ri-video-line text-3xl text-[#949DA9]/30"></i>
                </div>
                <p className="text-[#949DA9] mb-4">No videos added yet</p>
                {isEditMode && (
                  <button onClick={() => setShowVideoEdit(true)} className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#DFE3E9] text-[#0A0A0A] text-sm font-medium rounded-lg hover:bg-[#EFF1F5] transition-colors cursor-pointer whitespace-nowrap">
                    <i className="ri-add-line"></i>Add Your First Video
                  </button>
                )}
              </div>
            )}
          </div>
        )}

        {/* Video Player Modal */}
        {videoPlayerUrl && (
          <div className="fixed inset-0 z-[60] bg-black/95 backdrop-blur-sm flex items-center justify-center p-4" onClick={closeVideoPlayer}>
            <button onClick={closeVideoPlayer} className="absolute top-4 right-4 w-11 h-11 flex items-center justify-center bg-silver-200/10 hover:bg-silver-200/20 text-white rounded-full transition-all cursor-pointer whitespace-nowrap z-10">
              <i className="ri-close-line text-2xl"></i>
            </button>
            <div className="relative w-full max-w-5xl aspect-video" onClick={(e) => e.stopPropagation()}>
              {videoPlayerIsLocal || videoPlayerUrl.startsWith('data:video') ? (
                <video src={videoPlayerUrl} controls autoPlay className="w-full h-full rounded-xl" />
              ) : videoPlayerUrl.includes('youtube.com') || videoPlayerUrl.includes('vimeo.com') ? (
                <iframe src={videoPlayerUrl} className="w-full h-full rounded-xl" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen></iframe>
              ) : (
                <video src={videoPlayerUrl} controls autoPlay className="w-full h-full rounded-xl" />
              )}
            </div>
          </div>
        )}

        {/* Photo Lightbox */}
        {lightboxIndex !== null && (
          <div className="fixed inset-0 z-[60] bg-black/95 backdrop-blur-sm flex items-center justify-center" onClick={closeLightbox}>
            <button onClick={closeLightbox} className="absolute top-4 right-4 w-11 h-11 flex items-center justify-center bg-silver-200/10 hover:bg-silver-200/20 text-white rounded-full transition-all cursor-pointer whitespace-nowrap">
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
                  <button onClick={(e) => { e.stopPropagation(); setLightboxIndex((p) => (p === 0 ? allImages.length - 1 : p! - 1)); }} className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 flex items-center justify-center bg-silver-200/10 hover:bg-silver-200/20 text-white rounded-full transition-all cursor-pointer whitespace-nowrap">
                    <i className="ri-arrow-left-s-line text-3xl"></i>
                  </button>
                  <button onClick={(e) => { e.stopPropagation(); setLightboxIndex((p) => (p === allImages.length - 1 ? 0 : p! + 1)); }} className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 flex items-center justify-center bg-silver-200/10 hover:bg-silver-200/20 text-white rounded-full transition-all cursor-pointer whitespace-nowrap">
                    <i className="ri-arrow-right-s-line text-3xl"></i>
                  </button>
                </>
              )}
              <div className="absolute top-4 left-4 px-4 py-2 bg-black/60 text-white text-sm rounded-full whitespace-nowrap">
                {lightboxIndex + 1} / {allImages.length}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}