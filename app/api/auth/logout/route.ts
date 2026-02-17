import { scalekit } from "@/config/scalekit";
import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
    try {
        const cookieStore = await cookies();
        cookieStore.delete("access_token");
        return NextResponse.redirect(process.env.NEXT_PUBLIC_API_URI!);
    } catch (error) {
        console.log("Logout Error", error);
        return NextResponse.json(
            { success: false, message: "Logout failed" },
            { status: 500 },
        );
    }
}