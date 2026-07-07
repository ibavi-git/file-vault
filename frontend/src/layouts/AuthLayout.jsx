import { Cloud } from 'lucide-react';
import { Outlet } from 'react-router-dom';

export default function AuthLayout() {
  return (
    <main className="grid min-h-screen bg-slate-950 text-white lg:grid-cols-[0.9fr_1.1fr]">
      <section className="flex flex-col justify-between border-r border-white/10 bg-slate-900 px-8 py-8">
        <div className="flex items-center gap-3">
          <span className="rounded-lg bg-teal-500 p-2 text-slate-950">
            <Cloud className="h-6 w-6" />
          </span>
          <span className="text-xl font-bold">CloudVault</span>
        </div>
        <div className="my-16 max-w-lg">
          <h1 className="text-4xl font-bold tracking-normal sm:text-5xl">Private storage for files that matter.</h1>
          <p className="mt-5 text-base leading-7 text-slate-300">
            Secure uploads, organized search, previews, and account-bound access in a focused dashboard.
          </p>
        </div>
        <p className="text-sm text-slate-400">JWT secured | Cloudinary backed | MongoDB indexed</p>
      </section>
      <section className="flex items-center justify-center bg-slate-50 p-6 text-slate-950 dark:bg-slate-950 dark:text-white">
        <Outlet />
      </section>
    </main>
  );
}
