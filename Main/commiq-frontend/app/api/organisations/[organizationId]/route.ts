import { NextRequest, NextResponse } from "next/server";

const API_BASE =
  process.env.SERVER_API_URL ||
  process.env.INTERNAL_API_URL ||
  process.env.NEXT_PUBLIC_API_URL ||
  "http://localhost:3001";

export async function GET(
  request: NextRequest,
  context: { params: Promise<{ organizationId: string }> | { organizationId: string } }
) {
  const params = await context.params;
  const { organizationId } = params;

  if (!organizationId) {
    return NextResponse.json(
      { success: false, message: "Organization id is required" },
      { status: 400 }
    );
  }

  const targetUrl = `${API_BASE}/api/organisations/${encodeURIComponent(organizationId)}`;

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
    console.error(`Failed to proxy organisation ${organizationId}`, error);
    return NextResponse.json(
      { success: false, message: "Failed to fetch organization" },
      { status: 500 }
    );
  }
}
