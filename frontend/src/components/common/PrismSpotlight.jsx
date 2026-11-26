import React, { useState } from 'react';
import { FaInstagram } from 'react-icons/fa';
import { HiArrowsExpand, HiChevronLeft, HiChevronRight, HiSparkles, HiX } from 'react-icons/hi';
import bikashImg1 from '../../assets/bikash.jpg';
import bikashImg2 from '../../assets/bikash2.jpg';

const INSTAGRAM_URL = 'https://www.instagram.com/_.mr._.bikash._63/?hl=en';

const PHOTOS = [
    {
        src: bikashImg2,
        alt: 'Mr. Bikash (@_.mr._.bikash._63) - Portrait 1',
        objectPos: 'object-[50%_18%]',
        tag: 'Prism Portrait 01',
    },
    {
        src: bikashImg1,
        alt: 'Mr. Bikash (@_.mr._.bikash._63) - Portrait 2',
        objectPos: 'object-[50%_32%]',
        tag: 'Prism Portrait 02',
    },
];

/**
 * Displays large, crystal-clear prism-framed spotlight portraits for Bikash
 * linking directly to Instagram, with an interactive full-size lightbox viewer.
 */
const PrismSpotlight = ({ compact = false }) => {
    const [lightboxIndex, setLightboxIndex] = useState(null);

    const handlePrev = (e) => {
        e.stopPropagation();
        setLightboxIndex((prev) => (prev - 1 + PHOTOS.length) % PHOTOS.length);
    };

    const handleNext = (e) => {
        e.stopPropagation();
        setLightboxIndex((prev) => (prev + 1) % PHOTOS.length);
    };

    return (
        <>
            <div className={`relative w-full ${compact ? 'my-6' : 'py-20 px-4 md:px-8 max-w-[1280px] mx-auto'}`}>
                <div
                    className="relative rounded-[2.5rem] p-[3px] shadow-[0_28px_70px_-15px_rgba(13,148,136,0.32)]"
                    style={{
                        background:
                            'linear-gradient(135deg, #2dd4bf 0%, #38bdf8 28%, #c084fc 56%, #fb7185 82%, #f59e0b 100%)',
                    }}
                >
                    <div className="relative rounded-[2.38rem] bg-white/95 backdrop-blur-xl overflow-hidden p-6 sm:p-10">
                        {/* Subtle prism ambient glows */}
                        <div className="pointer-events-none absolute -top-24 -left-24 w-72 h-72 rounded-full bg-teal-300/20 blur-3xl" />
                        <div className="pointer-events-none absolute -bottom-24 -right-24 w-72 h-72 rounded-full bg-pink-300/20 blur-3xl" />

                        {/* Header row */}
                        <div className="relative z-10 flex flex-col md:flex-row md:items-end justify-between gap-5 mb-8 text-left">
                            <div className="max-w-2xl">
                                <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-teal-50 border border-teal-200 text-teal-700 text-xs font-extrabold uppercase tracking-wider mb-3">
                                    <HiSparkles size={15} className="text-teal-600" />
                                    Crystal Prism Spotlight
                                </span>
                                <h2 className="text-3xl sm:text-4xl font-extrabold text-text-main leading-tight">
                                    Mr. Bikash <span className="text-gradient">(@_.mr._.bikash._63)</span>
                                </h2>
                                <p className="text-text-muted text-sm sm:text-base mt-2">
                                    Large crystal-clear prism portraits. Click any image to view full resolution or follow directly on Instagram.
                                </p>
                            </div>

                            <a
                                href={INSTAGRAM_URL}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center justify-center gap-3 px-7 py-4 rounded-2xl font-bold text-white shrink-0 shadow-[0_12px_24px_-6px_rgba(220,39,67,0.45)] hover:-translate-y-0.5 transition-all duration-300"
                                style={{
                                    background:
                                        'linear-gradient(135deg, #f09433 0%, #e6683c 25%, #dc2743 50%, #cc2366 75%, #bc1888 100%)',
                                }}
                            >
                                <FaInstagram size={22} />
                                <span>Follow @_.mr._.bikash._63</span>
                            </a>
                        </div>

                        {/* Dual Large Clear Prism Frames */}
                        <div className={`relative z-10 grid gap-6 sm:gap-8 ${compact ? 'grid-cols-1 md:grid-cols-2' : 'grid-cols-1 md:grid-cols-2'}`}>
                            {PHOTOS.map((photo, idx) => (
                                <div key={idx} className="relative w-full group">
                                    {/* Multi-layered prism bevel aura */}
                                    <div
                                        className="absolute -inset-2 rounded-[2rem] blur-md opacity-70 group-hover:opacity-100 transition-opacity duration-500"
                                        style={{
                                            background:
                                                'linear-gradient(135deg, rgba(45,212,191,0.4), rgba(56,189,248,0.3), rgba(244,63,94,0.4))',
                                        }}
                                    />
                                    <div
                                        className="relative p-[3px] rounded-[1.75rem] shadow-2xl transition-transform duration-500 group-hover:-translate-y-1"
                                        style={{
                                            background:
                                                'linear-gradient(135deg, #ffffff 0%, #5eead4 35%, #c084fc 70%, #fb7185 100%)',
                                        }}
                                    >
                                        <div
                                            onClick={() => setLightboxIndex(idx)}
                                            role="button"
                                            tabIndex={0}
                                            onKeyDown={(e) => e.key === 'Enter' && setLightboxIndex(idx)}
                                            className="relative w-full h-[460px] sm:h-[540px] rounded-[1.6rem] overflow-hidden bg-slate-900 cursor-pointer"
                                            title="Click to inspect full large prism image"
                                        >
                                            <img
                                                src={photo.src}
                                                alt={photo.alt}
                                                className={`w-full h-full object-cover ${photo.objectPos} transition-transform duration-700 ease-out group-hover:scale-[1.03]`}
                                            />

                                            {/* Prism crystal facet sheen */}
                                            <div
                                                className="pointer-events-none absolute inset-0"
                                                style={{
                                                    background:
                                                        'linear-gradient(125deg, rgba(255,255,255,0.22) 0%, rgba(255,255,255,0.03) 34%, rgba(255,255,255,0) 60%, rgba(13,148,136,0.12) 100%)',
                                                }}
                                            />

                                            {/* Top badges */}
                                            <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
                                                <span className="bg-black/45 backdrop-blur-md text-white px-3 py-1.5 rounded-full text-xs font-bold border border-white/20">
                                                    {photo.tag}
                                                </span>
                                                <span className="bg-black/50 backdrop-blur-md text-white px-3 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1.5 border border-white/25 opacity-90 group-hover:opacity-100 transition-opacity">
                                                    <HiArrowsExpand size={14} />
                                                    <span>Large View</span>
                                                </span>
                                            </div>

                                            {/* Bottom glass caption */}
                                            <div className="absolute bottom-4 left-4 right-4 bg-black/45 backdrop-blur-md border border-white/20 rounded-2xl px-4 py-3 text-white flex items-center justify-between gap-3">
                                                <div className="text-left min-w-0">
                                                    <p className="text-sm font-extrabold tracking-wide truncate">Mr. Bikash</p>
                                                    <p className="text-xs text-teal-200 truncate">@_.mr._.bikash._63</p>
                                                </div>
                                                <a
                                                    href={INSTAGRAM_URL}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    onClick={(e) => e.stopPropagation()}
                                                    aria-label="Open Bikash Instagram"
                                                    title="Open Bikash Instagram (@_.mr._.bikash._63)"
                                                    className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-gradient-to-tr from-[#f09433] via-[#dc2743] to-[#bc1888] text-white shrink-0 shadow-md hover:scale-110 transition-transform"
                                                >
                                                    <FaInstagram size={18} />
                                                </a>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Full-screen Crystal Lightbox Preview */}
            {lightboxIndex !== null && (
                <div
                    className="fixed inset-0 z-[10000] bg-black/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
                    onClick={() => setLightboxIndex(null)}
                >
                    <div
                        className="relative max-w-3xl w-full p-[3px] rounded-3xl shadow-2xl"
                        style={{
                            background: 'linear-gradient(135deg, #2dd4bf, #ffffff, #fb7185)',
                        }}
                        onClick={(e) => e.stopPropagation()}
                    >
                        <button
                            type="button"
                            onClick={() => setLightboxIndex(null)}
                            aria-label="Close large image"
                            className="absolute -top-4 -right-4 w-11 h-11 rounded-full bg-white text-slate-900 shadow-lg flex items-center justify-center hover:scale-110 transition-transform cursor-pointer z-20"
                        >
                            <HiX size={22} />
                        </button>

                        <button
                            type="button"
                            onClick={handlePrev}
                            aria-label="Previous photo"
                            className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 text-slate-900 shadow-lg flex items-center justify-center hover:scale-110 transition-transform cursor-pointer z-20"
                        >
                            <HiChevronLeft size={22} />
                        </button>

                        <button
                            type="button"
                            onClick={handleNext}
                            aria-label="Next photo"
                            className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 text-slate-900 shadow-lg flex items-center justify-center hover:scale-110 transition-transform cursor-pointer z-20"
                        >
                            <HiChevronRight size={22} />
                        </button>

                        <div className="bg-slate-950 rounded-[1.4rem] overflow-hidden p-2 sm:p-3">
                            <img
                                src={PHOTOS[lightboxIndex].src}
                                alt={PHOTOS[lightboxIndex].alt}
                                className="w-full max-h-[82vh] object-contain rounded-2xl mx-auto"
                            />
                        </div>
                    </div>
                </div>
            )}
        </>
    );
};

export default PrismSpotlight;
