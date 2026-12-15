// Verified merged pull requests authored by Khushal Dangar in external repositories.
// Source: GitHub search "author:khushalx type:pr is:merged" (checked 15 December 2026).
// Personal repositories (astroboat-v2, LaunchLab3) are intentionally excluded.

export type Contribution = {
  org: string;        // Display name of the owning organization or maintainer
  project: string;    // Display name of the repository
  repo: string;       // owner/name on GitHub
  number: number;
  title: string;
  summary: string;
  mergedAt: string;   // YYYY-MM-DD (UTC)
  additions: number;
  deletions: number;
  files: number;
  tags: string[];
  url: string;
  kind: "organization" | "community";
  featured?: boolean;
};

export const mergedContributions: Contribution[] = [
  {
    org: "HOLOVIZ", project: "Panel", repo: "holoviz/panel", number: 9274,
    title: "Preserve masks returned by custom table filters",
    summary: "Gives the Tabulator filter accumulator its own writable mask copy, so clearing a region filter restores cached custom masks and pandas 3 read-only NumPy arrays no longer raise.",
    mergedAt: "2026-12-09", additions: 56, deletions: 3, files: 2,
    tags: ["Tabulator", "Bug fix"], url: "https://github.com/holoviz/panel/pull/9274",
    kind: "organization", featured: true,
  },
  {
    org: "HOLOVIZ", project: "Panel", repo: "holoviz/panel", number: 9245,
    title: "Fix loading overlays on yielded generator output",
    summary: "Clears the wrapper's loading state after the first rendered yield for sync and async generators, while preserving each yielded component's own loading indicator.",
    mergedAt: "2026-12-08", additions: 178, deletions: 8, files: 4,
    tags: ["Async", "Loading"], url: "https://github.com/holoviz/panel/pull/9245",
    kind: "organization", featured: true,
  },
  {
    org: "HOLOVIZ", project: "Panel", repo: "holoviz/panel", number: 9227,
    title: "Fix reactive table filter removal and watcher cleanup",
    summary: "Resolves the same widget reference added by add_filter during removal and unregisters that filter's watchers, restoring hidden rows and stopping callback leaks.",
    mergedAt: "2026-12-06", additions: 150, deletions: 2, files: 3,
    tags: ["Tabulator", "Lifecycle"], url: "https://github.com/holoviz/panel/pull/9227",
    kind: "organization", featured: true,
  },
  {
    org: "HOLOVIZ", project: "Panel", repo: "holoviz/panel", number: 9215,
    title: "Fix DatetimeRangePicker batched bounds and value updates",
    summary: "Validates batched bound and value updates against the new limits and sends limits to Flatpickr before the selection, so switching datasets no longer raises or clears the range.",
    mergedAt: "2026-12-04", additions: 153, deletions: 4, files: 3,
    tags: ["Widgets", "State"], url: "https://github.com/holoviz/panel/pull/9215",
    kind: "organization", featured: true,
  },
  {
    org: "HOLOVIZ", project: "Panel", repo: "holoviz/panel", number: 9206,
    title: "Fix DataFrame column label justification",
    summary: "Lets DataFrame header cells inherit the alignment Pandas sets on the header row, making the documented justify=\"left\" and justify=\"center\" options align column labels.",
    mergedAt: "2026-12-03", additions: 20, deletions: 1, files: 2,
    tags: ["DataFrame", "CSS"], url: "https://github.com/holoviz/panel/pull/9206",
    kind: "organization", featured: true,
  },
  {
    org: "CHAOSS", project: "GrimoireLab Toolkit", repo: "chaoss/grimoirelab-toolkit", number: 85,
    title: "Fix keyword filtering for callables accepting *args",
    summary: "Distinguishes *args from **kwargs in find_signature_parameters() so unrelated candidates are no longer forwarded as keyword arguments that fail with TypeError.",
    mergedAt: "2026-12-14", additions: 63, deletions: 2, files: 3,
    tags: ["Python", "API"], url: "https://github.com/chaoss/grimoirelab-toolkit/pull/85",
    kind: "organization",
  },
  {
    org: "FOSSASIA", project: "Visdom", repo: "fossasia/visdom", number: 2156,
    title: "fix: preserve layout when heatmap append creates a window",
    summary: "Sends the initial layout through layout_create when an append or prepend creates a missing heatmap window, keeping axis titles, margins and Plotly layout titles intact.",
    mergedAt: "2026-12-06", additions: 72, deletions: 0, files: 3,
    tags: ["Heatmap", "Layout"], url: "https://github.com/fossasia/visdom/pull/2156",
    kind: "organization",
  },
  {
    org: "LIBGIT2", project: "pygit2", repo: "libgit2/pygit2", number: 1511,
    title: "Avoid a crash in reflected tree division",
    summary: "Checks the left operand in Tree_divide and returns NotImplemented for non-tree objects, turning a segfault on reflected division into Python's normal TypeError.",
    mergedAt: "2026-12-02", additions: 13, deletions: 0, files: 2,
    tags: ["C extension", "Crash fix"], url: "https://github.com/libgit2/pygit2/pull/1511",
    kind: "organization",
  },
  {
    org: "GUARDANA", project: "Guardana", repo: "guardana/guardana", number: 331,
    title: "feat: support Python 3.14 and close MCP test responses",
    summary: "Adds Python 3.14 to the CI matrix and all five package classifiers, aligns the CLI and collector images to a matching Bookworm base, and closes retained MCP test responses.",
    mergedAt: "2026-11-16", additions: 67, deletions: 46, files: 24,
    tags: ["Python 3.14", "CI"], url: "https://github.com/guardana/guardana/pull/331",
    kind: "organization",
  },
  {
    org: "SIMON WILLISON", project: "sqlite-utils", repo: "simonw/sqlite-utils", number: 985,
    title: "Detect full-text indexes for table names containing double quotes",
    summary: "Uses SQLite's identifier quoting in detect_fts() so FTS indexes resolve for tables with embedded double quotes, %, underscores and backslashes, without matching neighbouring tables.",
    mergedAt: "2026-12-14", additions: 74, deletions: 3, files: 3,
    tags: ["SQLite", "Full-text search"], url: "https://github.com/simonw/sqlite-utils/pull/985",
    kind: "community",
  },
  {
    org: "DGILLAND", project: "pydash", repo: "dgilland/pydash", number: 514,
    title: "Preserve fractional string precision in to_integer",
    summary: "Truncates fractional numeric strings with Decimal instead of float, so high-precision and large values stop rounding before truncation while fallback behaviour is preserved.",
    mergedAt: "2026-12-06", additions: 60, deletions: 1, files: 4,
    tags: ["Precision", "Utilities"], url: "https://github.com/dgilland/pydash/pull/514",
    kind: "community",
  },
  {
    org: "VAIBHAVLORD", project: "terminal-bro", repo: "vaibhavlord/terminal-bro", number: 4,
    title: "Fix CLI crashes on malformed Ollama responses",
    summary: "Converts malformed JSON, invalid UTF-8 and non-string chat content into clear OllamaError exits so bad model responses never reach clipboard or command execution.",
    mergedAt: "2026-11-17", additions: 37, deletions: 1, files: 2,
    tags: ["CLI", "Reliability"], url: "https://github.com/vaibhavlord/terminal-bro/pull/4",
    kind: "community",
  },
  {
    org: "YO-WHATS-UP2", project: "minigit", repo: "YO-WHATS-UP2/minigit", number: 79,
    title: "Add ls-tree command",
    summary: "Implements minigit ls-tree [-r] [--name-only] <tree-ish> with Git-compatible modes, object types, full SHAs and traversal order, covered by 41 new tests.",
    mergedAt: "2026-11-11", additions: 184, deletions: 0, files: 3,
    tags: ["Feature", "Git"], url: "https://github.com/YO-WHATS-UP2/minigit/pull/79",
    kind: "community",
  },
];

const byNewest = (a: Contribution, b: Contribution) => b.mergedAt.localeCompare(a.mergedAt);

export const featuredContributions = mergedContributions.filter(item => item.featured).sort(byNewest);
export const organizationContributions = mergedContributions.filter(item => item.kind === "organization" && !item.featured).sort(byNewest);
export const communityContributions = mergedContributions.filter(item => item.kind === "community").sort(byNewest);

export const contributionStats = {
  merged: mergedContributions.length,
  repositories: new Set(mergedContributions.map(item => item.repo)).size,
  organizations: new Set(mergedContributions.filter(item => item.kind === "organization").map(item => item.repo.split("/")[0])).size,
  additions: mergedContributions.reduce((sum, item) => sum + item.additions, 0),
  deletions: mergedContributions.reduce((sum, item) => sum + item.deletions, 0),
  files: mergedContributions.reduce((sum, item) => sum + item.files, 0),
};
