export default function NotesPyramid({
  topNotes,
  heartNotes,
  baseNotes,
}: {
  topNotes: string[];
  heartNotes: string[];
  baseNotes: string[];
}) {
  const levels = [
    {
      label: 'Top Notes',
      notes: topNotes,
      icon: (
        <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z" />
        </svg>
      ),
      desc: 'First impression',
    },
    {
      label: 'Heart Notes',
      notes: heartNotes,
      icon: (
        <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
        </svg>
      ),
      desc: 'The character',
    },
    {
      label: 'Base Notes',
      notes: baseNotes,
      icon: (
        <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 013 12c0-1.605.42-3.113 1.157-4.418" />
        </svg>
      ),
      desc: 'The lasting signature',
    },
  ];

  return (
    <div className="space-y-0">
      {levels.map((level, i) => (
        <div
          key={level.label}
          className={`flex items-start gap-4 py-4 ${
            i < levels.length - 1 ? 'border-b border-zinc-800/50' : ''
          }`}
        >
          <div className="mt-0.5 text-[#C5A059]">{level.icon}</div>
          <div className="flex-1">
            <div className="flex items-center gap-3">
              <span className="text-xs font-semibold tracking-[0.2em] text-[#C5A059] uppercase">
                {level.label}
              </span>
              <span className="text-[11px] tracking-wide text-zinc-400 italic">{level.desc}</span>
            </div>
            <p className="mt-1.5 text-base text-zinc-200">
              {level.notes.join(' · ')}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}
