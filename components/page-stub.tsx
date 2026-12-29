import Link from "next/link";

/* Temporary placeholder while the inner pages are designed. */
export function PageStub({ title, note }: { title: string; note: string }) {
  return (
    <main className="flex min-h-[100dvh] flex-col justify-center px-4 md:px-8">
      <div className="mx-auto w-full max-w-[1400px]">
        <h1 className="text-6xl font-medium tracking-tighter md:text-8xl">
          {title}
        </h1>
        <p className="mt-6 max-w-md text-lg leading-relaxed text-muted">
          {note}
        </p>
        <Link
          href="/"
          className="group mt-10 inline-flex items-center gap-2 text-lg font-medium transition-colors hover:text-accent"
        >
          <span className="inline-block transition-transform group-hover:-translate-x-1.5">
            ←
          </span>
          Back home
        </Link>
      </div>
    </main>
  );
}
