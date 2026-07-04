import { NextRequest, NextResponse } from "next/server";

const API_BASE =
  process.env.SERVER_API_URL ||
  process.env.INTERNAL_API_URL ||
  process.env.NEXT_PUBLIC_API_URL ||
  "http://localhost:3001";

export async function GET(request: NextRequest) {
  const incomingUrl = new URL(request.url);
  const targetUrl = `${API_BASE}/api/organisations${incomingUrl.search}`;

  try {
    const backendResponse = await fetch(targetUrl, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        ...(request.headers.get("authorization")
          ? { Authorization: request.headers.get("authorization") as string }
          : {}),
        ...(request.headers.get("cookie") ? { Cookie: request.headers.get("cookie") as string } : {}),
      },
      cache: "no-store",
    });

    const body = await backendResponse.text();

    return new NextResponse(body, {
      status: backendResponse.status,
      headers: {
        "Content-Type": backendResponse.headers.get("content-type") ?? "application/json",
      },
    });
  } catch (error) {
    console.error("Failed to proxy organisations request", error);
    return NextResponse.json(
      { success: false, message: "Failed to fetch organizations" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  const targetUrl = `${API_BASE}/api/organisations`;

  try {
    const contentType = request.headers.get("content-type")?.toLowerCase() ?? "";
    const isMultipart = contentType.includes("multipart/form-data");
    const body = isMultipart ? await request.arrayBuffer() : await request.text();
    const backendResponse = await fetch(targetUrl, {
      method: "POST",
      headers: {
        "Content-Type": request.headers.get("content-type") ?? "application/json",
        ...(request.headers.get("authorization")
          ? { Authorization: request.headers.get("authorization") as string }
          : {}),
        ...(request.headers.get("cookie") ? { Cookie: request.headers.get("cookie") as string } : {}),
      },
      body,
      cache: "no-store",
    });

    const responseBody = await backendResponse.text();

    return new NextResponse(responseBody, {
      status: backendResponse.status,
      headers: {
        "Content-Type": backendResponse.headers.get("content-type") ?? "application/json",
      },
    });
  } catch (error) {
    console.error("Failed to create organisation", error);
    return NextResponse.json(
      { success: false, message: "Failed to create organization" },
      { status: 500 }
    );
  }
}
