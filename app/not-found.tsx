import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="bg-[#FBF5EC] px-4 py-24 sm:px-6">
      <div className="mx-auto max-w-xl border border-[#E6D8C5] bg-[#F3E6D3] p-10 text-center">
        <p className="micro-label text-[#C9707F]">Error 404</p>
        <h1 className="mt-3 font-display text-4xl font-medium text-[#1B2F6B]">
          Page Not Found
        </h1>
        <p className="mt-3 text-sm text-[#7A6A60]">
          The salon supply page you requested could not be found or has been moved.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            className="inline-flex min-h-[44px] items-center gap-2 bg-[#1B2F6B] px-6 text-xs font-medium uppercase tracking-widest text-[#FBF5EC]"
          >
            <ArrowLeft className="h-4 w-4" /> Back Home
          </Link>
          <Link
            href="/shop"
            className="inline-flex min-h-[44px] items-center border border-[#1B2F6B] bg-[#FBF5EC] px-6 text-xs font-medium uppercase tracking-widest text-[#1B2F6B]"
          >
            Browse Catalogue
          </Link>
        </div>
      </div>
    </section>
  );
}
