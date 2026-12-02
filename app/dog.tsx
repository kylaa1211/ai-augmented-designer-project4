export const areas = [
  { name: 'Face & topknot', question: 'What about the face?', options: ['Keep the round puff', 'Trim around the eyes'], x: 116, y: 77 },
  { name: 'Ears', question: 'How should we trim the ears?', options: ['Keep them long and fluffy', 'Tidy up the ends'], x: 186, y: 128 },
  { name: 'Body', question: 'How much fluff on the body?', options: ['Keep it fluffy', 'Go a little shorter all over'], x: 272, y: 174 },
  { name: 'Paws', question: 'What about the paws?', options: ['Keep the fluffy feet', 'Tidy around the paws'], x: 198, y: 277 },
  { name: 'Tail', question: 'How should we trim the tail?', options: ['Keep the pom-pom', 'Tidy up the tail'], x: 381, y: 102 },
];

export function Sparkle({ className }: { className?: string }) {
  return <svg className={className} viewBox="0 0 32 32" fill="none" aria-hidden="true"><path d="M16 2c0 9-5 14-14 14 9 0 14 5 14 14 0-9 5-14 14-14-9 0-14-5-14-14Z" fill="currentColor"/></svg>;
}

export function Dog({ active, ticket = false, apron = false }: { active?: number; ticket?: boolean; apron?: boolean }) {
  const fill = (index: number) => active === index ? '#f2bcab' : '#fff9ed';
  return (
    <svg className="dog" viewBox="30 15 410 306" role="img" aria-label={ticket ? 'Poodle diagram with five numbered areas matching the ticket notes' : active === undefined ? 'Ginny the poodle in a striped grooming apron' : `Poodle with ${areas[active].name.toLowerCase()} highlighted`}>
      <g fill="none" stroke="#71493d" strokeWidth="2" opacity=".4" strokeLinecap="round"><path d="M108 303h233m-258 0h13m262 0h13"/></g>
      <g stroke="#512d24" strokeWidth="4.3" strokeLinecap="round" strokeLinejoin="round">
        <path fill={fill(4)} d="M326 166q38-2 47-50l12 1q-3 51-42 64Z"/>
        <path fill={fill(4)} d="M361 106c-10-11-5-27 5-31-1-13 17-21 27-12 13-3 24 9 19 21 11 8 6 24-6 27-4 13-21 15-28 5-8 2-14-1-17-10Z"/>
        <path fill={fill(3)} d="M221 212l-8 45c13 10 9 24-1 29h-31c-12-3-13-16-5-25l4-50Zm110 1 6 44c13 6 16 23 3 29h-33c-10-5-13-17-5-26l-10-44Z"/>
        <path fill={fill(2)} d="M175 118q23 26 72 30l52 1c31-3 53 12 57 34q5 26-17 42l-10 37h-24l-7-41q-40 10-82-4l-23 48h-24l4-62q-25-20-20-55Z"/>
        <path fill={fill(3)} d="M164 258c5-9 21-8 27-2 12-2 19 10 14 18 4 9-4 17-13 17h-28c-13 0-18-14-9-21-1-6 3-10 9-12Zm136 2c7-9 23-9 30-3 10 0 18 10 14 18 4 8-3 16-12 16h-34c-12 0-15-15-6-21 0-5 3-9 8-10Z"/>
        <path fill={fill(0)} d="M184 120q-12 35-50 27l-20-12-27-1c-14-1-23-15-23-24l28-8q6-14 12-19c-5-10 2-23 13-24 3-12 19-17 27-10 11-6 25 0 27 10 13-1 24 11 20 22 14 8 10 29-7 39Z"/>
        <path fill={fill(1)} d="M156 98c2-12 18-16 27-9 13 1 17 12 13 21 7 8 5 17-1 23 3 10-5 22-14 22-4 9-19 12-25 3-12 1-18-10-13-20-6-8-2-18 4-22-1-8 1-14 9-18Z"/>
        <path d="M66 110q8-4 15-4c1 6-4 12-12 12Z" fill="#512d24" strokeWidth="2"/>
        <circle cx="114" cy="101" r="4" fill="#512d24" stroke="none"/>
        <path d="M87 125q11 3 17-4m9-44q5-6 11-5m49 40q-8 9-7 20m71 60q10 6 22 5m107-104q4 5 10 3m-205 193v-7m145 7v-7" fill="none" strokeWidth="2.8"/>
        {apron && <g><path d="M181 164q15 21 42 24l11-38m-32 30-9 36m130-68 5 49" fill="none" stroke="#a25343" strokeWidth="8"/><path d="M198 178q60 15 131-3l10 54q-69 30-139 2Z" fill="#e8a391"/><path d="M218 185l2 49m17-47 2 54m18-54 2 56m18-58 3 58m17-62 5 58m15-62 7 56" fill="none" stroke="#fff2de" strokeWidth="5"/><path d="M253 204h36v17q-17 13-36 0Z" fill="#f4bbab"/><path d="M329 176q27-21 30-8 2 9-26 15 29-4 27 8-2 9-27-8" fill="#e8a391"/></g>}
      </g>
      {(ticket || active !== undefined) && areas.map((area, index) => (ticket || active === index) && <g key={area.name}>
        <circle cx={area.x} cy={area.y} r="13" fill={active === index ? '#a34435' : '#512d24'} stroke="#fff9ed" strokeWidth="2"/>
        <text x={area.x} y={area.y + 4.5} fill="#fff9ed" textAnchor="middle" fontSize="13" fontFamily="system-ui" fontWeight="700">{index + 1}</text>
      </g>)}
    </svg>
  );
}

export function ChoiceSketch({ area, tidy }: { area: number; tidy: boolean }) {
  const sketches = [
    'M9 25c-2-6 2-9 6-9-1-6 7-9 10-5 4-4 11 0 10 5 6 1 7 7 3 11l-5 7H18l-5-5H8l-2-4Zm10-2h1m10-2 1 7',
    'M16 12c-6 5-7 15-6 21 0 5 7 8 13 3 4 3 13 1 14-6 0-7-3-15-8-18-4-3-10-3-13 0Z',
    'M8 25c-3-6 3-11 8-10 4-5 10-5 14-2 8-3 13 3 12 9 2 5-3 10-8 9H16c-5 2-10-1-8-6Z',
    'M17 11v11c-5-1-9 4-7 9-2 4 2 7 6 7h18c7-1 8-9 3-12 0-5-4-7-9-5V11m-9 24v-4m10 4v-4',
    'M9 38c12-2 16-11 16-18m3-8c-6-6 0-12 5-8 5-3 11 1 9 6 5 4 1 11-4 10-4 4-11-1-10-8Z',
  ];
  return <svg viewBox="0 0 48 48" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d={sketches[area]} transform={tidy ? 'translate(3 5) scale(.85)' : undefined}/>
    {tidy ? <path d="m36 31 3 3 6-7"/> : <path d="M4 10v6m-3-3h6"/>}
  </svg>;
}
