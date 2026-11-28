import Link from "next/link";
import { hasGoogleSession } from "@/lib/google-session";

const AUTH_ERRORS: Record<string, string> = {
  cancelled: "Google connection was cancelled. Try again when you are ready.",
  missing_code: "Google did not finish connecting. Please try again.",
  state_error: "This connection attempt expired. Please start again from this page.",
  token_error: "We could not complete your Google connection. Please try again.",
  token_exchange_error: "Google rejected the authorization code. Please start again.",
  missing_refresh_token: "Google did not provide long-term access. Connect again and approve the requested access.",
  identity_error: "Google connected, but we could not identify the account. Please try again.",
  encryption_error: "The server could not secure your Google session. Check the token encryption key configuration.",
  session_storage_error: "Google connected, but the session could not be saved. Check the google_sessions table and permissions.",
};

export default async function ConnectGooglePhotos({
  searchParams,
}: {
  searchParams: Promise<{ auth?: string | string[] }>;
}) {
  const { auth } = await searchParams;
  const connected = await hasGoogleSession();
  const error = typeof auth === "string" ? AUTH_ERRORS[auth] : undefined;

  if (connected) {
    return (
      <main className="mx-auto flex w-full max-w-4xl flex-col gap-4 p-4 sm:p-8">
        <header className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-cyan-500 via-blue-500 to-violet-600 p-5 text-white shadow-lg shadow-cyan-200/50 sm:p-7">
          <div aria-hidden="true" className="absolute -right-10 -top-16 h-40 w-40 rounded-full bg-amber-300/35 blur-2xl" />
          <div className="relative flex items-start gap-4">
            <span aria-hidden="true" className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white text-2xl font-black text-emerald-600 shadow-sm">✓</span>
            <div className="min-w-0">
              <p className="text-sm font-bold uppercase tracking-wider text-white/75">Google Photos</p>
              <h1 className="mt-1 text-2xl font-black sm:text-3xl">Connected</h1>
              <p className="mt-1 text-sm text-white/85">Your diary is ready to save photos to its albums.</p>
            </div>
          </div>
        </header>

        {error ? <p role="alert" className="rounded-2xl border border-amber-300 bg-amber-50 p-4 text-sm font-medium text-amber-950">{error}</p> : null}

        <section className="rounded-3xl border border-white/80 bg-white/90 p-5 shadow-lg shadow-violet-100/50 sm:p-6" aria-label="Google Photos connection actions">
          <div className="flex flex-wrap gap-3">
            <Link href="/" className="inline-flex min-h-11 flex-1 items-center justify-center rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-500 px-5 py-2 text-sm font-bold text-white shadow-md sm:flex-none">
              ← Back to your diary
            </Link>
            <a href="/api/auth/google/start" className="inline-flex min-h-11 items-center rounded-xl border border-cyan-200 bg-white px-4 py-2 text-sm font-bold text-cyan-800 hover:bg-cyan-50">
              Reconnect
            </a>
            <form action="/api/auth/google/disconnect" method="post">
              <button type="submit" className="min-h-11 rounded-xl px-4 py-2 text-sm font-bold text-rose-700 hover:bg-rose-50">Disconnect</button>
            </form>
          </div>
          <details className="mt-4 border-t border-slate-100 pt-3 text-sm text-slate-600">
            <summary className="cursor-pointer font-semibold text-slate-700">Connection help</summary>
            <p className="mt-2">Reconnect only to switch accounts or renew Google access. 1PicDiary can manage photos and albums it created, without access to your entire existing library.</p>
          </details>
        </section>
      </main>
    );
  }

  return (
    <main className="mx-auto flex w-full max-w-4xl flex-col gap-5 p-4 sm:p-8">
      <header className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-cyan-500 via-blue-500 to-violet-600 p-6 text-white shadow-xl shadow-cyan-200/60 sm:p-9">
        <div aria-hidden="true" className="absolute -right-12 -top-16 h-48 w-48 rounded-full bg-amber-300/40 blur-2xl" />
        <div className="relative">
          <Link href="/" className="inline-flex rounded-full bg-white/20 px-4 py-2 text-sm font-bold transition hover:bg-white/30">← Back to your diary</Link>
          <p className="mt-5 text-sm font-bold uppercase tracking-[0.2em] text-white/75">1PicDiary · Google Photos</p>
          <h1 className="mt-2 text-3xl font-black tracking-tight sm:text-5xl">Save your memories</h1>
          <p className="mt-2 max-w-xl text-white/90">Connect once, then save each finished diary image to your own Google Photos album.</p>
        </div>
      </header>

      {error ? <p role="alert" className="rounded-2xl border border-amber-300 bg-amber-50 p-4 text-sm font-medium text-amber-950">{error}</p> : null}

      <section className="rounded-3xl border border-cyan-100 bg-white/90 p-6 shadow-lg shadow-cyan-100/50">
        <h2 className="text-2xl font-bold">Connect Google Photos</h2>
        <p className="mt-2 text-sm text-slate-600">Choose the Google account where you want to keep your diary albums.</p>
        <a href="/api/auth/google/start" className="mt-5 inline-flex min-h-12 w-full items-center justify-center rounded-xl bg-gradient-to-r from-cyan-600 to-blue-600 px-5 py-2 font-bold text-white shadow-md sm:w-auto">Connect Google Photos</a>
        <details className="mt-5 border-t border-slate-100 pt-4 text-sm text-slate-600">
          <summary className="cursor-pointer font-semibold text-slate-800">What happens next?</summary>
          <ul className="mt-3 space-y-2">
            <li>• Add a subject and choose album names.</li>
            <li>• Upload a photo, position your text, and save.</li>
          </ul>
          <p className="mt-3">1PicDiary can access photos and albums it creates, without access to your entire existing photo library.</p>
        </details>
      </section>
    </main>
  );
}
