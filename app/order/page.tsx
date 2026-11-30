import OrderFlow from "@/components/order/order-flow";
import type { Metadata } from "next";
import { Suspense } from "react";

export const metadata: Metadata = {
  title: "Request a Keepsake Quote | Magic Memory Crafts",
  description:
    "Build an email request for a quote on a photo frame or flower keepsake.",
  alternates: { canonical: "/order" },
};

function PickerSkeleton() {
  return (
    <div className="grid gap-5 md:grid-cols-2" aria-hidden="true">
      {[0, 1].map((i) => (
        <div key={i} className="h-80 animate-pulse rounded-3xl border-2 border-border bg-surface" />
      ))}
    </div>
  );
}

export default function OrderPage() {
  return (
    <main id="main-content" tabIndex={-1} className="relative overflow-hidden outline-none">
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[32rem] bg-linear-to-b from-rose-100/60 via-amber-50/40 to-transparent dark:from-rose-500/10 dark:via-amber-500/5" />

      <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:py-20">
        <header className="mx-auto max-w-2xl text-center">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">What would you like to keep?</h1>
          <p className="mt-4 text-lg text-muted">
            Choose a keepsake and tell us what you have in mind. We’ll turn your choices into an email draft you can send for a quote.
          </p>
        </header>

        <div className="mt-12">
          <Suspense fallback={<PickerSkeleton />}>
            <OrderFlow />
          </Suspense>
        </div>
      </div>
    </main>
  );
}
