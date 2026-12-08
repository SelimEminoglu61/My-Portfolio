import "../../assets/css/profile-page.css";
import "./styleAboutSect.css";

const skills = [
  { name: "HTML", icon: "html-5.webp", url: "https://tr.wikipedia.org/wiki/HTML" },
  { name: "CSS", icon: "css-3.webp", url: "https://tr.wikipedia.org/wiki/CSS" },
  { name: "JavaScript", icon: "js.webp", url: "https://tr.wikipedia.org/wiki/JavaScript" },
  { name: "React", icon: "physics.webp", url: "https://react.dev/" },
  { name: "Python", icon: "python.webp", url: "https://www.python.org/" },
  { name: "Sass", icon: "sass.webp", url: "https://sass-lang.com/" },
  { name: "Bootstrap", icon: "bootstrap.webp", url: "https://getbootstrap.com/" },
  { name: "React Native", icon: "structure.webp", url: "https://reactnative.dev/" },
];

function AboutSect() {
  return (
    <main className="profile-page" id="about" aria-labelledby="about-title">
      <div className="profile-intro">
        <div>
          <h2 id="about-title">About Me</h2>
          <p>Frontend Developer</p>
        </div>
        <a className="profile-cv" href="/selim-eminoglu-cv-tr.pdf" hrefLang="tr">
          Open CV (PDF, TR) <span aria-hidden="true">↗</span>
        </a>
      </div>

      <div className="about-content">
        <div className="profile-card about-bio">
          <img src="/images/pp-cv.webp" alt="Portrait of Selim Eminoğlu" width="150" height="150" />
          <div className="about-bio-text">
            <p>
              I&apos;m Selim Eminoğlu, a frontend developer with a background in
              mechatronics engineering. I build user interfaces with JavaScript
              and React. On NetMate, I worked on protected routes, connected
              the feed to the API, and built like and unlike interactions.
            </p>
            <p>
              I started programming with C at university and later learned
              Python and object-oriented programming in C++. I studied AI and
              image processing and worked on graduation projects in image
              processing. My internships and frontend bootcamp helped me turn
              that foundation into web development work.
            </p>
          </div>
        </div>

        <section className="about-section" aria-labelledby="education-title">
          <h3 id="education-title">Education</h3>
          <ul className="about-education" role="list">
            <li className="profile-card about-school">
              <p className="about-school-dates">2018–2023</p>
              <h4>
                <a href="https://www.marmara.edu.tr/" target="_blank" rel="noreferrer">
                  Marmara University <span aria-hidden="true">↗</span>
                </a>
              </h4>
              <p>Mechatronics Engineering</p>
              <p>GANO: 3.05</p>
            </li>
            <li className="profile-card about-school">
              <p className="about-school-dates">2014–2018</p>
              <h4>
                <a href="https://bucaanadolulisesi.meb.k12.tr/" target="_blank" rel="noreferrer">
                  High School Of Buca Anatolia <span aria-hidden="true">↗</span>
                </a>
              </h4>
              <p>Average Grade: 88.16</p>
            </li>
          </ul>
        </section>

        <section className="about-section" aria-labelledby="skills-title">
          <h3 id="skills-title">Skills</h3>
          <ul className="about-skills" role="list">
            {skills.map(({ name, icon, url }) => (
              <li key={name}>
                <a className="profile-card about-skill" href={url} target="_blank" rel="noreferrer">
                  <img src={`/icons/${icon}`} width="40" height="40" alt="" loading="lazy" />
                  <span>{name}</span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </main>
  );
}

export default AboutSect;
