"use client";

import { useEffect, useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";
import { Card } from "@/app/ui/card";
import LiveProjectPreview from "@/components/LiveProjectPreview";
import { projects } from "@/lib/data";
import createSlug from "@/util/use-slug";

export default function ProjectsListing() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [pageSize, setPageSize] = useState(4);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 768px)");
    const updatePageSize = () => setPageSize(mediaQuery.matches ? 8 : 4);

    updatePageSize();
    mediaQuery.addEventListener("change", updatePageSize);
    return () => mediaQuery.removeEventListener("change", updatePageSize);
  }, []);

  const totalPages = Math.max(1, Math.ceil(projects.length / pageSize));
  const requestedPage = Number(searchParams.get("page"));
  const currentPage = Number.isInteger(requestedPage) && requestedPage > 0
    ? Math.min(requestedPage, totalPages)
    : 1;

  useEffect(() => {
    const params = new URLSearchParams(searchParams.toString());
    const pageValue = params.get("page");
    const shouldRemovePage = !pageValue || pageValue === "1" || !/^\\d+$/.test(pageValue);
    const shouldClampPage = !shouldRemovePage && Number(pageValue) > totalPages;

    if (shouldRemovePage) {
      if (pageValue) {
        params.delete("page");
        const query = params.toString();
        router.replace(query ? `${pathname}?${query}` : pathname, { scroll: false });
      }
      return;
    }

    if (shouldClampPage) {
      params.set("page", String(totalPages));
      router.replace(`${pathname}?${params.toString()}`, { scroll: false });
    }
  }, [pathname, router, searchParams, totalPages]);

  const visibleProjects = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return projects.slice(start, start + pageSize);
  }, [currentPage, pageSize]);

  const goToPage = (nextPage: number) => {
    const safePage = Math.min(Math.max(nextPage, 1), totalPages);
    const params = new URLSearchParams(searchParams.toString());

    if (safePage === 1) {
      params.delete("page");
    } else {
      params.set("page", String(safePage));
    }

    const query = params.toString();
    router.push(query ? `${pathname}?${query}` : pathname, { scroll: false });
  };

  return (
    <main className="min-h-screen bg-[#f7f6f3] px-5 py-12 sm:py-16">
      <div className="landing-container mx-auto w-[min(100%,76rem)]">
        <section className="landing-ai-shell relative overflow-hidden rounded-4xl border border-[rgba(10,10,10,0.07)] bg-[radial-gradient(circle_at_top_left,rgba(246,213,247,0.16),transparent_24%),radial-gradient(circle_at_88%_14%,rgba(255,225,147,0.12),transparent_18%),linear-gradient(180deg,rgba(255,255,255,0.82),rgba(255,255,255,0.68))] p-5 shadow-[0_20px_48px_rgba(15,23,42,0.05),0_1px_0_rgba(255,255,255,0.74)_inset] sm:p-8">
          <header className="mb-8 max-w-3xl">
            <span className="inline-flex rounded-full border border-black/10 bg-white/70 px-3 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#737373]">
              Selected Work
            </span>
            <h1 className="mt-4 font-['Fraunces',Georgia,serif] text-[clamp(2.4rem,6vw,4.2rem)] font-bold leading-none tracking-[-0.04em] text-[#0a0a0a]">
              Projects
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-[1.72] text-[#525252]">
              A collection of products and experiences built to solve practical problems.
            </p>
          </header>

          <div className="mb-5 flex items-center justify-between gap-3 text-sm text-[#737373]">
            <span>{projects.length} projects</span>
            <span>Page {currentPage} of {totalPages}</span>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {visibleProjects.map((project) => (
              <Link key={project.id} href={`/projects/${createSlug(project.title)}`} className="block">
                <Card className="overflow-hidden rounded-2xl border border-black/10 bg-[#fff7e8] p-0 shadow-none transition-all hover:-translate-y-1 hover:border-black/25">
                  <LiveProjectPreview title={project.title} url={project.liveUrl} compact className="rounded-none" />
                  <div className="bg-[linear-gradient(135deg,#fff7e8_0%,#f4f0e8_100%)] px-5 py-2.5">
                    <h2 className="text-lg font-semibold tracking-tight text-[#171512]">{project.title}</h2>
                  </div>
                </Card>
              </Link>
            ))}
          </div>

          {totalPages > 1 && (
            <nav aria-label="Projects pagination" className="mt-8 flex flex-wrap items-center justify-center gap-2">
              <button
                type="button"
                onClick={() => goToPage(currentPage - 1)}
                disabled={currentPage === 1}
                className="inline-flex h-10 items-center gap-1 rounded-full border border-black/10 bg-white/70 px-4 text-sm font-medium text-[#292622] transition-colors hover:bg-white disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ChevronLeft className="h-4 w-4" /> Previous
              </button>

              {Array.from({ length: totalPages }, (_, index) => index + 1).map((pageNumber) => (
                <button
                  key={pageNumber}
                  type="button"
                  onClick={() => goToPage(pageNumber)}
                  aria-current={currentPage === pageNumber ? "page" : undefined}
                  className={`h-10 min-w-10 rounded-full border px-3 text-sm font-semibold transition-colors ${
                    currentPage === pageNumber
                      ? "border-[#292622] bg-[#292622] text-white"
                      : "border-black/10 bg-white/70 text-[#292622] hover:bg-white"
                  }`}
                >
                  {pageNumber}
                </button>
              ))}

              <button
                type="button"
                onClick={() => goToPage(currentPage + 1)}
                disabled={currentPage === totalPages}
                className="inline-flex h-10 items-center gap-1 rounded-full border border-black/10 bg-white/70 px-4 text-sm font-medium text-[#292622] transition-colors hover:bg-white disabled:cursor-not-allowed disabled:opacity-40"
              >
                Next <ChevronRight className="h-4 w-4" />
              </button>
            </nav>
          )}
        </section>
      </div>
    </main>
  );
}
