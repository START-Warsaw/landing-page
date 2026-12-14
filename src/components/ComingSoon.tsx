import Link from "next/link";
import { ArrowLeft } from "@phosphor-icons/react/dist/ssr";

export default function ComingSoon({ title }: { title: string }) {
  return (
    <>
      <main className="flex min-h-[70svh] flex-col items-center justify-center bg-navy px-6 py-20 text-center">
        <p className="eyebrow mb-5">{title}</p>
        <h1 className="h-page mb-6">Coming<br />soon</h1>
        <p className="body-copy mb-10 max-w-sm">This page is under construction. Check back soon.</p>
        <Link href="/" className="btn btn-ghost">
          <ArrowLeft size={14} weight="bold" />
          Back to home
        </Link>
      </main>
    </>
  );
}
