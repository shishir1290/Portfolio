import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[#050816] px-4 text-center text-[#F8FAFC]">
      <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-[#6366F1] via-[#06B6D4] to-[#A855F7] p-[2px]">
        <div className="flex h-full w-full items-center justify-center rounded-[14px] bg-[#050816] font-display text-lg font-bold">
          SIS
        </div>
      </div>
      <h1 className="font-display text-6xl font-bold text-gradient">404</h1>
      <p className="mt-3 text-lg text-[#94A3B8]">
        The 3D coordinate you requested does not exist.
      </p>
      <Link
        href="/"
        className="mt-6 rounded-xl bg-gradient-to-r from-[#6366F1] to-[#06B6D4] px-6 py-3 text-sm font-semibold text-white transition hover:scale-105"
      >
        Return to Portfolio
      </Link>
    </main>
  );
}

