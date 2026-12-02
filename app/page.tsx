'use client';

import { useEffect, useRef, useState } from 'react';
import type { ChangeEvent, FormEvent } from 'react';
import { areas, choicesFor, Dog, Paw, StickerIcon } from './dog';

const photoStep = areas.length + 1;
const ticketStep = photoStep + 1;
const photoTypes = ['image/jpeg', 'image/png', 'image/webp'];

type Answers = Partial<Record<number, number>>;
type Photo = { url: string; caption: string; area: number | null };

function DogCard({ answers, active, stamping, cape, photoArea, onPin }: {
  answers: Answers;
  active?: number;
  stamping?: number | null;
  cape?: boolean;
  photoArea?: number | null;
  onPin?: (area: number) => void;
}) {
  return <div className="dog-card">
    <span className="card-decoration star-left" aria-hidden="true">✧</span>
    <span className="card-decoration star-right" aria-hidden="true">✦</span>
    <Dog active={active} cape={cape}/>
    {areas.map((area, index) => {
      const choice = answers[index];
      const label = choice === undefined ? undefined : choicesFor(index)[choice].sticker;
      const pinned = photoArea === index;
      if (onPin) return <button key={area.name} type="button" className={`placement sticker position-${index}`} aria-pressed={pinned} onClick={() => onPin(index)}>
        <span className="area-number">{index + 1}</span>{area.name}
      </button>;
      if (!label && active !== index && !pinned && cape) return null;
      return <div key={area.name} className={`placement position-${index}${stamping === index ? ' stamping' : ''}`}>
        <span className={`sticker${label ? '' : ' unfilled'}`}>
          <span className="area-number">{index + 1}</span>{label ?? area.name}
          {pinned && <span className="pin-marker" aria-label="Photo pinned">▧</span>}
        </span>
      </div>;
    })}
  </div>;
}

