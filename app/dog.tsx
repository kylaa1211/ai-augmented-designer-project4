export const areas = [
  {
    name: 'Face',
    question: 'What should we do with my face?',
    options: [
      { sticker: 'Keep my round puff', note: 'Keep the face round and fluffy.' },
      { sticker: 'Trim around my eyes', note: 'Trim around the eyes so they’re easy to see.' },
    ],
  },
  {
    name: 'Ears',
    question: 'What should we do with my ears?',
    options: [
      { sticker: 'Keep my floppy ears', note: 'Keep the ears long and fluffy.' },
      { sticker: 'Just tidy the ends', note: 'Tidy the ends and keep the length.' },
    ],
  },
  {
    name: 'Body',
    question: 'What should we do with my coat?',
    options: [
      { sticker: 'Keep me nice and fluffy', note: 'Keep the coat fluffy.' },
      { sticker: 'A little shorter, please', note: 'A little shorter all over.' },
    ],
  },
];

export const choicesFor = (area: number) => [
  ...areas[area].options,
  { sticker: 'Can we talk about it?', note: 'Please help me decide.' },
];

export function Paw() {
  return <svg viewBox="0 0 32 30" aria-hidden="true" fill="currentColor"><path d="M9 20c1-4 5-7 7-7s6 3 8 7c2 4-2 7-5 5l-3-1-3 1c-4 2-6-2-4-5Z"/><ellipse cx="5" cy="13" rx="3" ry="4" transform="rotate(-25 5 13)"/><ellipse cx="11" cy="7" rx="3" ry="4" transform="rotate(-13 11 7)"/><ellipse cx="21" cy="7" rx="3" ry="4" transform="rotate(13 21 7)"/><ellipse cx="27" cy="13" rx="3" ry="4" transform="rotate(25 27 13)"/></svg>;
}

export function Dog({ active, cape = false }: { active?: number; cape?: boolean }) {
  const highlight = (area: number) => active === area ? '#f5c6ad' : '#fff5df';

  return <svg className="dog" viewBox="0 0 380 325" role="img" aria-label={cape ? 'Ginny the poodle wearing her grooming cape' : 'Ginny the poodle, with face, ears and coat marked on the surrounding card'}>
    <g stroke="#41292a" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M110 294q79 13 164 1" stroke="#a47f72" strokeWidth="2" fill="none"/>
      <path d="M239 241q31-3 35-23c-8-1-11-9-7-15 1-8 13-11 18-5 7 0 10 9 6 13 1 9-6 14-10 13q-6 24-38 29" fill={highlight(2)}/>
      <path d="M147 196q-12 16-16 46l-1 24c-13 1-17 12-11 18 6 5 22 4 32 1q15 10 34 0 12 3 25 0 13 8 26 0c14 4 26 1 26-8 0-8-7-12-15-12q4-42-20-69Z" fill={highlight(2)}/>
      <path d="M152 255q-3 12 0 28m79-26 4 27m-66-18q9 4 10 13m34-13q-8 3-10 12" fill="none" strokeWidth="3"/>
      {cape && <g><path d="M159 181q-22 26-39 67c7 10 18 14 28 8 9-4 14-4 23 4 9 7 23 7 32 1 9-6 17-6 26-2 11 5 21 2 30-6q-16-45-35-70Z" fill={active === 2 ? '#f5c6ad' : '#edada0'}/><path d="m160 224-10 20m39-17-1 22m29-25 8 20" fill="none" strokeWidth="3"/></g>}
      <path d="M133 110q-34 18-47 59c-6 18 0 30 16 29 4 12 19 14 27 6 12 4 22-2 22-14l11-73Zm114 0q33 19 48 59c6 18 0 30-16 29-5 12-19 14-27 6-12 4-22-2-22-14l-11-73Z" fill={highlight(1)}/>
      <path d="M123 128c-12-10-8-27 9-28-2-20 20-33 35-22 6-14 25-17 35-4 19-13 43 3 39 22 15 1 23 18 15 29q13 12 7 32c-3 9-8 15-15 19 5 15-10 31-26 26-6 15-24 19-35 7-11 12-29 8-34-6-17 3-28-12-24-26-17-8-19-33-6-49Z" fill={highlight(0)}/>
      <path d="M164 123c-5 14 13 21 23 11 9-9-2-15-4-6-3 11 24 15 28-4m-43 55c-1 10 11 12 19 4 7 8 20 6 20-3" fill="none"/>
      <ellipse cx="188" cy="169" rx="7" ry="4.5" fill="#41292a" stroke="none"/>
      <circle cx="163" cy="153" r="4.5" fill="#41292a" stroke="none"/><circle cx="213" cy="153" r="4.5" fill="#41292a" stroke="none"/>
      <path d="m104 155-7 15m176-13 6 14" fill="none" strokeWidth="2.5" opacity=".55"/>
    </g>
  </svg>;
}

export function StickerIcon({ area, choice }: { area: number; choice: number }) {
  const shapes = [
    'M9 18c-4-4 0-9 5-8 2-5 8-5 10-1 5-2 10 3 8 8 5 5 0 12-5 11-2 5-8 5-11 1-6 1-11-5-7-11Z',
    'M16 8c-4 1-10 10-11 16-1 5 5 7 10 3 3-4 4-14 4-18m5-1c4 1 10 10 11 16 1 5-5 7-10 3-3-4-4-14-4-18',
    'M7 23c-4-5 0-11 6-10 2-4 8-5 11-1 6-2 11 2 11 7 0 6-5 9-12 8-5 4-12 1-13-3Z',
  ];

  return <svg viewBox="0 0 40 38" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    {choice === 2 ? <><path d="M5 10q0-4 5-4h20q5 0 5 5v13q0 4-5 4h-9l-8 6v-6h-3q-5 0-5-4Z"/><path d="M12 17h1m6 0h1m6 0h1"/></> : <>
      <path d={shapes[area]}/>
      {choice === 1 && <path d={area === 0 ? 'M9 19q12-6 23 0' : 'M6 23l9 2m10 0 9-2'} strokeDasharray="2 3"/>}
      {choice === 0 && area === 0 && <path d="M15 20h1m8 0h1m-8 4q2 3 6 0"/>}
    </>}
  </svg>;
}
