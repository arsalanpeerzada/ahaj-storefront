import type { Metadata } from 'next';
import Link from 'next/link';
import AnimatedSection from '../components/ui/AnimatedSection';
import FAQAccordion from '../components/faq/FAQAccordion';

export const metadata: Metadata = {
  title: 'FAQ',
  description: 'Frequently asked questions about AHAJ Fragrances — ordering, shipping, products, and returns.',
};

export default function FAQPage() {
  return (
    <div className="pt-28 pb-20">
      <div className="container-main">
        {/* Heading */}
        <AnimatedSection>
          <div className="mb-16 text-center">
            <p className="text-[10px] font-medium tracking-[0.3em] text-[#C5A059]/60 uppercase">
              Help Center
            </p>
            <h1 className="mt-3 font-display text-4xl tracking-wide text-white md:text-5xl">
              Frequently Asked Questions
            </h1>
            <p className="mx-auto mt-4 max-w-md text-sm text-zinc-500">
              Everything you need to know about AHAJ Fragrances, ordering, and shipping.
            </p>
            <div className="mx-auto mt-4 h-px w-12 bg-gradient-to-r from-transparent via-[#C5A059] to-transparent" />
          </div>
        </AnimatedSection>

        {/* FAQ Accordion */}
        <FAQAccordion />

        {/* CTA */}
        <AnimatedSection>
          <div className="mt-20 rounded-sm border border-zinc-800/50 bg-[#0a0a0a] p-10 text-center md:p-14">
            <h2 className="font-display text-2xl tracking-wide text-white">
              Still Have Questions?
            </h2>
            <p className="mx-auto mt-3 max-w-md text-sm text-zinc-500">
              Can&apos;t find what you&apos;re looking for? We&apos;re always happy to help.
            </p>
            <div className="mt-6 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <a
                href="https://wa.me/923210355524?text=Hi%20AHAJ!%20I%20have%20a%20question."
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold"
              >
                <span>Chat on WhatsApp</span>
              </a>
              <Link href="/contact" className="btn-outline-gold">
                Contact Us
              </Link>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </div>
  );
}
