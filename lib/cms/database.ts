import postgres from "postgres";

let connection: ReturnType<typeof postgres> | undefined;

export function cmsDatabase() {
  const url = process.env.DATABASE_URL;
  if (!url) throw new Error("Missing CMS database connection.");

  return connection ??= postgres(url, {
    max: 1,
    prepare: false,
    idle_timeout: 20,
    connect_timeout: 5,
  });
}
