import Link from "next/link";

export default function NotFound() {
  return (
    <section className="container-page flex min-h-[70vh] flex-col justify-center pt-24">
      <p className="eyebrow">404</p>
      <h1 className="mt-4 text-5xl font-medium tracking-[-0.04em]">
        This page doesn&apos;t <em className="font-serif font-normal italic">exist.</em>
      </h1>
      <Link href="/" className="mt-8 text-sm text-muted underline underline-offset-4 hover:text-fg">
        Back to the homepage
      </Link>
    </section>
  );
}
