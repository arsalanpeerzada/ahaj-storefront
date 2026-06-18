'use client';

import { useState } from 'react';
import { faqItems, faqCategories } from '@/lib/data/faq';

export default function FAQAccordion() {
  const [activeCategory, setActiveCategory] = useState<string>(faqCategories[0]);
  const [openItem, setOpenItem] = useState<number | null>(null);

  const filtered = faqItems.filter((item) => item.category === activeCategory);

  return (
    <div>
      {/* Category Tabs */}
      <div className="mb-10 flex flex-wrap items-center justify-center gap-3">
        {faqCategories.map((cat) => (
          <button
            key={cat}
            onClick={() => {
              setActiveCategory(cat);
              setOpenItem(null);
            }}
            className={`rounded-full px-5 py-2 text-[11px] font-medium tracking-[0.1em] uppercase transition-all duration-300 ${
              activeCategory === cat
                ? 'bg-[#C5A059] text-black'
                : 'border border-zinc-700 text-zinc-400 hover:border-[#C5A059]/50 hover:text-zinc-200'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Accordion */}
      <div className="mx-auto max-w-3xl divide-y divide-zinc-800/50">
        {filtered.map((item) => {
          const isOpen = openItem === item.id;
          return (
            <div key={item.id}>
              <button
                onClick={() => setOpenItem(isOpen ? null : item.id)}
                className="flex w-full items-center justify-between py-5 text-left transition-colors"
              >
                <span className={`text-sm font-medium transition-colors ${isOpen ? 'text-[#C5A059]' : 'text-zinc-300'}`}>
                  {item.question}
                </span>
                <svg
                  className={`h-4 w-4 shrink-0 text-[#C5A059] transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                </svg>
              </button>
              <div
                className="overflow-hidden transition-all duration-300"
                style={{
                  maxHeight: isOpen ? '200px' : '0',
                  opacity: isOpen ? 1 : 0,
                }}
              >
                <p className="pb-5 text-sm leading-relaxed text-zinc-300">
                  {item.answer}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
