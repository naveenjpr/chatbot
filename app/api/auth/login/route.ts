import { scalekit } from "@/config/scalekit";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  try {
    const URL = scalekit.getAuthorizationUrl(
      `${process.env.NEXT_PUBLIC_API_URI}/api/auth/verify`,
    );

    if (!URL) {
      return NextResponse.json(
        { success: false, message: "failed to login try again" },
        { status: 400 },
      );
    }

    return NextResponse.redirect(URL);
  } catch (error) {
    console.error("Error for login", error);
    return NextResponse.json(
      { success: false, message: "Internal server error" },
      { status: 500 },
    );
  }
}