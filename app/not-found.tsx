import Link from "next/link";

export default function NotFound() {
  return (
    <section className="flex min-h-svh flex-col items-center justify-center px-6 text-center">
      <p className="font-(family-name:--font-display) text-[20vw] leading-none font-black text-white/15">
        404
      </p>
      <p className="mt-4 text-sm uppercase tracking-[0.25em] text-white/60">
        This page doesn&apos;t exist
      </p>
      <Link
        href="/"
        className="mt-10 inline-block border border-white/30 px-8 py-3 text-xs uppercase tracking-[0.25em] transition-colors hover:bg-white hover:text-black"
      >
        Back to home
      </Link>
    </section>
  );
}
