import ppCV from "/images/pp-cv.webp";
import RightArrow from "/icons/right-arrow.webp";

import "./styleAboutSect.css";
import "../../assets/css/style.css";

function AboutSect() {
  return (
    <div className="container">
      <div className="aboutDiv" id="about">
        <div className="midTitleDiv">
          <h3>About Me</h3>
        </div>
        <div className="aboutDetail">
          <div className="aboutİmg">
            <img src={ppCV} alt="Portrait of Selim Eminoğlu" width="150" height="150" loading="lazy" />
          </div>
          <div className="aboutText">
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
            <div className="downloadBtt">
              <a href="/selim-eminoglu-cv-tr.pdf" hrefLang="tr">Open My CV (PDF, TR)</a>
            </div>
          </div>
        </div>
        <div className="smallTitle">
          <h3>Education</h3>
        </div>
        <ul className="schoolList">
          <li>
            <img src={RightArrow} alt="rightLogo" />
            <div className="schoolDiv">
              <h3>
                <a
                  href="https://www.marmara.edu.tr/"
                  target="_blank" rel="noreferrer"
                  aria-label="myUniversity"
                >
                  Marmara University
                </a>
              </h3>
              <p>Mechatronics Engineering</p>
              <p>GANO: 3.05</p>
              <p>2018-2023</p>
            </div>
          </li>
          <li>
            <img src={RightArrow} alt="rightLogo" />
            <div className="schoolDiv">
              <h3>
                <a
                  href="https://bucaanadolulisesi.meb.k12.tr/"
                  target="_blank" rel="noreferrer"
                  aria-label="myHighSchool"
                >
                  High School Of Buca Anatolia
                </a>
              </h3>
              <p>Average Grade: 88.16</p>
              <p>2014-2018</p>
            </div>
          </li>
        </ul>
        <div className="smallTitle">
          <h3>Skills</h3>
        </div>
        <ul className="skillList">
          <li>
            <img
              src="/icons/html-5.webp"
              alt="icon"
              data-src="/icons/html-5.webp"
              loading="lazy"
              aria-label="html"
            />
            <h4>
              <a href="https://tr.wikipedia.org/wiki/HTML" target="_blank" rel="noreferrer">
                HTML
              </a>
            </h4>
          </li>
          <li>
            <img
              src="/icons/css-3.webp"
              alt="icon"
              data-src="/icons/css-3.webp"
              loading="lazy"
              aria-label="css"
            />
            <h4>
              <a href="https://tr.wikipedia.org/wiki/CSS" target="_blank" rel="noreferrer">
                CSS
              </a>
            </h4>
          </li>
          <li>
            <img
              src="/icons/js.webp"
              alt="icon"
              data-src="/icons/js.webp"
              loading="lazy"
              aria-label="javascript"
            />
            <h4>
              <a
                href="https://tr.wikipedia.org/wiki/JavaScript"
                target="_blank" rel="noreferrer"
              >
                JavaScript
              </a>
            </h4>
          </li>
          <li>
            <img
              src="/icons/physics.webp"
              alt="icon"
              data-src="/icons/physics.webp"
              loading="lazy"
              aria-label="react"
            />
            <h4>
              <a href="https://react.dev/" target="_blank" rel="noreferrer">
                React
              </a>
            </h4>
          </li>
          <li>
            <img
              src="/icons/python.webp"
              alt="icon"
              data-src="/icons/python.webp"
              loading="lazy"
              aria-label="python"
            />
            <h4>
              <a href="https://www.python.org/" target="_blank" rel="noreferrer">
                Python
              </a>
            </h4>
          </li>
          <li>
            <img
              src="/icons/sass.webp"
              alt="icon"
              data-src="/icons/sass.webp"
              loading="lazy"
              aria-label="sass"
            />
            <h4>
              <a href="https://sass-lang.com/" target="_blank" rel="noreferrer">
                Sass
              </a>
            </h4>
          </li>
          <li>
            <img
              src="/icons/bootstrap.webp"
              alt="icon"
              data-src="/icons/bootstrap.webp"
              loading="lazy"
              aria-label="bootstrap"
            />
            <h4>
              <a href="https://getbootstrap.com/" target="_blank" rel="noreferrer">
                Bootstrap
              </a>
            </h4>
          </li>
          <li>
            <img
              src="/icons/structure.webp"
              alt="icon"
              data-src="/icons/structure.webp"
              loading="lazy"
              aria-label="react-native"
            />
            <h4>
              <a href="https://reactnative.dev/" target="_blank" rel="noreferrer">
                React Native
              </a>
            </h4>
          </li>
        </ul>
      </div>
    </div>
  );
}

export default AboutSect;
