const dayMs = 86_400_000;
const isoDate = (time: number) => new Date(time).toISOString().slice(0, 10);

type Collection = {
  totalCommitContributions: number;
  contributionCalendar: {
    weeks: { contributionDays: { date: string; contributionCount: number }[] }[];
  };
};

type Profile = {
  createdAt: string;
  repositories: { totalCount: number };
};

async function query<T>(token: string, fields: string): Promise<T> {
  const response = await fetch("https://api.github.com/graphql", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
      "User-Agent": "genta3131-portfolio",
    },
    body: JSON.stringify({ query: `query { user(login: "genta3131") { ${fields} } }` }),
    signal: AbortSignal.timeout(8000),
    cache: "no-store",
  });
  if (!response.ok) throw new Error(`GitHub HTTP ${response.status}`);
  const json = await response.json();
  if (json.errors?.length || !json.data?.user) throw new Error("GitHub returned incomplete data");
  return json.data.user;
}

export async function readActivity(token: string) {
  const profile = await query<Profile>(token, `
    createdAt
    repositories(privacy: PUBLIC, ownerAffiliations: [OWNER]) { totalCount }
  `);
  const updatedAt = new Date().toISOString();
  const start = Date.parse(profile.createdAt.slice(0, 10));
  const today = Date.parse(updatedAt.slice(0, 10));
  // GitHub limits each contributionsCollection to one year. Use disjoint
  // 365-day blocks so the latest block doubles as the one-year filter.
  function collection(name: string, from: number, to: number) {
    return `${name}: contributionsCollection(from: "${isoDate(from)}T00:00:00Z", to: "${isoDate(to)}T23:59:59Z") {
      totalCommitContributions
      contributionCalendar { weeks { contributionDays { date contributionCount } } }
    }`;
  }
  const blocks = [];
  for (let end = today; end >= start; end -= 365 * dayMs) {
    blocks.push(collection(`part${blocks.length}`, Math.max(start, end - 364 * dayMs), end));
  }
  const data = await query<Record<string, Collection>>(token, [
    ...blocks, collection("month", today - 29 * dayMs, today),
  ].join("\n"));

  const counts: Record<string, number> = {};
  let total = 0;
  let expected = today;
  for (let i = 0; i < blocks.length; i++) {
    const block = data[`part${i}`];
    total += block.totalCommitContributions;
    const days = block.contributionCalendar.weeks.flatMap(week => week.contributionDays);
    for (const day of days.reverse()) {
      if (day.date !== isoDate(expected)) throw new Error("Unexpected contribution date");
      if (day.contributionCount) counts[day.date] = day.contributionCount;
      expected -= dayMs;
    }
  }
  if (expected !== start - dayMs) throw new Error("Incomplete contribution calendar");
  return {
    updatedAt, since: isoDate(start), counts,
    repositories: profile.repositories.totalCount,
    commits: {
      month: data.month.totalCommitContributions,
      year: data.part0.totalCommitContributions,
      all: total,
    },
  };
}

export type ActivityData = Awaited<ReturnType<typeof readActivity>>;
