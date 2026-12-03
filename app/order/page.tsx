import OrderFlow from "@/components/order/order-flow";
import OrderHeader from "@/components/order/order-header";
import { pageMetadata } from "@/lib/site-seo";
import { Suspense } from "react";

export const metadata = pageMetadata(
  "/order",
  "Request a Custom Keepsake Quote",
  "Request a quote for a resin photo frame or flower preservation for a wedding bouquet, garland, varmala or maala in Nepal.",
  "frame",
);

function FormSkeleton() {
  return (
    <div
      className="h-48 rounded-3xl border border-border bg-surface"
      aria-hidden="true"
    />
  );
}

export default function OrderPage() {
  return (
    <main id="main-content" tabIndex={-1} className="outline-none">
      <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-14 lg:py-16">
        <OrderHeader />

        <div className="mt-7 sm:mt-9">
          <Suspense fallback={<FormSkeleton />}>
            <OrderFlow />
          </Suspense>
        </div>
      </div>
    </main>
  );
}
