import { Suspense } from "react";
import ProjectsListing from "@/components/ProjectsListing";

export default function ProjectsPage() {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen bg-[#f7f6f3] px-5 py-12 sm:py-16">
          <div className="mx-auto h-96 w-[min(100%,76rem)] animate-pulse rounded-4xl border border-black/5 bg-white/60" />
        </main>
      }
    >
      <ProjectsListing />
    </Suspense>
  );
}
