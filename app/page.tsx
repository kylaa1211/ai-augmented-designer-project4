'use client';

import { useRef, useState } from 'react';
import type { ChangeEvent, FormEvent, ReactNode } from 'react';
import { areas, ChoiceSketch, Dog, Sparkle } from './dog';

const photoStep = areas.length + 1;
const ticketStep = photoStep + 1;
const discussion = 'Let’s talk about it';
const photoTypes = ['image/jpeg', 'image/png', 'image/webp'];

type Photo = { url: string; caption: string; name: string };

function previewImage(url: string) {
  return new Promise<void>((resolve, reject) => {
    const image = new window.Image();
    image.onload = () => resolve();
    image.onerror = reject;
    image.src = url;
  });
}

function Arrow({ back = false }: { back?: boolean }) {
  return <span aria-hidden="true">{back ? '←' : '→'}</span>;
}

function Brand() {
  return <div className="brand" aria-label="Ginny’s Grooming, Dog Wash & Groom">
    <strong>Ginny’s<br/>Grooming</strong>
    <small>Dog Wash &amp; Groom</small>
  </div>;
}

export default function Home() {
  const [step, setStep] = useState(0);
  const [name, setName] = useState('');
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [editing, setEditing] = useState(false);
  const [photoError, setPhotoError] = useState('');
  const [loading, setLoading] = useState(false);
  const loadingRef = useRef(false);
  const heading = useRef<HTMLHeadingElement>(null);
  const dogName = name.trim() || 'My dog';
  const area = areas[step - 1];

  function go(next: number) {
    setStep(next);
    requestAnimationFrame(() => {
      window.scrollTo(0, 0);
      heading.current?.focus({ preventScroll: true });
    });
  }

  function next() {
    go(editing ? ticketStep : step + 1);
    setEditing(false);
  }

  function back() {
    go(editing ? ticketStep : step - 1);
    setEditing(false);
  }

  function edit(target: number) {
    setEditing(true);
    go(target);
  }

  function skipArea() {
    setAnswers(previous => ({ ...previous, [step]: '' }));
    next();
  }

  async function addPhotos(event: ChangeEvent<HTMLInputElement>) {
    const files = Array.from(event.target.files ?? []);
    event.target.value = '';
    if (!files.length || loadingRef.current) return;
    loadingRef.current = true;
    setLoading(true);
    setPhotoError('');

    const additions: Photo[] = [];
    const messages = new Set<string>();
    const available = 2 - photos.length;

    for (const file of files) {
      if (additions.length === available) {
        messages.add('You can add up to two photos.');
        break;
      }

      if (!photoTypes.includes(file.type)) {
        messages.add('Choose a JPEG, PNG, or WebP photo.');
        continue;
      }

      const url = URL.createObjectURL(file);
      try {
        await previewImage(url);
        additions.push({ url, name: file.name, caption: '' });
      } catch {
        URL.revokeObjectURL(url);
        messages.add('A photo couldn’t be opened. Try a different image.');
      }
    }

    setPhotos(previous => [...previous, ...additions]);
    setPhotoError([...messages].join(' '));
    loadingRef.current = false;
    setLoading(false);
  }

  function removePhoto(url: string) {
    URL.revokeObjectURL(url);
    setPhotos(previous => previous.filter(photo => photo.url !== url));
    setPhotoError('');
  }

  function clearPhotosAndContinue() {
    photos.forEach(photo => URL.revokeObjectURL(photo.url));
    setPhotos([]);
    setPhotoError('');
    next();
  }

  function submitName(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    next();
  }

  function art(content: ReactNode, caption: string, welcome = false) {
    return <aside className={`art-panel${welcome ? ' welcome-art' : ''}`} aria-label={caption}>
      <div className="art-frame">
        <div className="illustration">
          <Sparkle className="sparkle sparkle-one"/>
          <Sparkle className="sparkle sparkle-two"/>
          <Sparkle className="sparkle sparkle-three"/>
          {content}
        </div>
        <span className="art-caption">{caption}</span>
      </div>
    </aside>;
  }

  return (
    <div className="site">
      <header className="site-header"><div className="header-inner">
        <Brand/>
        <div className="header-label"><Sparkle/> First-visit grooming</div>
      </div></header>

      <main className="shell">
        {step === 0 && <div className="split">
          <section className="content welcome-content">
            <p className="eyebrow">Your first groom</p>
            <h1 ref={heading} tabIndex={-1}>A little off<br/> <em>the top.</em></h1>
            <p className="intro">Tell us how you like your dog’s haircut. We’ll put it all on one illustrated ticket you can show your groomer.</p>
            <form onSubmit={submitName}>
              <label htmlFor="dog-name">What’s your dog’s name?</label>
              <div className="name-field">
                <input id="dog-name" value={name} onChange={event => setName(event.target.value)} placeholder="e.g. Ginny" maxLength={60} autoComplete="off"/>
                <button type="submit" className="primary">{editing ? 'Save name' : 'Let’s get started'} <Arrow/></button>
              </div>
            </form>
            {editing ? <button type="button" className="text-button welcome-skip" onClick={back}><Arrow back/> Back to ticket</button> : <button type="button" className="text-button welcome-skip" onClick={() => { setName(''); next(); }}>Continue with “My dog”</button>}
          </section>
          {art(<Dog apron/>, 'Meet Ginny', true)}
        </div>}

        {area && <div className="split question-layout">
          <section className="content question-content">
            <button type="button" className="text-button back" onClick={back}><Arrow back/> {editing ? 'Back to ticket' : 'Back'}</button>
            <div className="progress" role="progressbar" aria-label="Trim area" aria-valuenow={step} aria-valuemin={0} aria-valuemax={areas.length}>
              {areas.map((item, index) => <span key={item.name} className={index < step ? 'filled' : ''}/>)}
            </div>
            <p className="eyebrow">{step} of {areas.length} · {area.name}</p>
            <h1 ref={heading} tabIndex={-1}>{area.question}</h1>
            <fieldset className="choices">
              <legend className="sr-only">{area.question}</legend>
              {[...area.options, discussion].map((option, index) => <label key={option} className="choice">
                <input type="radio" name="trim" checked={answers[step] === option} onChange={() => setAnswers(previous => ({ ...previous, [step]: option }))}/>
                <span className="choice-icon">{index < 2 ? <ChoiceSketch area={step - 1} tidy={index === 1}/> : <span className="bubble" aria-hidden="true">···</span>}</span>
                <span>{option}</span><span className="radio-mark" aria-hidden="true"/>
              </label>)}
            </fieldset>
            <div className="actions">
              <button className="primary" onClick={next} disabled={!answers[step]}>{editing ? 'Save to ticket' : 'Continue'} <Arrow/></button>
              <button className="text-button" onClick={skipArea}>Skip this area</button>
            </div>
          </section>
          {art(<Dog active={step - 1}/>, area.name)}
        </div>}

        {step === photoStep && <section className="photo-page">
          <button type="button" className="text-button back" onClick={back}><Arrow back/> {editing ? 'Back to ticket' : 'Back'}</button>
          <p className="eyebrow">Optional · Up to 2 photos</p>
          <h1 ref={heading} tabIndex={-1}>A little <em>inspiration.</em></h1>
          <p className="intro">Have a haircut you like? Add photos to talk through with your groomer.</p>
          <div className="photo-grid">
            {photos.map((photo, index) => <div className="photo-card" key={photo.url}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={photo.url} alt={`Reference photo ${index + 1}: ${photo.name}`}/>
              <button type="button" className="remove" aria-label={`Remove photo ${index + 1}`} onClick={() => removePhoto(photo.url)} disabled={loading}>×</button>
              <label htmlFor={`caption-${index}`}>What do you like about this photo?</label>
              <input id={`caption-${index}`} placeholder="e.g. I like the round face" value={photo.caption} maxLength={180} onChange={event => {
                const caption = event.target.value;
                setPhotos(previous => previous.map(item => item.url === photo.url ? { ...item, caption } : item));
              }}/>
            </div>)}
            {photos.length < 2 && <label className="upload">
              <input type="file" accept="image/jpeg,image/png,image/webp" multiple={photos.length === 0} onChange={addPhotos} disabled={loading}/>
              <span aria-hidden="true">+</span><strong>{loading ? 'Opening photos…' : 'Add a photo'}</strong><small>JPEG, PNG, or WebP</small>
            </label>}
          </div>
          {photoError && <p className="error" role="alert">{photoError}</p>}
          <div className="actions">
            <button className="primary" onClick={next} disabled={loading}>{editing ? 'Save photos' : 'See groom ticket'} <Arrow/></button>
            {!editing && <button className="text-button" disabled={loading} onClick={clearPhotosAndContinue}>{photos.length ? 'Continue without photos' : 'Skip for now'}</button>}
          </div>
        </section>}

        {step === ticketStep && <section className="ticket">
          <header className="ticket-header">
            <div><p className="eyebrow">First-visit groom ticket</p><h1 ref={heading} tabIndex={-1}>{dogName === 'My dog' ? 'My dog’s' : `${dogName}’s`} <em>groom ticket.</em></h1>
            <p>Show this ticket to your groomer at drop-off.</p></div>
            <button className="text-button" onClick={() => edit(0)}>Edit name</button>
          </header>
          <div className="ticket-body">
            <div className="ticket-art"><Dog ticket/></div>
            <ol className="notes">
              {areas.map((item, index) => <li key={item.name}>
                <span className="note-number" aria-hidden="true">{index + 1}</span>
                <div><strong>{item.name}</strong><p>{answers[index + 1] || 'No preference entered.'}</p></div>
                <button className="text-button" aria-label={`Edit ${item.name}`} onClick={() => edit(index + 1)}>Edit</button>
              </li>)}
            </ol>
          </div>
          <section className="ticket-photos" aria-labelledby="ticket-photos-heading">
            <div className="ticket-photos-heading"><h2 id="ticket-photos-heading">Inspiration photos</h2>
              <button className="text-button" onClick={() => edit(photoStep)}>{photos.length ? 'Edit photos' : 'Add photos'}</button></div>
            {photos.length > 0 && <><p>Visual references to discuss at drop-off.</p>
              <div className="photo-grid">{photos.map((photo, index) => <figure key={photo.url}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={photo.url} alt={`Reference photo ${index + 1}: ${photo.name}`}/>
                <figcaption><strong>Photo {index + 1}</strong>{photo.caption.trim() && <p>{photo.caption.trim()}</p>}</figcaption>
              </figure>)}</div></>}
          </section>
        </section>}
      </main>

      <footer className="site-footer"><span>Ginny’s Grooming</span><Sparkle/><span>Dog Wash &amp; Groom</span></footer>
    </div>
  );
}
