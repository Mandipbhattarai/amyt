import Link from "next/link";
import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import { DynamoDBDocumentClient, ScanCommand } from "@aws-sdk/lib-dynamodb";

// --- Setup DynamoDB client ---
const dynamoClient = new DynamoDBClient({
  region: process.env.AWS_REGION!,
  credentials: {
    accessKeyId: process.env.AWS_ACCESS_KEY_ID!,
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY!,
  },
});

const docClient = DynamoDBDocumentClient.from(dynamoClient);

export default async function HomePage() {
  // --- Fetch latest homes from DynamoDB ---
  let featuredHomes: any[] = [];

  try {
    const result = await docClient.send(
      new ScanCommand({
        TableName: process.env.DYNAMO_HOMES_TABLE || "Homes",
      })
    );

    featuredHomes = result.Items || [];

    // Sort newest first by createdAt (descending)
    featuredHomes.sort(
      (a, b) =>
        new Date(b.createdAt || 0).getTime() -
        new Date(a.createdAt || 0).getTime()
    );

    // Take only top 3
    featuredHomes = featuredHomes.slice(0, 3);
  } catch (err) {
    console.error("Error fetching homes:", err);
  }

  return (
    <main className="min-h-dvh bg-neutral-950 text-neutral-100">
      <section className="mx-auto max-w-5xl px-4 py-12 md:py-16">
        {/* Header */}
        <div className="flex flex-col items-start gap-6">
          <h1 className="text-balance text-3xl font-semibold md:text-5xl">
            Find, List, and Track Homes with Confidence
          </h1>
          <p className="max-w-2xl text-pretty text-neutral-300 leading-relaxed">
            Upload property details, securely store documents in S3, and browse
            listings by location or sort by price and date—all in a fast,
            professional, and minimal interface.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/upload-home"
              className="inline-flex items-center rounded-md bg-orange-600 px-4 py-2 text-sm font-medium text-white hover:bg-orange-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-500/40"
            >
              List a Home
            </Link>
            <Link
              href="/homes"
              className="inline-flex items-center rounded-md border border-neutral-800 bg-neutral-900 px-4 py-2 text-sm font-medium text-neutral-100 hover:bg-neutral-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-neutral-700"
            >
              View Listings
            </Link>
          </div>
        </div>

        {/* Featured Homes from DynamoDB */}
        <div className="mt-12">
          {featuredHomes.length === 0 ? (
            <p className="text-center text-neutral-400">No homes to show</p>
          ) : (
            <div className="grid gap-6 md:grid-cols-3">
              {featuredHomes.map((home: any) => (
                <div
                  key={home.id}
                  className="rounded-lg border border-neutral-800 bg-neutral-900 p-5 hover:border-neutral-700"
                >
                  <img
                    src={home.s3Url}
                    alt={home.title}
                    className="aspect-[16/10] w-full rounded-md object-cover"
                  />
                  <div className="mt-4 space-y-1.5">
                    <h3 className="text-sm font-medium">{home.title}</h3>
                    <p className="text-sm text-neutral-300">
                      {home.location} • Listed: {home.dateListed}
                    </p>
                    <p className="text-sm font-semibold text-orange-500">
                      ${Number(home.price).toLocaleString()}
                    </p>
                  </div>
                  <div className="mt-4">
                    <Link
                      href={`/homes/location/${encodeURIComponent(
                        home.location
                      )}`}
                      className="text-sm text-orange-400 hover:text-orange-300"
                    >
                      Explore similar listings →
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Value props */}
        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {[
            {
              title: "Fast Uploads",
              desc: "Upload PDFs or images directly to S3 with secure presigned URLs.",
            },
            {
              title: "Filter & Sort",
              desc: "Browse by location or sort by price and date.",
            },
            {
              title: "Clean & Responsive",
              desc: "Minimal UI that looks great on mobile and desktop.",
            },
          ].map((f, i) => (
            <div
              key={i}
              className="rounded-lg border border-neutral-800 bg-neutral-900 p-5"
            >
              <h4 className="text-base font-semibold">{f.title}</h4>
              <p className="mt-2 text-sm text-neutral-300 leading-relaxed">
                {f.desc}
              </p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
