export interface GitHubRepo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  stargazers_count: number;
  forks_count: number;
  language: string | null;
  updated_at: string;
  fork: boolean;
}

/**
 * Fetches public non-fork repositories for the given GitHub user,
 * sorted by stars then most recently updated. Never throws so the UI
 * degrades cleanly when offline or rate-limited.
 */
export async function fetchGitHubRepos(username: string, limit = 6): Promise<GitHubRepo[]> {
  try {
    const res = await fetch(
      `https://api.github.com/users/${encodeURIComponent(username)}/repos?sort=updated&per_page=20`,
      {
        headers: {
          Accept: 'application/vnd.github+json',
        },
        next: { revalidate: 3600 },
      }
    );

    if (!res.ok) return [];
    const repos: GitHubRepo[] = await res.json();

    return repos
      .filter((r) => !r.fork)
      .sort((a, b) => {
        if (b.stargazers_count !== a.stargazers_count) {
          return b.stargazers_count - a.stargazers_count;
        }
        return new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime();
      })
      .slice(0, limit);
  } catch {
    return [];
  }
}
