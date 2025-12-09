import { NextRequest, NextResponse } from "next/server";

const REQUIRED_FIELDS = ["email", "fullName", "company"];

export async function POST(request: NextRequest) {
  try {
    const payload = await request.json();

    const missing = REQUIRED_FIELDS.filter(
      (field) =>
        typeof payload[field] !== "string" || payload[field].trim() === "",
    );

    if (missing.length > 0) {
      return NextResponse.json(
        {
          success: false,
          message: `Missing required fields: ${missing.join(", ")}`,
        },
        { status: 400 },
      );
    }

    console.info("[Adcraze lead]", {
      source: payload.source ?? "unknown",
      timestamp: new Date().toISOString(),
      payload,
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("[Adcraze lead] Failed to process submission", error);
    return NextResponse.json(
      {
        success: false,
        message: "Unable to process submission.",
      },
      { status: 500 },
    );
  }
}

export async function GET() {
  return NextResponse.json(
    {
      message:
        "This endpoint only accepts POST requests. Submit a form from the landing page.",
    },
    { status: 405 },
  );
}
