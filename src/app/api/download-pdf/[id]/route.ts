import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { NextResponse } from "next/server";
import { HEALTH_RESOURCES } from "@/data/healthData";
import { createSupabaseAdminClient, createSupabaseServerClient } from "@/lib/supabase-server";

const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

const UUID_TO_SLUG: Record<string, string> = {
  "e5f4eb62-263c-40b8-a595-a81bdd427011": "clinical-nutrition-gut",
  "53474f48-4781-4210-a532-a3677d2116be": "longevity-blueprint",
  "93d6f36b-f650-486f-aff0-cbc040a3b3ed": "7-day-metabolic-reset",
  "c1811d30-c1f9-4239-96c6-149891edeb00": "intermittent-fasting-autophagy",
  "a26396cb-e066-4820-b806-be3798ab727c": "cardiovascular-vitality",
  "027e7c28-cd3e-4501-8d96-bf1eea78b9fd": "sleep-architecture-cortisol",
  "7400747e-caf6-4fbd-977b-c9ea3546427c": "clinical-nutrition-gut",
  "b2a35804-4f83-4c03-b348-8d8607fb00a2": "longevity-blueprint",
  "f15a64d5-9bb0-44f7-ba50-3abd16b24e33": "7-day-metabolic-reset",
  "a6cee02b-b6cf-464e-bcea-a9294d64dbbf": "intermittent-fasting-autophagy",
  "d7cf4c36-c87e-4746-b7d8-f6632246cf35": "cardiovascular-vitality",
  "90848bb8-e7da-4309-bec5-db3d7362e28e": "sleep-architecture-cortisol",
};

function getResourceId(resourceId: string): string {
  return resourceId.replace(/\.pdf$/i, "");
}

function getSupabasePdfPath(pdfUrl: string): string | null {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  if (!supabaseUrl) return null;

  try {
    const url = new URL(pdfUrl);
    if (url.origin !== new URL(supabaseUrl).origin) return null;

    const match = url.pathname.match(/^\/storage\/v1\/object\/(?:public|sign|authenticated)\/pdfs\/(.+)$/);
    if (!match) return null;

    const path = decodeURIComponent(match[1]);
    if (path.split("/").some((segment) => segment === "." || segment === ".." || !segment)) return null;
    return path;
  } catch {
    return null;
  }
}

function localPdfPath(pdfUrl: string | null | undefined): string | null {
  return typeof pdfUrl === "string" && /^\/pdfs\/[a-zA-Z0-9._-]+\.pdf$/i.test(pdfUrl)
    ? pdfUrl
    : null;
}

function createPdfResponse(pdf: Buffer, title: string) {
  const filename = `${title.replace(/[^a-zA-Z0-9]/g, "_")}_Dr_Arif_Chowdhury.pdf`;
  return new NextResponse(new Uint8Array(pdf), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename="${filename}"`,
      "Content-Length": pdf.length.toString(),
      "Cache-Control": "private, no-store",
      "X-Content-Type-Options": "nosniff",
    },
  });
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id: rawId } = await params;
    const id = getResourceId(rawId);
    const supabase = await createSupabaseServerClient();
    const { data: { user }, error: authError } = await supabase.auth.getUser();

    if (authError) {
      console.error("Could not verify download session:", authError.message);
      return NextResponse.json({ error: "Could not verify your session. Please sign in again." }, { status: 401 });
    }
    if (!user) {
      return NextResponse.json({ error: "Sign in to download this PDF." }, { status: 401 });
    }

    let databaseResource: {
      id: string;
      title: string;
      is_free: boolean;
      is_active: boolean;
      pdf_url: string | null;
    } | null = null;

    if (UUID_PATTERN.test(id)) {
      const { data, error } = await supabase
        .from("health_resources")
        .select("id, title, is_free, is_active, pdf_url")
        .eq("id", id)
        .maybeSingle();

      if (error) {
        console.error("Could not load resource for download:", error.message);
        return NextResponse.json({ error: "Could not load this resource. Please try again." }, { status: 500 });
      }
      databaseResource = data;
    }

    if (databaseResource && !databaseResource.is_active) {
      return NextResponse.json({ error: "This resource is no longer available." }, { status: 404 });
    }

    const staticId = UUID_TO_SLUG[id] || id;
    const staticResource = HEALTH_RESOURCES.find((resource) => resource.id === staticId);
    if (!databaseResource && !staticResource) {
      return NextResponse.json({ error: "Resource not found." }, { status: 404 });
    }

    const { data: profile, error: profileError } = await supabase
      .from("profiles")
      .select("role")
      .eq("id", user.id)
      .maybeSingle();

    if (profileError) {
      console.error("Could not verify download permissions:", profileError.message);
      return NextResponse.json({ error: "Could not verify your download permissions." }, { status: 500 });
    }

    const isDoctor = profile?.role === "doctor";
    const isFree = databaseResource?.is_free ?? staticResource?.isFree ?? false;
    const resourceTitle = databaseResource?.title ?? staticResource?.title ?? "Health Guide";
    const staticResourceId = staticResource?.id;

    if (!isFree && !isDoctor) {
      const { data: purchases, error: purchaseError } = await supabase
        .from("purchases")
        .select("items")
        .eq("user_id", user.id)
        .eq("status", "completed");

      if (purchaseError) {
        console.error("Could not verify purchase for PDF download:", purchaseError.message);
        return NextResponse.json({ error: "Could not verify your purchase. Please try again." }, { status: 500 });
      }

      const hasPurchase = (purchases || []).some((purchase) =>
        Array.isArray(purchase.items) && purchase.items.some((item: unknown) =>
          !!item && typeof item === "object" &&
          "resourceId" in item &&
          (item.resourceId === id || (staticResourceId && item.resourceId === staticResourceId)),
        ),
      );

      if (!hasPurchase) {
        return NextResponse.json({ error: "Purchase this guide before downloading its PDF." }, { status: 403 });
      }
    }

    const storedUrl = databaseResource?.pdf_url;
    const storagePath = storedUrl ? getSupabasePdfPath(storedUrl) : null;
    let pdf: Buffer;

    if (storagePath) {
      const storageClient = process.env.SUPABASE_SERVICE_ROLE_KEY
        ? createSupabaseAdminClient()
        : supabase;
      const { data: file, error } = await storageClient.storage.from("pdfs").download(storagePath);

      if (error || !file) {
        console.error("Could not retrieve stored PDF:", error?.message || "PDF not found.");
        return NextResponse.json({ error: "Could not retrieve this PDF. Please try again." }, { status: 500 });
      }

      pdf = Buffer.from(await file.arrayBuffer());
    } else {
      const publicPath = localPdfPath(storedUrl) || localPdfPath(staticResource?.pdfFileName);
      if (!publicPath) {
        return NextResponse.json({ error: "No downloadable PDF is available for this resource." }, { status: 404 });
      }

      try {
        pdf = await readFile(join(process.cwd(), "public", publicPath.slice(1)));
      } catch (error) {
        console.error("Could not read local PDF:", error);
        return NextResponse.json({ error: "Could not retrieve this PDF. Please try again." }, { status: 500 });
      }
    }

    if (pdf.length === 0) {
      return NextResponse.json({ error: "The PDF file is empty." }, { status: 500 });
    }

    return createPdfResponse(pdf, resourceTitle);
  } catch (error) {
    console.error("PDF download failed:", error);
    return NextResponse.json({ error: "The PDF download failed. Please try again." }, { status: 500 });
  }
}
