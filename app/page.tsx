// app/page.tsx
import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen items-center justify-center bg-zinc-50 dark:bg-zinc-950 font-sans px-4">
      <main className="flex w-full max-w-3xl flex-col items-center justify-between p-8 md:p-12 bg-white dark:bg-zinc-900 rounded-2xl shadow-sm border border-zinc-200/60 dark:border-zinc-800/80 my-8">
        {/* Top Header Section */}
        <div className="flex w-full justify-between items-center border-b border-zinc-100 dark:border-zinc-800/60 pb-6">
          <Image
            className="dark:invert h-auto w-auto"
            src="/next.svg"
            alt="Next.js logo"
            width={110}
            height={22}
            priority
          />
          <Link
            href="/login"
            className="px-5 py-2 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 rounded-full shadow-sm transition-all duration-200"
          >
            Sign In
          </Link>
        </div>

        {/* Main Hero Content */}
        <div className="flex flex-col items-center gap-4 text-center sm:items-start sm:text-left my-16 w-full">
          <span className="px-3 py-1 text-xs font-semibold text-blue-700 bg-blue-50 dark:text-blue-300 dark:bg-blue-950/40 rounded-md">
            Day 5: Advanced Next.js
          </span>
          <h1 className="max-w-md text-3xl md:text-4xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 leading-tight">
            Secure Blog Management & CRUD API Gateway
          </h1>
          <p className="max-w-xl text-base md:text-lg text-zinc-600 dark:text-zinc-400 leading-relaxed">
            This platform is protected by an Edge-compatible global JWT
            middleware layer. Authenticate to manage file-persistent dataset
            storage architectures.
          </p>
        </div>

        {/* Call to Actions Footer */}
        <div className="flex flex-col gap-3 font-medium sm:flex-row w-full sm:w-auto sm:self-start">
          <a
            className="flex h-11 items-center justify-center gap-2 rounded-xl bg-zinc-900 text-zinc-50 dark:bg-zinc-50 dark:text-zinc-900 px-6 text-sm transition-colors hover:bg-zinc-800 dark:hover:bg-zinc-200"
            href="https://vercel.com/new"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Image
              className="dark:invert h-auto w-auto" // 🎯 FIX: Added h-auto and w-auto here to clear the warning
              src="/vercel.svg"
              alt="Vercel logomark"
              width={14}
              height={14}
            />
            Deploy Project
          </a>
          <a
            className="flex h-11 items-center justify-center rounded-xl border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 px-6 text-sm transition-colors hover:bg-zinc-50 dark:hover:bg-zinc-800/40"
            href="https://nextjs.org/docs"
            target="_blank"
            rel="noopener noreferrer"
          >
            Read Documentation
          </a>
        </div>
      </main>
    </div>
  );
}
