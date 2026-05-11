import Link from "next/link";

export default function NotFoundPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-4 text-center">
      <p className="text-sm font-semibold text-[var(--brand)]">404</p>
      <h1 className="mt-3 text-4xl font-black">Page not found</h1>
      <p className="mt-4 max-w-xl text-base leading-7 text-slate-600 dark:text-slate-300">
        The page you are looking for does not exist or may have moved to a different learning path.
      </p>
      <Link href="/" className="mt-6 rounded-full bg-[var(--brand)] px-5 py-3 text-sm font-semibold text-white">
        Return home
      </Link>
    </main>
  );
}
