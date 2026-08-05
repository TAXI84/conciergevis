import type { EmailOtpType } from "@supabase/supabase-js";
import { NextResponse, type NextRequest } from "next/server";
import { getSafeNext } from "@/lib/navigation";
import { createClient } from "@/lib/supabase/server";

export async function GET(request: NextRequest) {
  const code = request.nextUrl.searchParams.get("code");
  const tokenHash = request.nextUrl.searchParams.get("token_hash");
  const type = request.nextUrl.searchParams.get("type") as EmailOtpType | null;
  const safeNext = getSafeNext(request.nextUrl.searchParams.get("next"));
  const supabase = await createClient();

  const error = code
    ? (await supabase.auth.exchangeCodeForSession(code)).error
    : tokenHash && type
      ? (await supabase.auth.verifyOtp({ token_hash: tokenHash, type })).error
      : new Error("Missing confirmation parameters");

  if (!error) return NextResponse.redirect(new URL(safeNext, request.url));
  return NextResponse.redirect(new URL("/connexion?error=Le%20lien%20de%20confirmation%20est%20invalide%20ou%20expiré.", request.url));
}
