import { useEffect, useState } from "react";
import "./styleShortInfo.css";

const projectsUrl = import.meta.env.DEV
  ? "/api/myprojects"
  : "https://my-portfolio-fggu.onrender.com/api/myprojects";

const netMateUrl = "https://github.com/SelimEminoglu61/NetMate/tree/selim";

function projectScore(project) {
  return (project.forks ?? 0) + (project.open_issues ?? 0) + (project.stars ?? 0);
}

const sortOptions = {
  1: (a, b) => Date.parse(b.updated_at) - Date.parse(a.updated_at),
  2: (a, b) => Date.parse(a.updated_at) - Date.parse(b.updated_at),
  3: (a, b) => a.name.localeCompare(b.name),
  4: (a, b) => b.name.localeCompare(a.name),
  5: (a, b) => projectScore(b) - projectScore(a),
  6: (a, b) => projectScore(a) - projectScore(b),
};

function isNetMate(project) {
  return project.name.toLowerCase() === "netmate";
}

function renderProjectStats(project) {
  if (!project) return null;

  const stats = [
    { label: "star", icon: "☆", count: project.stars },
    { label: "fork", icon: "⑂", count: project.forks },
    { label: "open issue", icon: "⊙", count: project.open_issues },
  ].filter(({ count }) => Number.isInteger(count) && count >= 0);

  if (stats.length === 0) return null;

  return (
    <ul className="project-stats" aria-label="GitHub repository statistics">
      {stats.map(({ label, icon, count }) => (
        <li key={label}>
          <span className="project-stat-icon" aria-hidden="true">{icon}</span>
          <span><strong>{count}</strong> {label}{count === 1 ? "" : "s"}</span>
        </li>
      ))}
    </ul>
  );
}

function renderProjectLink(name, url, opensInNewTab = false) {
  return (
    <a
      className="project-link"
      href={url}
      target={opensInNewTab ? "_blank" : undefined}
      rel={opensInNewTab ? "noreferrer" : undefined}
      aria-label={`View ${name} on GitHub`}
    >
      View on GitHub <span className="project-arrow" aria-hidden="true">↗</span>
    </a>
  );
}

function ShortInfoSection() {
  const [projects, setProjects] = useState([]);
  const [sortType, setSortType] = useState("1");
  const [errorStatus, setErrorStatus] = useState("");
  const [loading, setLoading] = useState(true);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const request = new AbortController();

    async function fetchProjects() {
      try {
        const response = await fetch(projectsUrl, { signal: request.signal });
        if (!response.ok) throw new Error("Project request failed");

        const { data } = await response.json();
        if (!Array.isArray(data)) throw new Error("Invalid project data");

        const publicProjects = data
          .filter((project) => project?.private === false && typeof project.name === "string")
          .map((project) => ({
            ...project,
            // GitHub's legacy watchers fields also count stars.
            stars: project.stargazers_count ?? project.watchers_count ?? project.watchers,
          }));
        setProjects(publicProjects);
      } catch {
        if (!request.signal.aborted) setErrorStatus("The GitHub project list could not be loaded.");
      } finally {
        if (!request.signal.aborted) setLoading(false);
      }
    }

    fetchProjects();
    return () => request.abort();
  }, [attempt]);

  const featuredProject = projects.find(isNetMate);
  const otherProjects = projects.filter((project) => !isNetMate(project)).sort(sortOptions[sortType]);

  function retryProjects() {
    setErrorStatus("");
    setLoading(true);
    setAttempt((previous) => previous + 1);
  }

  return (
    <section className="container" aria-labelledby="projects-heading">
      <div className="project-section">
        <div className="midTitleDiv">
          <h3 id="projects-heading">My Projects</h3>
        </div>

        <div className="project-content">
          <article className="project-card featured-netmate" aria-labelledby="netmate-title">
            <img src="/images/netmate-logo.jpg" alt="" width="768" height="512" loading="lazy" />
            <div className="featured-netmate-copy">
              <h4 id="netmate-title">NetMate</h4>
              <p>A social media platform built with React, Sass, Express and MongoDB.</p>
              <p>My contributions include protected routes, the feed API and like interactions.</p>
              {renderProjectStats(featuredProject)}
              {renderProjectLink("NetMate", netMateUrl)}
            </div>
          </article>

          <div className="project-sort">
            <label htmlFor="sortSelect">Sort projects</label>
            <select
              id="sortSelect"
              value={sortType}
              onChange={(event) => setSortType(event.target.value)}
              disabled={loading || otherProjects.length === 0}
            >
              <option value="1">Recently updated</option>
              <option value="2">Oldest update first</option>
              <option value="3">Name (A–Z)</option>
              <option value="4">Name (Z–A)</option>
              <option value="5">Score (high to low)</option>
              <option value="6">Score (low to high)</option>
            </select>
          </div>

          {loading && <p className="project-status" role="status">Loading GitHub projects…</p>}

          {errorStatus && (
            <div className="project-status project-error">
              <p role="status">{errorStatus}</p>
              <button type="button" onClick={retryProjects}>Try again</button>
            </div>
          )}

          {!loading && !errorStatus && otherProjects.length === 0 && (
            <p className="project-status" role="status">No other public projects to show.</p>
          )}

          <ul className="project-grid">
            {otherProjects.map((project) => {
              const updatedDate = project.updated_at?.slice(0, 10);
              return (
                <li key={project.id}>
                  <article className="project-card">
                    <h4>{project.name}</h4>
                    {project.description && <p>{project.description}</p>}
                    <div className="project-card-details">
                      {renderProjectStats(project)}
                      {updatedDate && (
                        <p className="project-updated">Updated <time dateTime={updatedDate}>{updatedDate}</time></p>
                      )}
                      {renderProjectLink(project.name, project.html_url, true)}
                    </div>
                  </article>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}

export default ShortInfoSection;