export default function Home() {
  const [step, setStep] = useState(0);
  const [name, setName] = useState('');
  const [answers, setAnswers] = useState<Answers>({});
  const [photo, setPhoto] = useState<Photo | null>(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [editing, setEditing] = useState(false);
  const [stamping, setStamping] = useState<number | null>(null);
  const stampTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const currentPhoto = useRef<string | null>(null);
  const savedPhoto = useRef<Photo | null>(null);
  const drawing = useRef<HTMLElement>(null);
  const photoRequest = useRef(0);
  const dogName = name.trim() || 'Ginny';
  const areaIndex = step - 1;
  const area = areas[areaIndex];

  useEffect(() => () => {
    photoRequest.current++;
    if (stampTimer.current) clearTimeout(stampTimer.current);
    if (currentPhoto.current) URL.revokeObjectURL(currentPhoto.current);
    if (savedPhoto.current && savedPhoto.current.url !== currentPhoto.current) URL.revokeObjectURL(savedPhoto.current.url);
  }, []);

  function go(target: number) {
    setStep(target);
    requestAnimationFrame(() => {
      window.scrollTo(0, 0);
      heading.current?.focus({ preventScroll: true });
    });
  }

  function releaseDraft() {
    if (currentPhoto.current && currentPhoto.current !== savedPhoto.current?.url) {
      URL.revokeObjectURL(currentPhoto.current);
    }
  }

  function advance() {
    if (step === photoStep) {
      if (savedPhoto.current && savedPhoto.current.url !== currentPhoto.current) {
        URL.revokeObjectURL(savedPhoto.current.url);
      }
      savedPhoto.current = null;
    }
    go(editing ? ticketStep : step + 1);
    setEditing(false);
  }

  function back() {
    if (step === photoStep && editing) {
      releaseDraft();
      setPhoto(savedPhoto.current);
      currentPhoto.current = savedPhoto.current?.url ?? null;
      savedPhoto.current = null;
      setError('');
    }
    if (editing) setEditing(false);
    go(editing ? ticketStep : step - 1);
  }

  function edit(target: number) {
    if (target === photoStep) savedPhoto.current = photo;
    setEditing(true);
    go(target);
  }

  function choose(choice: number) {
    if (stampTimer.current) return;
    setAnswers(previous => ({ ...previous, [areaIndex]: choice }));
    setStamping(areaIndex);
    drawing.current?.scrollIntoView({ block: 'nearest' });
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    stampTimer.current = setTimeout(() => {
      stampTimer.current = null;
      setStamping(null);
      advance();
    }, reducedMotion ? 0 : 610);
  }

  function skip() {
    setAnswers(previous => ({ ...previous, [areaIndex]: undefined }));
    advance();
  }

  function removePhoto() {
    releaseDraft();
    currentPhoto.current = null;
    setPhoto(null);
    setError('');
  }

  async function addPhoto(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;
    if (!photoTypes.includes(file.type)) {
      setError('Choose a JPEG, PNG, or WebP photo.');
      return;
    }

    const request = ++photoRequest.current;
    setLoading(true);
    setError('');
    const url = URL.createObjectURL(file);
    try {
      const image = new window.Image();
      image.src = url;
      await image.decode();
      if (request !== photoRequest.current) {
        URL.revokeObjectURL(url);
        return;
      }
      releaseDraft();
      currentPhoto.current = url;
      setPhoto(previous => ({ url, area: previous?.area ?? null, caption: '' }));
    } catch {
      URL.revokeObjectURL(url);
      if (request === photoRequest.current) setError('This photo couldn’t be opened. Try another image.');
    } finally {
      if (request === photoRequest.current) setLoading(false);
    }
  }

  function submitName(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    advance();
  }

  return <div className="site">
    <header className="site-header"><div className="header-inner">
      <div className="brand" aria-label="Ginny’s Grooming, Dog Wash and Groom"><strong>Ginny’s<br/>Grooming</strong><small>Dog Wash &amp; Groom</small></div>
      <span className="header-label"><Paw/> Dear Groomer</span>
    </div></header>

    <main className="shell">
      {step === 0 && <div className="split welcome">
        <section className="content">
          <p className="eyebrow">A note from your dog</p>
          <h1 className="display" ref={heading} tabIndex={-1}>Dear<br/> Groomer<span>,</span></h1>
          <p className="intro">I have a few ideas for my haircut! Pick my stickers and I’ll put them on a postcard for our visit.</p>
          <form onSubmit={submitName}>
            <label htmlFor="dog-name">Who’s signing the postcard?</label>
            <div className="name-field">
              <input id="dog-name" value={name} onChange={event => setName(event.target.value)} placeholder="Ginny" maxLength={60} autoComplete="off"/>
              <button className="primary" type="submit">{editing ? 'Back to postcard' : 'Write my note'} <span aria-hidden="true">↗</span></button>
            </div>
          </form>
        </section>
        <div className="welcome-card stationery">
          <div className="postmark" aria-hidden="true"><Paw/></div>
          <DogCard answers={{}} cape/>
          <p className="handwriting">Love, {dogName} <Paw/></p>
        </div>
      </div>}

      {area && <div className="split question">
        <section className="content">
          <button className="text-button back" type="button" onClick={back} disabled={stamping !== null}>← {editing ? 'Back to postcard' : 'Back'}</button>
          <ol className="progress" aria-label="Sticker steps">{areas.map((item, index) => <li key={item.name} aria-current={areaIndex === index ? 'step' : undefined} className={index <= areaIndex ? 'reached' : ''}>{item.name}</li>)}</ol>
          <h1 ref={heading} tabIndex={-1}>{area.question}</h1>
          <div className="choices" role="group" aria-label={area.question}>
            {choicesFor(areaIndex).map((item, index) => <button key={item.sticker} type="button" className={`choice choice-${index}`} aria-pressed={answers[areaIndex] === index} disabled={stamping !== null} onClick={() => choose(index)}>
              <StickerIcon area={areaIndex} choice={index}/><span>{item.sticker}</span><span className="choice-plus" aria-hidden="true">{answers[areaIndex] === index ? '✓' : '+'}</span>
            </button>)}
          </div>
          <button type="button" className="text-button skip" disabled={stamping !== null} onClick={skip}>Skip {area.name.toLowerCase()}</button>
          <span className="sr-only" role="status">{stamping === areaIndex ? `Sticker placed on ${area.name.toLowerCase()}.` : ''}</span>
        </section>
        <section ref={drawing} className="stationery drawing" aria-label="Ginny’s sticker card">
          <DogCard answers={answers} active={areaIndex} stamping={stamping} cape/>
        </section>
      </div>}

      {step === photoStep && <div className="split photo-step">
        <section className="content">
          <button className="text-button back" type="button" onClick={back} disabled={loading}>← {editing ? 'Back to postcard' : 'Back'}</button>
          <p className="eyebrow">Optional · One photo</p>
          <h1 ref={heading} tabIndex={-1}>Pin a little inspiration.</h1>
          <p className="intro">Add a photo and tap one spot on Ginny to show what you’d like to borrow.</p>
          {photo && <div className="photo-preview">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={photo.url} alt="Your inspiration photo"/>
            <button className="text-button" type="button" onClick={removePhoto} disabled={loading}>Remove photo</button>
          </div>}
          <label className="upload">
            <input type="file" accept="image/jpeg,image/png,image/webp" onChange={addPhoto} disabled={loading}/>
            {loading ? 'Opening photo…' : photo ? 'Replace photo' : '＋ Add a photo'}
          </label>
          {error && <p className="error" role="alert">{error}</p>}
          {photo && <div className="caption-field">
            <label htmlFor="caption">I like the…</label>
            <input id="caption" value={photo.caption} maxLength={180} placeholder="round shape of the face" onChange={event => {
              const caption = event.target.value;
              setPhoto(previous => previous && { ...previous, caption });
            }}/>
            {photo.area === null ? <p>Choose Face, Ears, or Body on the drawing.</p> : <p role="status">Pinned to {areas[photo.area].name.toLowerCase()}.</p>}
          </div>}
          <div className="actions">
            <button className="primary" type="button" onClick={advance} disabled={loading || (photo !== null && (photo.area === null || !photo.caption.trim()))}>{editing ? 'Save to postcard' : 'See my postcard'} <span aria-hidden="true">↗</span></button>
            {!editing && <button className="text-button" type="button" onClick={() => { removePhoto(); advance(); }} disabled={loading}>Skip photo</button>}
          </div>
        </section>
        <section className="stationery drawing" aria-label="Photo pin locations">
          <DogCard answers={answers} active={photo?.area ?? undefined} photoArea={photo?.area} onPin={photo ? target => setPhoto(previous => previous && { ...previous, area: target }) : undefined}/>
        </section>
      </div>}

      {step === ticketStep && <section className="postcard stationery">
        <header className="postcard-header">
          <div><h1 ref={heading} tabIndex={-1}>Dear groomer,<br/> here’s what I’m thinking.</h1>
            <p className="intro">Show this postcard at drop-off.</p></div>
          <div className="postmark" aria-hidden="true"><Paw/></div>
        </header>
        <div className="postcard-body">
          <DogCard answers={answers} photoArea={photo?.area}/>
          <ol className="notes">
            {areas.map((item, index) => {
              const answer = answers[index];
              const note = answer === undefined ? 'No preference entered.' : choicesFor(index)[answer].note;
              return <li key={item.name}>
                <span className="area-number" aria-hidden="true">{index + 1}</span>
                <div><strong>{item.name}</strong><p>{note}</p>
                  {photo?.area === index && <figure className="pinned-photo">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={photo.url} alt={`Inspiration photo for ${item.name.toLowerCase()}`}/>
                    <figcaption>I like the {photo.caption.trim()}</figcaption>
                  </figure>}
                </div>
                <button type="button" className="text-button" aria-label={`Edit ${item.name.toLowerCase()}`} onClick={() => edit(index + 1)}>Edit</button>
              </li>;
            })}
          </ol>
        </div>
        <footer className="postcard-footer">
          <div className="signature"><p className="handwriting">Love, {dogName} <Paw/></p><button type="button" className="text-button" onClick={() => edit(0)}>Edit name</button></div>
          <button type="button" className="text-button" onClick={() => edit(photoStep)}>{photo ? 'Edit photo pin' : 'Add photo pin'}</button>
        </footer>
      </section>}
    </main>
  </div>;
}
