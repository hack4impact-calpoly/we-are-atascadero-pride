import type { NewsItem } from "@/data/news";

// Publication dates have no time, so format them in UTC to keep the day from shifting.
const dateFormatter = new Intl.DateTimeFormat("en-US", { dateStyle: "long", timeZone: "UTC" });

type NewsSectionProps = {
  id: string;
  heading: string;
  items: NewsItem[];
  emptyMessage: string;
};

export default function NewsSection({ id, heading, items, emptyMessage }: NewsSectionProps) {
  const headingId = `${id}-heading`;

  return (
    <section aria-labelledby={headingId} className="mt-10">
      <h2 id={headingId} className="text-2xl font-semibold">
        {heading}
      </h2>
      {items.length === 0 ? (
        <p className="mt-4 text-gray-700">{emptyMessage}</p>
      ) : (
        <ul className="mt-4 space-y-4">
          {items.map((item) => (
            <li key={item.id}>
              <NewsCard item={item} />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

function NewsCard({ item }: { item: NewsItem }) {
  const isArchived = item.status === "archived";

  return (
    <article className={`rounded-lg border border-gray-300 p-5 wrap-break-word ${isArchived ? "bg-gray-100" : ""}`}>
      {isArchived && (
        <p className="mb-2 inline-block rounded bg-gray-700 px-2 py-0.5 text-sm font-medium text-white">Archived</p>
      )}
      <h3 className="text-xl font-semibold">{item.title}</h3>
      <time dateTime={item.publishedOn} className="mt-1 block text-sm text-gray-700">
        {dateFormatter.format(new Date(item.publishedOn))}
      </time>
      <p className="mt-3">{item.summary}</p>
      {!isArchived && item.action && (
        <a
          href={item.action.href}
          className="mt-3 inline-block py-2 font-medium text-blue-800 underline underline-offset-4 hover:no-underline"
        >
          {item.action.label}
        </a>
      )}
    </article>
  );
}
