import { getAuth } from "@/lib/auth/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type RouteContext = { params: Promise<{ path: string[] }> };

function auth() {
  return getAuth().handler();
}

export async function GET(request: Request, context: RouteContext) {
  return auth().GET(request, context);
}

export async function POST(request: Request, context: RouteContext) {
  return auth().POST(request, context);
}

export async function PUT(request: Request, context: RouteContext) {
  return auth().PUT(request, context);
}

export async function DELETE(request: Request, context: RouteContext) {
  return auth().DELETE(request, context);
}

export async function PATCH(request: Request, context: RouteContext) {
  return auth().PATCH(request, context);
}