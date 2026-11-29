interface D1PreparedStatement {
  bind(...values: unknown[]): D1PreparedStatement;
  first<T = Record<string, unknown>>(column?: string): Promise<T | null>;
  run(): Promise<{ success: boolean; meta?: { changes?: number } }>;
}

interface D1Database {
  prepare(query: string): D1PreparedStatement;
}

interface Env {
  DB?: D1Database;
}

interface PagesContext {
  request: Request;
  env: Env;
}

function jsonResponse(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
    },
  });
}

export const onRequestPost = async (context: PagesContext): Promise<Response> => {
  try {
    const body = (await context.request.json().catch(() => null)) as { email?: unknown } | null;
    const rawEmail = typeof body?.email === "string" ? body.email.trim().toLowerCase() : "";

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!rawEmail || rawEmail.length > 254 || !emailRegex.test(rawEmail)) {
      return jsonResponse({ error: "Please provide a valid email address." }, 400);
    }

    const db = context.env.DB;
    if (!db) {
      return jsonResponse(
        { error: "Database binding (DB) is not configured." },
        503
      );
    }

    const createdAt = new Date().toISOString();
    const country = context.request.headers.get("cf-ipcountry") || null;
    const userAgent = context.request.headers.get("user-agent") || null;

    const result = await db
      .prepare(
        `INSERT INTO waitlist_entries (email, source, country, user_agent, created_at)
         VALUES (?1, ?2, ?3, ?4, ?5)
         ON CONFLICT(email) DO NOTHING`
      )
      .bind(rawEmail, "mitrixo.com", country, userAgent, createdAt)
      .run();

    const inserted = (result.meta?.changes ?? 0) > 0;

    return jsonResponse({
      success: true,
      alreadyRegistered: !inserted,
    });
  } catch (error) {
    return jsonResponse(
      { error: error instanceof Error ? error.message : "Internal server error" },
      500
    );
  }
};
