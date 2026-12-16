const bars = [{ x: 96, h: 58 }, { x: 188, h: 92 }, { x: 280, h: 122 }, { x: 372, h: 158 }, { x: 464, h: 196 }];

export default function GrowthVector({ className = '' }) {
  const baseline = 214;
  return (
    <svg viewBox="0 0 720 250" className={className} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="va-ribbon" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#285337" stopOpacity="0.25"/><stop offset="0.6" stopColor="#5F8A3C"/><stop offset="1" stopColor="#B4E33F"/></linearGradient>
        <linearGradient id="va-bar" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stopColor="#285337" stopOpacity="0.04"/><stop offset="1" stopColor="#285337" stopOpacity="0.12"/></linearGradient>
        <linearGradient id="va-bar-accent" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stopColor="#B4E33F" stopOpacity="0.35"/><stop offset="1" stopColor="#B4E33F" stopOpacity="0.75"/></linearGradient>
      </defs>
      <g fill="none" stroke="#285337" strokeOpacity="0.12" strokeWidth="1.5"><circle cx="596" cy="62" r="46" strokeDasharray="4 8"/><circle cx="596" cy="62" r="78" strokeDasharray="2 12"/><circle cx="596" cy="62" r="112" strokeOpacity="0.07"/></g>
      <circle cx="596" cy="62" r="5" fill="#B4E33F"/><circle cx="642" cy="16" r="4" fill="#285337" fillOpacity="0.25"/><circle cx="660" cy="104" r="3" fill="#285337" fillOpacity="0.2"/>
      {bars.map((bar, index) => <g key={bar.x}><rect x={bar.x} y={baseline-bar.h} width="54" height={bar.h} rx="10" fill={index===bars.length-1?'url(#va-bar-accent)':'url(#va-bar)'} stroke="#285337" strokeOpacity={index===bars.length-1?0.35:0.1} strokeWidth="1.5"/><rect x={bar.x+8} y={baseline-bar.h+8} width="38" height="6" rx="3" fill="#285337" fillOpacity={index===bars.length-1?0.35:0.1}/></g>)}
      <line x1="72" y1={baseline} x2="560" y2={baseline} stroke="#285337" strokeOpacity="0.16" strokeWidth="1.5"/>
      <path d="M112 168 C170 150 214 128 258 112 C320 88 360 70 420 52 C470 37 512 30 548 24" fill="none" stroke="url(#va-ribbon)" strokeWidth="3" strokeLinecap="round"/>
      {[[112,168],[258,112],[420,52],[548,24]].map(([x,y]) => <g key={x}><circle cx={x} cy={y} r="7" fill="#FFFFFF" stroke="#285337" strokeWidth="2"/><circle cx={x} cy={y} r="3" fill="#B4E33F"/></g>)}
      <path d="M604 176 h18 M613 167 v18" stroke="#285337" strokeOpacity="0.2" strokeWidth="2" strokeLinecap="round"/><path d="M78 66 h14 M85 59 v14" stroke="#B4E33F" strokeWidth="2" strokeLinecap="round"/>
    </svg>
  );
}
