import React, { useRef, useEffect, useState } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

const IFRAME_WIDTH = 1920;
const IFRAME_HEIGHT = 1080;

// Resolve image src for dev (relative) vs production (raw GitHub content)
const IMAGE_BASE_URL = process.env.NODE_ENV === 'development'
  ? '/portfolio'
  : 'https://raw.githubusercontent.com/didi-stwn/portfolio/refs/heads/gh-pages';
const resolveSrc = (src) => `${IMAGE_BASE_URL}${src}`;

function ImageZoom({ images, slideIndex, onClose }) {
  const [scale, setScale] = useState(1);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [cursor, setCursor] = useState('default');
  const overlayRef = useRef(null);
  const isDragging = useRef(false);
  const isZoomed = useRef(false);
  const wasDragged = useRef(false);
  const dragStart = useRef({ x: 0, y: 0 });
  const posStart = useRef({ x: 0, y: 0 });
  const rafId = useRef(null);

  // Attach wheel listener with { passive: false } to allow preventDefault
  useEffect(() => {
    const el = overlayRef.current;
    if (!el) return;
    const handler = (e) => {
      e.preventDefault();
      const delta = e.deltaY > 0 ? -0.15 : 0.15;
      setScale((s) => Math.max(0.5, Math.min(8, s + delta)));
    };
    el.addEventListener('wheel', handler, { passive: false });
    return () => el.removeEventListener('wheel', handler);
  }, []);

  // Close on Escape
  useEffect(() => {
    const handler = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [onClose]);

  // Sync cursor & zoomed ref with scale changes
  useEffect(() => {
    const zoomed = scale > 1;
    isZoomed.current = zoomed;
    if (!isDragging.current) {
      setCursor(zoomed ? 'grab' : 'default');
    }
  }, [scale]);

  // Sync position to state via requestAnimationFrame for smooth dragging
  const syncPosition = (x, y) => {
    if (rafId.current) cancelAnimationFrame(rafId.current);
    rafId.current = requestAnimationFrame(() => {
      setPosition({ x, y });
      rafId.current = null;
    });
  };

  // Mouse drag to pan — only when zoomed in
  const handleMouseDown = (e) => {
    if (!isZoomed.current) return;
    isDragging.current = true;
    wasDragged.current = false;
    dragStart.current = { x: e.clientX, y: e.clientY };
    posStart.current = { x: position.x, y: position.y };
    setCursor('grabbing');
  };

  const handleMouseMove = (e) => {
    if (!isDragging.current) return;
    const dx = e.clientX - dragStart.current.x;
    const dy = e.clientY - dragStart.current.y;
    if (Math.abs(dx) > 3 || Math.abs(dy) > 3) {
      wasDragged.current = true;
    }
    syncPosition(posStart.current.x + dx, posStart.current.y + dy);
  };

  const handleMouseUp = () => {
    if (!isDragging.current) return;
    isDragging.current = false;
    setCursor(isZoomed.current ? 'grab' : 'default');
  };

  const handleOverlayClick = (e) => {
    // Only close if it was a genuine click, not a drag end
    if (!wasDragged.current) {
      onClose();
    }
  };

  return (
    <div
      ref={overlayRef}
      className="zoom-overlay"
      onClick={handleOverlayClick}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
    >
      <button className="zoom-close" onClick={(e) => { e.stopPropagation(); onClose(); }} aria-label="Close zoom">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
        </svg>
      </button>

      <span className="zoom-counter">{slideIndex + 1} / {images.length}</span>

      <img
        src={resolveSrc(images[slideIndex].src)}
        alt={images[slideIndex].title || ''}
        className="zoom-image"
        style={{
          transform: `translate(${position.x}px, ${position.y}px) scale(${scale})`,
          cursor: cursor,
        }}
        onClick={(e) => e.stopPropagation()}
        draggable={false}
      />

      <div className="zoom-hint">
        Scroll to zoom · Drag to pan · Click outside or press Esc to close
      </div>
    </div>
  );
}

function ProjectDetail({ project }) {
  const innerRef = useRef(null);
  const [scale, setScale] = useState(1);
  const [slideIndex, setSlideIndex] = useState(0);
  const [zoomOpen, setZoomOpen] = useState(false);

  useEffect(() => {
    if (!innerRef.current || project?.type !== 'public') return;

    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const w = entry.contentRect.width;
        if (w > 0) {
          setScale(w / IFRAME_WIDTH);
        }
      }
    });

    observer.observe(innerRef.current);
    return () => observer.disconnect();
  }, [project?.type, project?.id]);

  // Reset slide index when switching projects
  useEffect(() => {
    setSlideIndex(0);
    setZoomOpen(false);
  }, [project?.id]);

  if (!project) {
    return (
      <div className="content-empty">
        Select a project from the sidebar
      </div>
    );
  }

  const hasGithub = Boolean(project.github);
  const hasDemo = Boolean(project.demo && project.type === 'public');
  const images = project.images || (project.image ? [{ src: project.image, title: 'Screenshot', description: 'Project screenshot' }] : []);

  const prevSlide = () => {
    setSlideIndex((i) => (i === 0 ? images.length - 1 : i - 1));
  };

  const nextSlide = () => {
    setSlideIndex((i) => (i === images.length - 1 ? 0 : i + 1));
  };

  return (
    <div className="project-detail">
      {/* Header */}
      <div className="project-header">
        <h2>{project.title}</h2>

        {/* Tags */}
        <div className="project-tags">
          {project.tags.map((tag) => (
            <span key={tag} className="project-tag">
              {tag}
            </span>
          ))}
        </div>

        {/* Links */}
        <div className="project-links">
          {hasGithub ? (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="project-link github"
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
              </svg>
              GitHub
            </a>
          ) : (
            <span className="project-link github disabled">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
              </svg>
              Private Repo
            </span>
          )}

          {hasDemo ? (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="project-link demo"
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                <path fillRule="evenodd" d="M8.636 3.5a.5.5 0 01.5-.5H13.5A1.5 1.5 0 0115 4.5v10a1.5 1.5 0 01-1.5 1.5h-13A1.5 1.5 0 010 14.5v-13A1.5 1.5 0 011.5 0h6a.5.5 0 010 1h-6a.5.5 0 00-.5.5v13a.5.5 0 00.5.5h13a.5.5 0 00.5-.5v-10a.5.5 0 00-.5-.5H9.136a.5.5 0 01-.5-.5z" />
                <path fillRule="evenodd" d="M.5 5.5a.5.5 0 01.5-.5h5a.5.5 0 010 1h-5a.5.5 0 01-.5-.5z" />
                <path fillRule="evenodd" d="M3.646 1.646a.5.5 0 01.708 0l3 3a.5.5 0 01-.708.708L4 2.707V9.5a.5.5 0 01-1 0V2.707L.646 5.354a.5.5 0 01-.708-.708l3-3z" />
              </svg>
              Live Demo
            </a>
          ) : (
            <span className="project-link demo disabled">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                <path fillRule="evenodd" d="M8.636 3.5a.5.5 0 01.5-.5H13.5A1.5 1.5 0 0115 4.5v10a1.5 1.5 0 01-1.5 1.5h-13A1.5 1.5 0 010 14.5v-13A1.5 1.5 0 011.5 0h6a.5.5 0 010 1h-6a.5.5 0 00-.5.5v13a.5.5 0 00.5.5h13a.5.5 0 00.5-.5v-10a.5.5 0 00-.5-.5H9.136a.5.5 0 01-.5-.5z" />
                <path fillRule="evenodd" d="M.5 5.5a.5.5 0 01.5-.5h5a.5.5 0 010 1h-5a.5.5 0 01-.5-.5z" />
                <path fillRule="evenodd" d="M3.646 1.646a.5.5 0 01.708 0l3 3a.5.5 0 01-.708.708L4 2.707V9.5a.5.5 0 01-1 0V2.707L.646 5.354a.5.5 0 01-.708-.708l3-3z" />
              </svg>
              No Demo
            </span>
          )}
        </div>
      </div>

      {/* Demo / Image Area */}
      {project.type === 'public' && project.demo ? (
        <div className="project-iframe-wrapper">
          <div className="project-iframe-inner" ref={innerRef}>
            <iframe
              src={project.demo}
              title={`${project.title} demo`}
              loading="lazy"
              style={{
                width: IFRAME_WIDTH,
                height: IFRAME_HEIGHT,
                transform: `scale(${scale})`,
                transformOrigin: 'top left',
              }}
              allow="accelerometer; camera; encrypted-media; geolocation; gyroscope; microphone"
            />
          </div>
          <div className="project-iframe-label">
            <span>FHD preview (1920×1080) — scaled to fit</span>
            <a href={project.demo} target="_blank" rel="noopener noreferrer">
              Open in new tab ↗
            </a>
          </div>
        </div>
      ) : project.type === 'private' && images.length > 0 ? (
        <div className="project-slider-wrapper">
          <div className="project-slider">
            <img
              src={resolveSrc(images[slideIndex].src)}
              alt={`${project.title} screenshot ${slideIndex + 1}`}
              onClick={() => setZoomOpen(true)}
              style={{ cursor: 'zoom-in' }}
            />
            {images.length > 1 && (
              <>
                <button className="slider-btn slider-btn-prev" onClick={prevSlide} aria-label="Previous image">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="15 18 9 12 15 6" />
                  </svg>
                </button>
                <button className="slider-btn slider-btn-next" onClick={nextSlide} aria-label="Next image">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="9 18 15 12 9 6" />
                  </svg>
                </button>
              </>
            )}
          </div>
          <div className="project-slider-footer">
            <div className="project-slider-footer-left">
              <span className="project-slider-title">
                {images[slideIndex].title}
              </span>
              <span className="project-slider-description">
                {images[slideIndex].description}
              </span>
            </div>
            {images.length > 1 && (
              <span className="project-slider-counter">
                {slideIndex + 1} / {images.length}
              </span>
            )}
          </div>
        </div>
      ) : null}

      {/* Zoom Lightbox */}
      {zoomOpen && (
        <ImageZoom
          images={images}
          slideIndex={slideIndex}
          onClose={() => setZoomOpen(false)}
        />
      )}

      {/* Markdown Description */}
      <div className="project-markdown">
        <ReactMarkdown remarkPlugins={[remarkGfm]}>
          {project.markdown}
        </ReactMarkdown>
      </div>
    </div>
  );
}

export default ProjectDetail;
