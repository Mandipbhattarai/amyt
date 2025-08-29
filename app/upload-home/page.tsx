"use client";

import type React from "react";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Navbar } from "@/components/navbar";

export default function UploadHomePage() {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState<number | "">("");
  const [location, setLocation] = useState("");
  const [dateListed, setDateListed] = useState<string>("");
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setMessage(null);

    if (!title || !price || !location || !dateListed || !file) {
      setMessage("Please fill in all fields.");
      return;
    }

    try {
      setLoading(true);

      const upRes = await fetch("/api/upload", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fileName: file.name,
          contentType: file.type || "application/octet-stream",
        }),
      });
      if (!upRes.ok) throw new Error("Failed to create upload URL");
      const { key, url, s3Url } = await upRes.json();

      const putRes = await fetch(url, {
        method: "PUT",
        headers: { "Content-Type": file.type || "application/octet-stream" },
        body: file,
      });
      if (!putRes.ok) throw new Error("Failed to upload file to S3");

      const metaRes = await fetch("/api/homes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title,
          price: Number(price),
          location,
          dateListed,
          s3Key: key,
          s3Url,
        }),
      });
      if (!metaRes.ok) {
        const err = await metaRes.json().catch(() => ({}));
        throw new Error(err?.error || "Failed to save metadata");
      }

      setMessage("Upload successful! Redirecting…");
      setTimeout(() => router.push("/homes"), 600);
    } catch (err: any) {
      setMessage(err?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-dvh bg-neutral-950 px-4 pb-10 text-neutral-100">
      <div className="mx-auto mt-8 max-w-2xl">
        <div className="rounded-xl border border-neutral-800 bg-neutral-950 p-6 shadow-lg">
          <h1 className="text-lg font-semibold">Upload a Home</h1>
          <p className="mt-1 text-sm text-neutral-300">
            Add details and a PDF/image of the property.
          </p>

          <form onSubmit={onSubmit} className="mt-6 grid gap-4">
            <div className="grid gap-2">
              <label className="text-sm text-neutral-300">Title</label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="rounded-md border border-neutral-800 bg-neutral-950 px-3 py-2 text-sm text-neutral-100 outline-none placeholder:text-neutral-500 focus:border-neutral-700"
                placeholder='e.g. "Cozy 2BHK in Ashdod"'
                required
              />
            </div>

            <div className="grid gap-2">
              <label className="text-sm text-neutral-300">Price (USD)</label>
              <input
                type="number"
                value={price}
                onChange={(e) =>
                  setPrice(e.target.value === "" ? "" : Number(e.target.value))
                }
                className="rounded-md border border-neutral-800 bg-neutral-950 px-3 py-2 text-sm text-neutral-100 outline-none placeholder:text-neutral-500 focus:border-neutral-700"
                placeholder="420000"
                required
              />
            </div>

            <div className="grid gap-2">
              <label className="text-sm text-neutral-300">Location</label>
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="rounded-md border border-neutral-800 bg-neutral-950 px-3 py-2 text-sm text-neutral-100 outline-none placeholder:text-neutral-500 focus:border-neutral-700"
                placeholder="Ashdod"
                required
              />
            </div>

            <div className="grid gap-2">
              <label className="text-sm text-neutral-300">Date Listed</label>
              <input
                type="date"
                value={dateListed}
                onChange={(e) => setDateListed(e.target.value)}
                className="rounded-md border border-neutral-800 bg-neutral-950 px-3 py-2 text-sm text-neutral-100 outline-none focus:border-neutral-700"
                required
              />
            </div>

            <div className="grid gap-2">
              <label className="text-sm text-neutral-300">
                File (Image or PDF)
              </label>
              <input
                type="file"
                accept="image/*,application/pdf"
                onChange={(e) => setFile(e.target.files?.[0] ?? null)}
                className="rounded-md border border-neutral-800 bg-neutral-950 file:mr-3 file:rounded file:border-0 file:bg-neutral-800 file:px-3 file:py-2 file:text-sm file:text-neutral-100 hover:file:bg-neutral-700"
                required
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center justify-center rounded-md bg-orange-600 px-4 py-2 text-sm font-medium text-white hover:bg-orange-500 disabled:opacity-60"
            >
              {loading ? "Uploading…" : "Upload"}
            </button>

            {message && (
              <div
                className="rounded-md border border-neutral-800 bg-neutral-950 px-3 py-2 text-sm text-neutral-200"
                role="status"
              >
                {message}
              </div>
            )}
          </form>
        </div>
      </div>
    </main>
  );
}
