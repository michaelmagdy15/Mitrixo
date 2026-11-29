interface D1PreparedStatement {
  first<T = Record<string, unknown>>(): Promise<T | null>;
}

interface D1Database {
  prepare(query: string): D1PreparedStatement;
}

interface Env {
  DB?: D1Database;
}

interface PagesContext {
  env: Env;
}

export const onRequestGet = async (context: PagesContext): Promise<Response> => {
  const db = context.env.DB;
  if (!db) {
    return new Response(
      JSON.stringify({ ok: false, service: "mitrixo-site", db: "missing" }),
      {
        status: 503,
        headers: {
          "Content-Type": "application/json; charset=utf-8",
          "Cache-Control": "no-store",
        },
      }
    );
  }

  try {
    await db.prepare("SELECT 1 AS ok").first();
    return new Response(
      JSON.stringify({
        ok: true,
        service: "mitrixo-site",
        db: "connected",
        timestamp: new Date().toISOString(),
      }),
      {
        status: 200,
        headers: {
          "Content-Type": "application/json; charset=utf-8",
          "Cache-Control": "no-store",
        },
      }
    );
  } catch (error) {
    return new Response(
      JSON.stringify({
        ok: false,
        service: "mitrixo-site",
        db: "error",
        error: error instanceof Error ? error.message : "Unknown error",
      }),
      {
        status: 500,
        headers: {
          "Content-Type": "application/json; charset=utf-8",
          "Cache-Control": "no-store",
        },
      }
    );
  }
};
