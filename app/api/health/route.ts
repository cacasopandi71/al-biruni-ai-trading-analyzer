import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function GET() {
  const configured = Boolean(process.env.MT5_BRIDGE_URL && process.env.MT5_BRIDGE_TOKEN);
  return NextResponse.json({
    application: "Al-Biruni AI Trading Analyzer",
    status: "ok",
    mode: "analysis_only",
    market: "XAUUSD",
    mt5: configured ? "configured_not_verified" : "not_configured",
    timestamp: new Date().toISOString(),
  });
}