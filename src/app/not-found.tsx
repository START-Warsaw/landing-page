import Link from "next/link";
import { ArrowLeft } from "@phosphor-icons/react/dist/ssr";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata = { title: "Page not found – START Warsaw" };

export default function NotFound() {
  return (
    <>
      <Navbar />
      <div className="h-[68px]" />
      <main className="flex min-h-[70svh] flex-col items-center justify-center bg-navy px-6 py-20 text-center">
        <p className="eyebrow mb-5">Error 404</p>
        <h1 className="h-page mb-6">Page<br />not found</h1>
        <p className="body-copy mb-10 max-w-sm">
          This page doesn&apos;t exist, or it moved. Head back and keep building.
        </p>
        <Link href="/" className="btn btn-primary">
          <ArrowLeft size={14} weight="bold" />
          Back to home
        </Link>
      </main>
      <Footer />
    </>
  );
}
