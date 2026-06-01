import type { Metadata } from 'next';
import AnimatedSection from '../components/ui/AnimatedSection';
import ContactForm from '../components/contact/ContactForm';

export const metadata: Metadata = {
  title: 'Contact Us',
  description: 'Get in touch with AHAJ Fragrances via WhatsApp, Instagram, or email. We\'re here to help you find your perfect scent.',
};

const contactMethods = [
  {
    title: 'WhatsApp',
    description: 'Chat with us directly',
    detail: 'Quick responses, easy ordering',
    href: "https://wa.me/923210355524?text=Hi%20AHAJ!%20I'd%20like%20to%20know%20more%20about%20your%20fragrances.",
    color: '#25D366',
    icon: (
      <svg className="h-8 w-8" viewBox="0 0 24 24" fill="currentColor">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
      </svg>
    ),
  },
  {
    title: 'Instagram',
    description: '@ahajfragrance',
    detail: 'Follow for updates & launches',
    href: 'https://www.instagram.com/ahajfragrance/',
    color: '#E1306C',
    icon: (
      <svg className="h-8 w-8" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
      </svg>
    ),
  },
  {
    title: 'Email',
    description: 'hello@ahajfragrance.com',
    detail: 'We reply within 24 hours',
    href: 'mailto:hello@ahajfragrance.com',
    color: '#C5A059',
    icon: (
      <svg className="h-8 w-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
      </svg>
    ),
  },
];

export default function ContactPage() {
  return (
    <div className="pt-28 pb-20">
      <div className="container-main">
        {/* Heading */}
        <AnimatedSection>
          <div className="mb-16 text-center">
            <p className="text-[10px] font-medium tracking-[0.3em] text-[#C5A059]/60 uppercase">
              We&apos;d love to hear from you
            </p>
            <h1 className="mt-3 font-display text-4xl tracking-wide text-white md:text-5xl">
              Get in Touch
            </h1>
            <p className="mx-auto mt-4 max-w-md text-sm text-zinc-500">
              Have a question about our fragrances? Want to place an order?
              Reach out to us through any of these channels.
            </p>
            <div className="mx-auto mt-4 h-px w-12 bg-gradient-to-r from-transparent via-[#C5A059] to-transparent" />
          </div>
        </AnimatedSection>

        {/* Contact Methods */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {contactMethods.map((method, i) => (
            <AnimatedSection key={method.title} delay={i * 100}>
              <a
                href={method.href}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-card group block rounded-sm p-8 text-center transition-all duration-300 hover:border-[rgba(197,160,89,0.3)]"
              >
                <div
                  className="mx-auto w-fit transition-transform duration-300 group-hover:scale-110"
                  style={{ color: method.color }}
                >
                  {method.icon}
                </div>
                <h3 className="mt-5 font-display text-lg tracking-widest text-white uppercase">
                  {method.title}
                </h3>
                <p className="mt-2 text-sm text-zinc-400">{method.description}</p>
                <p className="mt-1 text-[11px] text-zinc-600">{method.detail}</p>
              </a>
            </AnimatedSection>
          ))}
        </div>

        {/* Contact Form */}
        <div className="mx-auto mt-20 max-w-2xl">
          <AnimatedSection>
            <div className="mb-10 text-center">
              <h2 className="font-display text-2xl tracking-wide text-white">
                Send Us a Message
              </h2>
              <div className="mx-auto mt-3 h-px w-12 bg-[#C5A059]/30" />
            </div>
          </AnimatedSection>

          <AnimatedSection delay={100}>
            <ContactForm />
          </AnimatedSection>
        </div>

        {/* Business Info */}
        <AnimatedSection>
          <div className="mt-16 text-center">
            <div className="inline-flex items-center gap-6 rounded-sm border border-zinc-800/50 bg-[#0a0a0a] px-8 py-4 text-sm text-zinc-500">
              <span>🕐 Mon-Sat, 10 AM - 8 PM PKT</span>
              <span className="h-4 w-px bg-zinc-800" />
              <span>🇵🇰 Based in Pakistan</span>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </div>
  );
}
