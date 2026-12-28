import { connection } from "next/server";
import { readActivity, type ActivityData } from "./github";
import snapshot from "./snapshot.json";

const hour = 3600_000;
let latest: ActivityData | undefined;
let pending: Promise<void> | undefined;
let retryAt = 0;

export async function GET() {
  await connection();
  const token = process.env.GITHUB_TOKEN || process.env.GH_TOKEN;
  if (token && Date.now() >= retryAt) {
    pending ??= readActivity(token).then(data => {
      latest = data;
      retryAt = Date.parse(data.updatedAt) + hour;
    }).catch(() => {
      retryAt = Date.now() + 60_000;
    }).finally(() => {
      pending = undefined;
    });
    await pending;
  }

  const data = latest ?? snapshot;
  const age = Date.now() - Date.parse(data.updatedAt);
  const archived = !latest || age >= hour;
  const ttl = archived ? 60 : Math.max(1, Math.floor((hour - age) / 1000));
  return Response.json({ ...data, archived }, {
    headers: { "Cache-Control": `public, max-age=0, s-maxage=${ttl}` },
  });
}
