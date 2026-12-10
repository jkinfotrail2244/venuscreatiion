import React, { useEffect, useRef } from 'react';
import { use } from '../context/StudioContext.jsx';
import { picture, icon } from '../utils/ui.jsx';
import { youtubeId, safeVideoSource } from '../utils/video.js';
export function Modal() {
  const { modal, setModal } = use();
  const closeRef = useRef(null);
  const dialogRef = useRef(null);
  useEffect(() => {
    const previous = document.activeElement;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    const key = e => {
      if (e.key === 'Escape') setModal(null);
      if (e.key === 'Tab') {
        const elements = [...(dialogRef.current?.querySelectorAll('button, a[href], iframe, video[controls]') || [])];
        if (!elements.length) return;
        if (e.shiftKey && document.activeElement === elements[0]) { e.preventDefault(); elements.at(-1).focus(); }
        else if (!e.shiftKey && document.activeElement === elements.at(-1)) { e.preventDefault(); elements[0].focus(); }
      }
    };
    window.addEventListener('keydown', key);
    return () => { window.removeEventListener('keydown', key); document.body.style.overflow = overflow; previous?.focus?.(); };
  }, [setModal]);
  const id = modal.type === 'video' ? youtubeId(modal.src) : '';
  const src = modal.type === 'video' ? safeVideoSource(modal.src) : '';
  const title = modal.title || (modal.type === 'video' ? 'Venus Creation showreel' : 'Photo preview');
  return <div className="modal-backdrop" onClick={() => setModal(null)}>
    <section ref={dialogRef} className={`modal ${modal.type === 'video' ? 'film-modal' : ''}`} role="dialog" aria-modal="true" aria-label={title} onClick={e => e.stopPropagation()}>
      <button ref={closeRef} type="button" className="btn round modal-close" aria-label="Close preview" onClick={() => setModal(null)}>{icon('X', 20)}</button>
      {modal.type === 'video' ? <><h3 className="film-modal-title">{title}</h3>{id ? <><div className="youtube-player"><iframe src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&playsinline=1`} title={title} allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen /></div><a className="film-external" href={`https://www.youtube.com/watch?v=${id}`} target="_blank" rel="noopener noreferrer">Watch directly on YouTube {icon('ExternalLink', 16)}</a></> : src ? <video src={src} controls autoPlay playsInline /> : <p>Video unavailable.</p>}</> : <div>{picture(modal.image, title)}<h3>{title}</h3></div>}
    </section>
  </div>;
}
