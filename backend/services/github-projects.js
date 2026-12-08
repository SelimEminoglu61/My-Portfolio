import { Octokit } from "octokit";

const octokit = new Octokit({
  retry: { enabled: false },
  throttle: { enabled: false },
});

const cacheLifetime = 5 * 60 * 1000;
let cachedProjects;
let cacheExpiresAt = 0;
let pendingRequest;

async function fetchPublicProjects() {
  const repositories = await octokit.paginate("GET /users/{username}/repos", {
    username: "SelimEminoglu61",
    per_page: 100,
    sort: "updated",
    direction: "desc",
    request: { signal: AbortSignal.timeout(8000) },
    headers: { "X-GitHub-Api-Version": "2022-11-28" },
  });

  cachedProjects = repositories
    .filter((repository) => repository.private === false)
    .map((repository) => ({
      id: repository.id,
      name: repository.name,
      description: repository.description,
      updated_at: repository.updated_at,
      html_url: repository.html_url,
      forks: repository.forks_count,
      watchers: repository.watchers_count,
      open_issues: repository.open_issues_count,
      private: false,
    }));
  cacheExpiresAt = Date.now() + cacheLifetime;
  return cachedProjects;
}

export async function getPublicProjects() {
  if (Date.now() < cacheExpiresAt) return cachedProjects;

  pendingRequest ??= fetchPublicProjects().finally(() => {
    pendingRequest = undefined;
  });

  return pendingRequest;
}
