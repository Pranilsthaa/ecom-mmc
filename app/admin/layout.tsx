import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Image admin | Magic Memory Crafts",
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: LayoutProps<"/admin">) {
  return children;
}
