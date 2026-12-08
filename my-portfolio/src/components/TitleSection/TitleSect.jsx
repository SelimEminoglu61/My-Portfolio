import { useEffect, useState } from "react";
import "./styleTitleSect.css";

const firstName = "Selim";
const lastName = "Eminoğlu";
const fullName = `${firstName} ${lastName}`;
const letterDelay = 105;
const repeatDelay = 4000;

function TitleSect() {
  const [visibleCharacters, setVisibleCharacters] = useState(0);

  useEffect(() => {
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let timer;

    function typeName(count) {
      setVisibleCharacters(count);
      const complete = count === fullName.length;
      timer = window.setTimeout(
        () => typeName(complete ? 0 : count + 1),
        complete ? repeatDelay : letterDelay,
      );
    }

    function applyMotionPreference() {
      window.clearTimeout(timer);
      if (motionPreference.matches) setVisibleCharacters(fullName.length);
      else typeName(0);
    }

    applyMotionPreference();
    motionPreference.addEventListener("change", applyMotionPreference);

    return () => {
      window.clearTimeout(timer);
      motionPreference.removeEventListener("change", applyMotionPreference);
    };
  }, []);

  const isTypingFirstName = visibleCharacters <= firstName.length;
  const isTypingLastName = !isTypingFirstName && visibleCharacters < fullName.length;
  const visibleLastName = Math.max(0, visibleCharacters - firstName.length - 1);

  return (
    <div className="backgroundTitle" id="home">
      <div className="titleDiv">
        <div className="textDiv">
          <div className="borderText">
            <h2 className="nameTitle" aria-label={fullName}>
              <span className="nameLine" aria-hidden="true">
                <span className="nameSizer">{firstName}</span>
                <span className="nameText" data-typing={isTypingFirstName || undefined}>
                  {firstName.slice(0, visibleCharacters)}
                </span>
              </span>
              <span className="nameLine" aria-hidden="true">
                <span className="nameSizer">{lastName}</span>
                <span className="nameText" data-typing={isTypingLastName || undefined}>
                  {lastName.slice(0, visibleLastName)}
                </span>
              </span>
            </h2>
            <p className="titleJob">Frontend Developer</p>
          </div>
        </div>
        <div className="imgDiv"></div>
      </div>
    </div>
  );
}

export default TitleSect;
