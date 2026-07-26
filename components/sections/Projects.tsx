"use client";

import { useRef, useState, useCallback, useEffect, useMemo } from "react";
import { motion } from "motion/react";
import { projects, type Project } from "@/data/projects";

// Extracts a YouTube video ID from common URL formats
function getYouTubeId(url: string): string | null {
  const match = url.match(
    /(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([\w-]{11})/
  );
  return match ? match[1] : null;
}

function normalizeVideoPath(video: string): string {
  if (video.startsWith("public/")) return "/" + video.slice("public/".length);
  return video;
}

function ProjectMedia({ video }: { video: string }) {
  const youtubeId = getYouTubeId(video);
  const [playingYoutube, setPlayingYoutube] = useState(false);

  if (youtubeId) {
    if (playingYoutube) {
      return (
        <div className="relative mb-4 aspect-video w-full overflow-hidden rounded-xl bg-black">
          <iframe
            src={`https://www.youtube.com/embed/${youtubeId}?autoplay=1&mute=1&loop=1&playlist=${youtubeId}&controls=0&modestbranding=1&rel=0&showinfo=0`}
            title="Project video"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="h-full w-full"
            style={{ border: 0 }}
          />
        </div>
      );
    }
    return (
      <button
        type="button"
        data-cursor="hover"
        onClick={() => setPlayingYoutube(true)}
        className="group/video relative mb-4 block aspect-video w-full overflow-hidden rounded-xl bg-black"
      >
        {/* YouTube thumbnail */}
        <img
          src={`https://img.youtube.com/vi/${youtubeId}/maxresdefault.jpg`}
          alt="Video thumbnail"
          className="h-full w-full object-cover opacity-80 transition-all duration-500 group-hover/video:opacity-60 group-hover/video:scale-105"
          loading="lazy"
          draggable={false}
          onError={(e) => {
            (e.target as HTMLImageElement).src = `https://img.youtube.com/vi/${youtubeId}/hqdefault.jpg`;
          }}
        />
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black/20 group-hover/video:bg-black/30 transition-colors" />
        {/* Play button */}
        <span className="absolute inset-0 flex items-center justify-center">
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white/95 shadow-2xl transition-all duration-300 group-hover/video:scale-110 group-hover/video:bg-white">
            <svg viewBox="0 0 24 24" className="ml-1 h-6 w-6 fill-black">
              <path d="M8 5v14l11-7z" />
            </svg>
          </span>
        </span>
        {/* YouTube badge */}
        <span className="absolute bottom-3 right-3 flex items-center gap-1.5 bg-black/70 backdrop-blur-sm rounded px-2 py-1">
          <svg viewBox="0 0 24 24" className="w-3 h-3 fill-red-500">
            <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
          </svg>
          <span className="text-[9px] text-white/70 font-mono">YouTube</span>
        </span>
      </button>
    );
  }

  const src = normalizeVideoPath(video);
  return (
    <div className="relative mb-4 aspect-video w-full overflow-hidden rounded-xl bg-black">
      <video
        src={src}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        className="h-full w-full object-cover"
      />
    </div>
  );
}

export default function Projects() {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [isMobile, setIsMobile] = useState(false);
  const isDragging = useRef(false);
  const dragStartX = useRef(0);
  const scrollStartX = useRef(0);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [touchStartX, setTouchStartX] = useState(0);
  const [touchEndX, setTouchEndX] = useState(0);
  const isScrolling = useRef(false);
  // BUGFIX: mirror isScrolling in state so UI (disabled buttons, etc.)
  // actually re-renders when the scroll/animation lock changes.
  const [isAnimating, setIsAnimating] = useState(false);
  const scrollEndTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Detect mobile
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  // Perfect init: align the scroller to the first card without any
  // animation or jump on mount (instant, not "smooth", so there's no
  // visible slide-in on page load), after layout has settled.
  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;
    const raf = requestAnimationFrame(() => {
      const card = el.querySelector<HTMLElement>("[data-card]");
      if (!card) return;
      const containerRect = el.getBoundingClientRect();
      const cardRect = card.getBoundingClientRect();
      const offset = cardRect.left - containerRect.left + el.scrollLeft - (containerRect.width - cardRect.width) / 2;
      el.style.scrollBehavior = "auto";
      el.scrollLeft = offset;
      // restore smooth behavior for subsequent user-driven scrolls
      requestAnimationFrame(() => {
        el.style.scrollBehavior = "smooth";
      });
    });
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // BUGFIX: memoize instead of recomputing a new array every render
  const filteredProjects = useMemo(
    () => projects.filter((p) => p.title !== "CareBridge AI"),
    []
  );

  const setScrollingLock = useCallback((value: boolean) => {
    isScrolling.current = value;
    setIsAnimating(value);
  }, []);

  // Waits for the scroller to actually stop moving (native scrollend where
  // supported, otherwise a debounced scroll-position check) instead of
  // guessing a fixed duration. This makes the lock release exactly when the
  // smooth-scroll animation finishes — no premature unlock, no stuck lock.
  const waitForScrollEnd = useCallback((el: HTMLDivElement, onDone: () => void) => {
    const supportScrollEnd = "onscrollend" in (el as any);
    if (scrollEndTimeoutRef.current) {
      clearTimeout(scrollEndTimeoutRef.current);
      scrollEndTimeoutRef.current = null;
    }

    if (supportScrollEnd) {
      const handler = () => {
        el.removeEventListener("scrollend", handler);
        onDone();
      };
      el.addEventListener("scrollend", handler);
      // Safety fallback in case scrollend never fires (edge browsers)
      scrollEndTimeoutRef.current = setTimeout(() => {
        el.removeEventListener("scrollend", handler);
        onDone();
      }, 1200);
      return;
    }

    // Fallback: poll scrollLeft until it stabilizes
    let lastLeft = el.scrollLeft;
    let stableFrames = 0;
    const check = () => {
      const current = el.scrollLeft;
      if (Math.abs(current - lastLeft) < 0.5) {
        stableFrames += 1;
      } else {
        stableFrames = 0;
      }
      lastLeft = current;
      if (stableFrames >= 3) {
        onDone();
        return;
      }
      scrollEndTimeoutRef.current = setTimeout(check, 50);
    };
    scrollEndTimeoutRef.current = setTimeout(check, 50);
  }, []);

  // SLOW SCROLL - Smooth scrolling with animation
  const scrollToCard = useCallback((index: number, smooth: boolean = true) => {
    const el = scrollerRef.current;
    if (!el || isScrolling.current) return;

    const cards = el.querySelectorAll<HTMLElement>("[data-card]");
    if (cards[index]) {
      setScrollingLock(true);

      const card = cards[index];
      const containerRect = el.getBoundingClientRect();
      const cardRect = card.getBoundingClientRect();
      const scrollOffset = cardRect.left - containerRect.left + el.scrollLeft - (containerRect.width - cardRect.width) / 2;

      if (smooth) {
        el.scrollTo({
          left: scrollOffset,
          behavior: "smooth"
        });
        waitForScrollEnd(el, () => setScrollingLock(false));
      } else {
        el.scrollLeft = scrollOffset;
        setScrollingLock(false);
      }

      setCurrentIndex(index);
    }
  }, [setScrollingLock, waitForScrollEnd]);

  // SLOW SCROLL - Button navigation with delay
  const scrollByCards = useCallback((direction: 1 | -1) => {
    if (isScrolling.current) return;

    let newIndex = currentIndex + direction;
    newIndex = Math.max(0, Math.min(filteredProjects.length - 1, newIndex));

    if (newIndex !== currentIndex) {
      scrollToCard(newIndex);
    }
  }, [currentIndex, filteredProjects.length, scrollToCard]);

  // PC: Mouse drag with slower scrolling
  const onPointerDown = useCallback((e: React.PointerEvent) => {
    const el = scrollerRef.current;
    if (!el || isMobile || isScrolling.current) return;
    isDragging.current = true;
    dragStartX.current = e.clientX;
    scrollStartX.current = el.scrollLeft;
    el.setPointerCapture(e.pointerId);
    el.style.scrollSnapType = "none";
    el.style.scrollBehavior = "auto"; // Disable smooth during drag
  }, [isMobile]);

  const onPointerMove = useCallback((e: React.PointerEvent) => {
    if (!isDragging.current || !scrollerRef.current || isMobile) return;
    const dx = e.clientX - dragStartX.current;
    // Slower drag response - reduce the movement speed
    scrollerRef.current.scrollLeft = scrollStartX.current - dx * 0.8;
  }, [isMobile]);

  const endDrag = useCallback(() => {
    if (!scrollerRef.current) return;
    isDragging.current = false;
    scrollerRef.current.style.scrollSnapType = "x mandatory";
    scrollerRef.current.style.scrollBehavior = "smooth";

    // Snap to nearest card with delay
    setTimeout(() => {
      const el = scrollerRef.current;
      if (!el) return;

      const cards = el.querySelectorAll<HTMLElement>("[data-card]");
      let closestIndex = 0;
      let closestDistance = Infinity;

      cards.forEach((card, idx) => {
        const rect = card.getBoundingClientRect();
        const containerRect = el.getBoundingClientRect();
        const distance = Math.abs(rect.left + rect.width / 2 - containerRect.left - containerRect.width / 2);
        if (distance < closestDistance) {
          closestDistance = distance;
          closestIndex = idx;
        }
      });

      if (closestIndex !== currentIndex) {
        scrollToCard(closestIndex);
      }
    }, 100);
  }, [currentIndex, scrollToCard]);

  // Mobile: Swipe with slower response
  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStartX(e.touches[0].clientX);
    setTouchEndX(e.touches[0].clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    setTouchEndX(e.touches[0].clientX);
  };

  const handleTouchEnd = () => {
    const swipeDistance = touchStartX - touchEndX;
    // Require larger swipe distance (100px) for activation
    if (Math.abs(swipeDistance) > 100) {
      if (swipeDistance > 0) {
        scrollByCards(1);
      } else {
        scrollByCards(-1);
      }
    }
  };

  // Keyboard navigation with slower response
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;

      // BUGFIX: don't hijack arrow keys when the user is typing in a
      // form field (input, textarea, select, or any contentEditable element).
      const target = e.target as HTMLElement | null;
      const tag = target?.tagName;
      const isFormField =
        tag === "INPUT" ||
        tag === "TEXTAREA" ||
        tag === "SELECT" ||
        target?.isContentEditable;
      if (isFormField) return;

      e.preventDefault();
      const direction = e.key === "ArrowRight" ? 1 : -1;
      scrollByCards(direction);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [scrollByCards]);

  // Cleanup any pending scrollend timers on unmount
  useEffect(() => {
    return () => {
      if (scrollEndTimeoutRef.current) clearTimeout(scrollEndTimeoutRef.current);
    };
  }, []);

  // Update current index on scroll with debounce
  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;

    let timeoutId: NodeJS.Timeout;

    const handleScroll = () => {
      // Debounce the scroll handler
      clearTimeout(timeoutId);
      timeoutId = setTimeout(() => {
        const cards = el.querySelectorAll<HTMLElement>("[data-card]");
        let closestIndex = 0;
        let closestDistance = Infinity;

        cards.forEach((card, idx) => {
          const rect = card.getBoundingClientRect();
          const containerRect = el.getBoundingClientRect();
          const distance = Math.abs(rect.left + rect.width / 2 - containerRect.left - containerRect.width / 2);
          if (distance < closestDistance) {
            closestDistance = distance;
            closestIndex = idx;
          }
        });

        setCurrentIndex(closestIndex);
      }, 100);
    };

    el.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      el.removeEventListener("scroll", handleScroll);
      clearTimeout(timeoutId);
    };
  }, []);

  return (
    <section id="projects" className="relative py-16 md:py-28 px-4 md:px-6 bg-black text-white">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-8 md:mb-14 text-center"
        >
          <h2 className="text-2xl md:text-4xl font-bold">More Projects</h2>
          <p className="mt-2 md:mt-4 text-sm md:text-base text-slate-400 max-w-2xl mx-auto px-4">
            A collection of engineering experiments, ML research, and end-to-end fullstack systems.
          </p>
        </motion.div>

        {/* Scroll controls */}
        <div className="hidden md:flex mb-6 justify-end gap-3">
          <button
            type="button"
            data-cursor="hover"
            aria-label="Scroll left"
            onClick={() => scrollByCards(-1)}
            disabled={currentIndex === 0 || isAnimating}
            className={`flex h-10 w-10 items-center justify-center rounded-full border transition 
              ${currentIndex === 0 || isAnimating
                ? 'border-white/5 text-white/30 cursor-not-allowed' 
                : 'border-white/15 bg-white/5 hover:bg-white/10 text-white'
              }`}
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current">
              <path d="M15.4 6.6 14 5l-7 7 7 7 1.4-1.6L9.8 12z" />
            </svg>
          </button>
          <button
            type="button"
            data-cursor="hover"
            aria-label="Scroll right"
            onClick={() => scrollByCards(1)}
            disabled={currentIndex === filteredProjects.length - 1 || isAnimating}
            className={`flex h-10 w-10 items-center justify-center rounded-full border transition 
              ${currentIndex === filteredProjects.length - 1 || isAnimating
                ? 'border-white/5 text-white/30 cursor-not-allowed' 
                : 'border-white/15 bg-white/5 hover:bg-white/10 text-white'
              }`}
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current">
              <path d="M8.6 6.6 10 5l7 7-7 7-1.4-1.6L14.2 12z" />
            </svg>
          </button>
        </div>

        {/* Mobile: Dot indicators */}
        <div className="flex md:hidden justify-center gap-2 mb-4">
          {filteredProjects.map((project, idx) => (
            <button
              key={project.title}
              type="button"
              onClick={() => scrollToCard(idx)}
              className={`h-2 rounded-full transition-all duration-500 ${
                idx === currentIndex 
                  ? 'w-8 bg-white' 
                  : 'w-2 bg-white/30 hover:bg-white/50'
              }`}
              aria-label={`Go to project ${idx + 1}`}
            />
          ))}
        </div>

        {/* Horizontal scroller with SLOW scroll */}
        <div
          ref={scrollerRef}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endDrag}
          onPointerLeave={endDrag}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          className={`flex gap-4 md:gap-8 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-4 
            ${isMobile ? 'cursor-default' : 'cursor-grab active:cursor-grabbing'} 
            [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden
            px-1 md:px-0`}
          style={{
            scrollBehavior: 'smooth',
            scrollSnapType: 'x mandatory',
            scrollSnapStop: 'always',
          }}
        >
          {filteredProjects.map((project, idx) => {
            const isFeatured = project.featured ?? false;

            return (
              <motion.div
                key={project.title}
                data-card
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
                whileHover={!isMobile ? { y: -8 } : {}}
                className={`group relative shrink-0 snap-start rounded-2xl border 
                  ${isFeatured ? "border-white/20" : "border-white/10"}
                  bg-white/5 backdrop-blur p-4 md:p-6
                  w-[85vw] sm:w-[320px] md:w-[360px]
                  transition-shadow duration-300
                  hover:shadow-[0_0_40px_rgba(255,255,255,0.08)]
                  ${isMobile ? 'touch-manipulation' : ''}`}
              >
                {/* Featured badge */}
                {isFeatured && (
                  <span
                    className="absolute top-3 md:top-4 right-3 md:right-4 text-[10px] md:text-xs px-2 md:px-3 py-1
                    rounded-full bg-white/10 text-white z-10"
                  >
                    Featured
                  </span>
                )}

                {project.title === "ScholarSync" && (
                  <span
                    className="absolute top-3 md:top-4 left-3 md:left-4 text-[10px] md:text-xs px-2 py-0.5
                    rounded-full bg-purple-600 text-white z-10"
                  >
                    ML / AI
                  </span>
                )}

                {/* Video preview */}
                {project.video && <ProjectMedia video={project.video} />}

                {/* Title */}
                <h3 className="text-lg md:text-xl font-semibold tracking-tight">
                  {project.title}
                </h3>

                {/* Description */}
                <p className={`mt-2 md:mt-3 text-xs md:text-sm text-slate-300 leading-relaxed
                  ${isMobile ? 'line-clamp-3' : ''}`}>
                  {project.description}
                </p>

                {/* Tech Stack */}
                <div className="mt-3 md:mt-5 flex flex-wrap gap-1.5 md:gap-2">
                  {project.tech.slice(0, isMobile ? 4 : undefined).map((tech) => (
                    <span
                      key={tech}
                      className={`text-[9px] md:text-xs rounded-full px-2 md:px-3 py-0.5 md:py-1 transition 
                        ${tech === "Machine Learning"
                          ? "bg-purple-900/40 text-purple-300 border border-purple-400"
                          : "bg-white/10 text-slate-200 group-hover:bg-white/15"
                        }`}
                    >
                      {tech}
                    </span>
                  ))}
                  {isMobile && project.tech.length > 4 && (
                    <span className="text-[9px] md:text-xs rounded-full px-2 md:px-3 py-0.5 md:py-1 bg-white/5 text-slate-400">
                      +{project.tech.length - 4}
                    </span>
                  )}
                </div>

                {/* Divider */}
                <div className="mt-4 md:mt-6 h-px w-full bg-white/10" />

                {/* Links */}
                <div className="mt-3 md:mt-4 flex gap-4 md:gap-5">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-cursor="hover"
                      className="text-xs md:text-sm font-medium text-white
                      underline-offset-4 hover:underline"
                    >
                      GitHub →
                    </a>
                  )}

                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-cursor="hover"
                      className="text-xs md:text-sm font-medium text-white
                      underline-offset-4 hover:underline"
                    >
                      Live →
                    </a>
                  )}
                </div>

                {/* Mobile: Project number indicator */}
                {isMobile && (
                  <div className="absolute bottom-3 right-4 text-[10px] text-white/20">
                    {idx + 1}/{filteredProjects.length}
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>

        {/* Mobile: Scroll hint */}
        {isMobile && (
          <div className="mt-6 text-center text-xs text-white/30 animate-pulse">
            Swipe slowly to explore projects
          </div>
        )}
      </div>
    </section>
  );
}