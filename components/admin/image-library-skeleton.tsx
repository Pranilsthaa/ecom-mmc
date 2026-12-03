import { imagePlacements } from "@/lib/cms/image-types";

export const adminPhotoGridClass = "grid grid-cols-3 items-start gap-2 sm:grid-cols-4 xl:grid-cols-6";

export function AdminPhotoSkeletons({ count }: { count: number }) {
  return Array.from({ length: count }, (_, index) => (
    <li key={`pending-photo-${index}`} aria-hidden="true" className="overflow-hidden rounded-lg border border-border bg-surface">
      <div className="shop-skeleton aspect-[4/3]" />
      <div className="space-y-3 p-2">
        <div className="shop-skeleton h-2.5 w-4/5 rounded-full" />
        <div className="shop-skeleton h-2.5 w-2/5 rounded-full" />
      </div>
    </li>
  ));
}

export default function ImageLibrarySkeleton() {
  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 sm:py-14">
      <span className="sr-only" role="status">Loading the image library…</span>
      <div aria-hidden="true">
        <div className="mb-7 flex justify-between border-b border-border pb-5">
          <div className="shop-skeleton h-9 w-52 rounded-lg" />
          <div className="shop-skeleton mt-3 h-3 w-14 rounded-full" />
        </div>
        <div className="grid items-start gap-8 lg:grid-cols-[19rem_minmax(0,1fr)]">
          <div className="space-y-4 rounded-2xl border border-border bg-surface p-4 sm:p-5">
            <div className="shop-skeleton h-5 w-28 rounded-md" />
            <div className="shop-skeleton h-11 w-full rounded-lg" />
            <div className="shop-skeleton h-3 w-32 rounded-full" />
            <div className="shop-skeleton h-10 w-full rounded-lg" />
            <div className="shop-skeleton h-11 w-full rounded-full" />
          </div>
          <div className="min-w-0 space-y-8">
            {imagePlacements.map(({ value }) => (
              <div key={value}>
                <div className="shop-skeleton mb-3 h-5 w-40 rounded-md" />
                <ul className={adminPhotoGridClass}>
                  <AdminPhotoSkeletons count={6} />
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
