import { NextResponse } from "next/server";
import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import {
  DynamoDBDocumentClient,
  ScanCommand,
  PutCommand,
} from "@aws-sdk/lib-dynamodb";

const dynamoClient = new DynamoDBClient({
  region: process.env.AWS_REGION!,
  credentials: {
    accessKeyId: process.env.AWS_ACCESS_KEY_ID!,
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY!,
  },
});

const docClient = DynamoDBDocumentClient.from(dynamoClient);

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const location = searchParams.get("location");
    const sort = searchParams.get("sort");

    const data = await docClient.send(
      new ScanCommand({ TableName: process.env.DYNAMO_HOMES_TABLE! })
    );
    let homes = data.Items || [];

    if (location) {
      const locLower = location.toLowerCase();
      homes = homes.filter((h) => h.location?.toLowerCase().includes(locLower));
    }

    if (sort === "price") {
      homes.sort((a, b) => (a.price || 0) - (b.price || 0));
    } else if (sort === "date") {
      homes.sort(
        (a, b) =>
          new Date(b.dateListed || 0).getTime() -
          new Date(a.dateListed || 0).getTime()
      );
    } else {
      homes.sort(
        (a, b) =>
          new Date(b.createdAt || 0).getTime() -
          new Date(a.createdAt || 0).getTime()
      );
    }

    return NextResponse.json(homes);
  } catch (err: any) {
    console.error("Error fetching homes:", err);
    return NextResponse.json(
      { error: err?.message || "Failed to fetch homes" },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { title, price, location, dateListed, s3Key, s3Url } = body;

    if (!title || !price || !location || !dateListed || !s3Key || !s3Url) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    const home = {
      id: crypto.randomUUID(),
      title,
      price: Number(price),
      location,
      dateListed,
      s3Key,
      s3Url,
      createdAt: new Date().toISOString(),
    };

    await docClient.send(
      new PutCommand({
        TableName: process.env.DYNAMO_HOMES_TABLE!,
        Item: home,
      })
    );

    return NextResponse.json(home, { status: 201 });
  } catch (err: any) {
    console.error("Error saving home:", err);
    return NextResponse.json(
      { error: err?.message || "Failed to save home" },
      { status: 500 }
    );
  }
}
