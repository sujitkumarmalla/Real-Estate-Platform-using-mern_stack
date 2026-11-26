import React, { useState } from 'react';
import { FaInstagram } from 'react-icons/fa';
import { HiArrowsExpand, HiSparkles, HiX } from 'react-icons/hi';
import bikashImg from '../../assets/bikash.jpg';

const INSTAGRAM_URL = 'https://www.instagram.com/_.mr._.bikash._63/?hl=en';

/**
 * Displays a large, crystal-clear prism-framed spotlight card linking to Instagram,
 * with a click-to-zoom full-size viewer.
 */
const PrismSpotlight = ({ compact = false }) => {
    const [lightboxOpen, setLightboxOpen] = useState(false);

    return (
        <>
            <div className={`relative w-full ${compact ? 'my-6' : 'py-20 px-4 md:px-8 max-w-[1280px] mx-auto'}`}>
                <div className="relative rounded-[2.5rem] p-[2px] bg-gradient-to-br from-teal-400 via-cyan-300 to-rose-400 shadow-[0_24px_60px_-15px_rgba(13,148,136,0.28)]">
                    <div className="relative rounded-[2.4rem] bg-white/95 backdrop-blur-xl overflow-hidden p-6 sm:p-10">
                        {/* Subtle prism ambient glows */}
                        <div className="pointer-events-none absolute -top-24 -left-24 w-72 h-72 rounded-full bg-teal-300/20 blur-3xl" />
                        <div className="pointer-events-none absolute -bottom-24 -right-24 w-72 h-72 rounded-full bg-rose-300/20 blur-3xl" />

                        <div className={`relative z-10 grid items-center gap-8 lg:gap-12 ${compact ? 'grid-cols-1 md:grid-cols-[1.15fr_1fr]' : 'grid-cols-1 lg:grid-cols-[440px_1fr]'}`}>
                            {/* Large Crystal Prism Framed Image */}
                            <div className="relative mx-auto w-full max-w-[440px] group">
                                {/* Multi-layered prism bevel aura */}
                                <div className="absolute -inset-2 rounded-[2rem] bg-gradient-to-tr from-teal-500/35 via-sky-400/25 to-pink-500/35 blur-md opacity-80 group-hover:opacity-100 transition-opacity duration-500" />
                                <div className="relative p-[3px] rounded-[1.75rem] bg-gradient-to-br from-white via-teal-300 to-pink-400 shadow-2xl">
                                    <div
                                        onClick={() => setLightboxOpen(true)}
                                        role="button"
                                        tabIndex={0}
                                        onKeyDown={(e) => e.key === 'Enter' && setLightboxOpen(true)}
                                        className="relative w-full h-[460px] sm:h-[540px] rounded-[1.6rem] overflow-hidden bg-slate-900 cursor-pointer"
                                        title="Click to view full large image"
                                    >
                                        <img
                                            src={bikashImg}
                                            alt="Mr. Bikash (@_.mr._.bikash._63)"
                                            className="w-full h-full object-cover object-[50%_32%] transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                                        />

                                        {/* Prism glass facet sheen */}
                                        <div
                                            className="pointer-events-none absolute inset-0"
                                            style={{
                                                background:
                                                    'linear-gradient(125deg, rgba(255,255,255,0.22) 0%, rgba(255,255,255,0.03) 34%, rgba(255,255,255,0) 60%, rgba(13,148,136,0.14) 100%)',
                                            }}
                                        />

                                        {/* Expand hint badge */}
                                        <div className="absolute top-4 right-4 bg-black/50 backdrop-blur-md text-white px-3 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1.5 border border-white/25 opacity-90 group-hover:opacity-100 transition-opacity">
                                            <HiArrowsExpand size={14} />
                                            <span>Full View</span>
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

                            {/* Details & Direct Instagram Action */}
                            <div className="flex flex-col items-start text-left gap-5">
                                <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-teal-50 border border-teal-200 text-teal-700 text-xs font-extrabold uppercase tracking-wider">
                                    <HiSparkles size={15} className="text-teal-600" />
                                    Featured Instagram Spotlight
                                </span>

                                <h2 className="text-3xl sm:text-4xl font-extrabold text-text-main leading-tight">
                                    Connect With <span className="text-gradient">Mr. Bikash</span>
                                </h2>

                                <p className="text-text-muted text-base sm:text-lg leading-relaxed">
                                    Follow on Instagram for updates, highlights, and real estate community moments. Click the prism portrait frame to inspect the full crystal-clear photo, or open the Instagram profile directly below.
                                </p>

                                <div className="flex flex-wrap items-center gap-4 pt-2">
                                    <a
                                        href={INSTAGRAM_URL}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-3 px-7 py-4 rounded-2xl font-bold text-white shadow-[0_12px_24px_-6px_rgba(220,39,67,0.45)] hover:-translate-y-0.5 transition-all duration-300"
                                        style={{
                                            background: 'linear-gradient(135deg, #f09433 0%, #e6683c 25%, #dc2743 50%, #cc2366 75%, #bc1888 100%)',
                                        }}
                                    >
                                        <FaInstagram size={22} />
                                        <span>Follow @_.mr._.bikash._63</span>
                                    </a>

                                    <button
                                        type="button"
                                        onClick={() => setLightboxOpen(true)}
                                        className="btn btn-outline rounded-2xl px-6 py-4 font-bold"
                                    >
                                        <HiArrowsExpand size={18} />
                                        View Large Image
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Full-screen Lightbox Preview */}
            {lightboxOpen && (
                <div
                    className="fixed inset-0 z-[10000] bg-black/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
                    onClick={() => setLightboxOpen(false)}
                >
                    <div
                        className="relative max-w-3xl w-full p-[3px] rounded-3xl bg-gradient-to-br from-teal-400 via-white to-rose-400 shadow-2xl"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <button
                            type="button"
                            onClick={() => setLightboxOpen(false)}
                            aria-label="Close large image"
                            className="absolute -top-4 -right-4 w-11 h-11 rounded-full bg-white text-slate-900 shadow-lg flex items-center justify-center hover:scale-110 transition-transform cursor-pointer z-10"
                        >
                            <HiX size={22} />
                        </button>
                        <div className="bg-slate-950 rounded-[1.4rem] overflow-hidden p-2 sm:p-3">
                            <img
                                src={bikashImg}
                                alt="Mr. Bikash Full Portrait"
                                className="w-full max-h-[84vh] object-contain rounded-2xl mx-auto"
                            />
                        </div>
                    </div>
                </div>
            )}
        </>
    );
};

export default PrismSpotlight;
