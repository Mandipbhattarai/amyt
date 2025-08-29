import { notFound } from "next/navigation";
import { HomeTable } from "@/components/home-table";
import { Navbar } from "@/components/navbar";

export default function HomesSortedPage({
  params,
}: {
  params: { criteria: string };
}) {
  const c = params.criteria;
  if (c !== "price" && c !== "date") return notFound();
  return (
    <main className="min-h-dvh bg-neutral-950 px-4 pb-10 text-neutral-100">
      <div className="mx-auto mt-8 max-w-5xl space-y-6">
        <div>
          <h1 className="text-lg font-semibold">
            Listings sorted by{" "}
            {c === "price" ? "Price (Ascending)" : "Date (Newest First)"}
          </h1>
          <p className="text-sm text-neutral-300">
            Use the main listings page for more options.
          </p>
        </div>
        <HomeTable sort={c as "price" | "date"} />
      </div>
    </main>
  );
}
