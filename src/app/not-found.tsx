import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="flex min-h-[80vh] flex-col items-center justify-center px-6 text-center">
      <p className="font-display text-8xl text-[#C5A059]/15 md:text-9xl">404</p>
      <h1 className="-mt-4 font-display text-2xl tracking-wide text-white md:text-3xl">
        Page Not Found
      </h1>
      <p className="mt-3 max-w-md text-sm text-zinc-300">
        The page you&apos;re looking for doesn&apos;t exist or has been moved.
      </p>
      <div className="mt-8">
        <Link href="/" className="btn-gold">
          <span>Back to Home</span>
        </Link>
      </div>
    </div>
  );
}
