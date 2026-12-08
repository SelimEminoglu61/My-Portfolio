import "../../assets/css/profile-page.css";
import "./styleExperienceSect.css";

const experiences = [
  {
    organization: "Turkcell",
    website: "https://www.turkcell.com.tr/",
    logo: "/images/turkcell-logo.webp",
    role: "Frontend Development Bootcamp",
    start: { date: "2023-03-06", label: "6 Mar 2023" },
    end: { date: "2023-09-13", label: "13 Sep 2023" },
    highlights: [
      "Translated designs into web interfaces using HTML, CSS, Sass, Bootstrap, and JavaScript.",
      "Practiced building interfaces with React and its libraries through group exercises.",
    ],
    topics: ["UI implementation", "React", "Team practice"],
  },
  {
    organization: "Khenda Teknoloji A.Ş.",
    website: "https://www.khenda.com/tr",
    logo: "/images/khenda-logo.webp",
    role: "Intern",
    start: { date: "2022-10-03", label: "3 Oct 2022" },
    end: { date: "2023-01-05", label: "5 Jan 2023" },
    highlights: [
      "Labeled and analyzed video footage and contributed to frontend work for video workflows.",
      "Worked with YOLOv5 and explored model development workflows.",
      "Tested applications in development and documented findings in reports.",
    ],
    topics: ["Video annotation", "YOLOv5", "Application testing"],
  },
  {
    organization: "Arvis Teknoloji A.Ş.",
    website: "http://www.arvis.com.tr/",
    logo: "/images/arvis.webp",
    role: "AI Research & Development Intern",
    start: { date: "2022-07-25", label: "25 Jul 2022" },
    end: { date: "2022-09-02", label: "2 Sep 2022" },
    highlights: [
      "Reviewed research on voice recognition and voice patterns, and ran model trials.",
      "Compiled research notes and prepared and delivered a project presentation with the team.",
    ],
    topics: ["Voice recognition", "Model testing", "Technical presentations"],
  },
  {
    organization: "Eteration Bilgi Teknolojileri A.Ş.",
    website: "https://www.eteration.com/tr",
    logo: "/images/eteration.webp",
    role: "Research & Development Intern",
    start: { date: "2022-03-14", label: "14 Mar 2022" },
    end: { date: "2022-06-29", label: "29 Jun 2022" },
    highlights: [
      "Reviewed project research, prepared diagrams, and helped set up the initial software for an autonomous driving project.",
      "Contributed to the frontend and learned how the project's API components fit together.",
    ],
    topics: ["Autonomous driving", "Frontend development", "APIs"],
  },
];

function ExperienceSect() {
  return (
    <main className="profile-page" id="experience" aria-labelledby="experience-title">
      <div className="profile-intro">
        <div>
          <h2 id="experience-title">Experience</h2>
          <p>Frontend development training and internships in video analysis, AI research, and autonomous driving.</p>
        </div>
        <a className="profile-cv" href="/selim-eminoglu-cv-tr.pdf" hrefLang="tr">
          Open CV (PDF, TR) <span aria-hidden="true">↗</span>
        </a>
      </div>

      <ol className="experience-timeline" role="list">
        {experiences.map(({ organization, website, logo, role, start, end, highlights, topics }) => (
          <li className="experience-entry" key={organization}>
            <p className="experience-dates">
              <time dateTime={start.date}>{start.label}</time>
              <span> – </span>
              <time dateTime={end.date}>{end.label}</time>
            </p>
            <article className="profile-card">
              <header className="experience-card-heading">
                <img src={logo} alt="" width="64" height="64" />
                <div>
                  <h3>{role}</h3>
                  <a href={website} target="_blank" rel="noreferrer">
                    {organization} <span aria-hidden="true">↗</span>
                  </a>
                </div>
              </header>
              <ul className="experience-highlights">
                {highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
              </ul>
              <ul className="experience-topics" aria-label="Focus areas" role="list">
                {topics.map((topic) => <li key={topic}>{topic}</li>)}
              </ul>
            </article>
          </li>
        ))}
      </ol>
    </main>
  );
}

export default ExperienceSect;
