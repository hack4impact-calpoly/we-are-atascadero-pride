import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import NewsSection from "@/components/NewsSection";
import { newsItems } from "@/data/news";

export const metadata: Metadata = {
  title: "News and Announcements | We Are Atascadero Pride",
  description: "Read current announcements and past updates from We Are Atascadero Pride.",
};

export default function NewsPage() {
  const newestFirst = newsItems.toSorted((a, b) => b.publishedOn.localeCompare(a.publishedOn));

  return (
    <>
      <Navbar />
      <main className="mx-auto w-full max-w-3xl px-4 py-10">
        <h1 className="text-3xl font-bold sm:text-4xl">News and Announcements</h1>
        <NewsSection
          id="current"
          heading="Current announcements"
          items={newestFirst.filter((item) => item.status === "current")}
          emptyMessage="There are no current announcements. Please check back soon."
        />
        <NewsSection
          id="archived"
          heading="Archived updates"
          items={newestFirst.filter((item) => item.status === "archived")}
          emptyMessage="There are no archived updates yet."
        />
      </main>
    </>
  );
}
