import Link from "next/link";

export default function NotFound() {
  return (
    <main className="wrap flex min-h-svh flex-col justify-center">
      <p className="label text-muted">Error 404</p>
      <h1 className="mt-4 text-[clamp(3rem,12vw,10rem)] display">
        Not here<span className="text-red">.</span>
      </h1>
      <Link href="/" className="label mt-10 self-start text-red hover:text-fg">
        ← Back home
      </Link>
    </main>
  );
}
