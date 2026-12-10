import React, { useState } from 'react';
import { band } from '../components/SectionBand.jsx';
import { use, A } from '../context/StudioContext.jsx';
import { picture, icon } from '../utils/ui.jsx';
import { PageHero } from '../components/SectionHeading.jsx';
import { VENUS_YOUTUBE_CHANNEL } from '../data/venusFilms.js';
import { youtubeId, safeVideoSource } from '../utils/video.js';
import '../styles/moments.css';

function VideoCard({ moment, onPlay }) {
  const id = youtubeId(moment.video);
  const thumbnail = moment.image || (id ? `https://i.ytimg.com/vi/${id}/hqdefault.jpg` : A('showreel'));
  const watchURL = id ? `https://www.youtube.com/watch?v=${id}` : safeVideoSource(moment.video);
  return <article className="film-card">
    <button type="button" className="film-poster" onClick={onPlay} aria-label={`Play ${moment.title}`}>
      {picture(thumbnail, '')}
      <span className="film-tag">{id ? 'YOUTUBE FILM' : 'STUDIO FILM'}</span>
      <span className="film-play">{icon('Play', 27)}</span>
    </button>
    <div className="film-info"><span className="eyebrow">{moment.category || 'Film'}</span><h3>{moment.title}</h3>
      <div className="film-actions"><button type="button" className="film-link" onClick={onPlay}>Watch film {icon('ArrowRight', 16)}</button>{id && <a href={watchURL} target="_blank" rel="noopener noreferrer" aria-label={`Watch ${moment.title} on YouTube`}>{icon('ExternalLink', 19)}</a>}</div>
    </div>
  </article>;
}

export function Moments() {
  const { db, setModal, route } = use();
  const isVideo = route === '/moments/videos';
  const [filter, setFilter] = useState('All');
  const [limit, setLimit] = useState(9);
  const photos = db.moments.filter(m => !String(m.video || '').trim());
  const films = db.moments.filter(m => String(m.video || '').trim());
  const items = isVideo ? films : photos;
  const options = ['All', ...new Set(items.map(m => m.category).filter(Boolean))];
  const list = items.filter(m => filter === 'All' || m.category === filter);
  const openFilm = m => setModal({ type: 'video', src: m.video, title: m.title });
  return <div className="moments-page">
    <PageHero eyebrow="OUR MOMENTS" title="A Collection of Timeless Stories" sub="Every frame has a story. Explore our photography and cinematic films." image={A('moment5')} />
    {band('gallery', <section className="wrap section moments-collection" aria-label="Portfolio collection">
      <div className="moments-tabs" aria-label="Portfolio navigation">
        <a href="#/moments/photos" className={!isVideo ? 'is-active' : ''} aria-current={!isVideo ? 'page' : undefined}>{icon('Images', 21)}<span>Photos</span><small>{photos.length}</small></a>
        <a href="#/moments/videos" className={isVideo ? 'is-active' : ''} aria-current={isVideo ? 'page' : undefined}>{icon('Film', 21)}<span>Videos</span><small>{films.length}</small></a>
      </div>
      <div className="moments-intro"><div><span className="eyebrow">{isVideo ? 'THE FILM COLLECTION' : 'THE PHOTO COLLECTION'}</span><h2>{isVideo ? 'Stories in Motion' : 'Moments, beautifully captured'}</h2><p>{isVideo ? 'Watch selected wedding and pre-wedding films from our YouTube channel.' : 'Explore the studio’s visual style. Some photos are illustrative portfolio previews.'}</p></div>{isVideo && <a className="btn outline" href={VENUS_YOUTUBE_CHANNEL} target="_blank" rel="noopener noreferrer">{icon('Youtube', 20)} Visit YouTube Channel {icon('ArrowUpRight', 16)}</a>}</div>
      <div className="filters moments-filters" aria-label="Filter portfolio">{options.map(option => <button key={option} type="button" className={`chip ${filter === option ? 'selected' : ''}`} aria-pressed={filter === option} onClick={() => {setFilter(option); setLimit(9);}}>{option}</button>)}</div>
      {list.length ? <div className={isVideo ? 'films-grid' : 'gallery-grid moments-photo-grid'}>{list.slice(0, limit).map(m => isVideo ? <VideoCard key={m.id} moment={m} onPlay={() => openFilm(m)} /> : <button key={m.id} type="button" className="gallery-tile" aria-label={`View ${m.title}`} onClick={() => setModal({ ...m, type: 'image' })}>{picture(m.image, m.title)}<span className="gallery-caption">{m.title} {icon('Maximize2', 18)}</span></button>)}</div> : <p className="moments-empty">No {isVideo ? 'videos' : 'photos'} in this category yet.</p>}
      {list.length > limit && <div className="center"><button type="button" className="btn outline" onClick={() => setLimit(n => n + 9)}>Load More {icon('RefreshCw', 16)}</button></div>}
      {isVideo && <div className="film-channel-banner"><div><span className="eyebrow">VENUS CREATIONS ON YOUTUBE</span><h3>More stories. More memories.</h3><p>Explore the full collection of wedding trailers, highlights and creative films on our official channel.</p></div><a href={VENUS_YOUTUBE_CHANNEL + '/videos'} target="_blank" rel="noopener noreferrer" className="btn gold">{icon('Youtube', 19)} View All Videos {icon('ArrowUpRight', 16)}</a></div>}
    </section>)}
  </div>;
}
