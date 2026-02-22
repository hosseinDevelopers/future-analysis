import { NextResponse } from "next/server";
import type { Feedback } from "../../../lib/types";

const memoryStore: Feedback[] = [];

export async function GET() {
  try {
    const base = process.env.JSON_SERVER_URL;
    if (!base) {
      return NextResponse.json(memoryStore, { status: 200 });
    }
    const url = `${base.replace(/\/$/, "")}/feedback`;
    const res = await fetch(url, { cache: "no-store" });
    if (!res.ok) {
      const txt = await res.text();
      return NextResponse.json({ message: txt || "خطای سرور" }, { status: 502 });
    }
    const data = await res.json();
    return NextResponse.json(data, { status: 200 });
  } catch {
    return NextResponse.json({ message: "خطای نامشخص رخ داد." }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const base = process.env.JSON_SERVER_URL;
    if (!base) {
      memoryStore.push(body as Feedback);
      return NextResponse.json(body as Feedback, { status: 201 });
    }
    const url = `${base.replace(/\/$/, "")}/feedback`;
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
      cache: "no-store",
    });
    if (!res.ok) {
      const txt = await res.text();
      return NextResponse.json({ message: txt || "خطای سرور" }, { status: 502 });
    }
    const data = await res.json();
    return NextResponse.json(data, { status: 201 });
  } catch (_: unknown) {
    return NextResponse.json({ message: "خطای نامشخص رخ داد." }, { status: 500 });
  }
}
