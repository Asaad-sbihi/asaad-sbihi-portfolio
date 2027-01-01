"use client";

import Reveal from "@/components/Reveal";
import useReveal from "@/hooks/useReveal";
import { useLang } from "@/context/LangContext";

export default function Path() {
  const { c, ui } = useLang();
  const [sideRef, sideVisible] = useReveal();

  return (
    <section className="path" id="path">
      <div className="wrap path__grid">
        <Reveal>
          <h2>
            {ui.pathTitle[0]}
            <br />
            {ui.pathTitle[1]}
          </h2>
          {c.JOBS.map((job) => (
            <div className="job" key={job.title}>
              <div className="job__when">{job.when}</div>
              <div>
                <h3>{job.title}</h3>
                <em>{job.company}</em>
                <p>{job.body}</p>
              </div>
            </div>
          ))}
        </Reveal>

        <aside
          ref={sideRef}
          className={`side reveal${sideVisible ? " in" : ""}`}
          style={{ "--d": "140ms" }}
        >
          <h3>{ui.education}</h3>
          <ul>
            {c.EDUCATION.map((e) => (
              <li key={e.title}>
                <b>{e.title}</b>
                <span>{e.when}</span>
              </li>
            ))}
          </ul>

          <h3>{ui.languages}</h3>
          <ul>
            {c.LANGUAGES.map((l) => (
              <li key={l.title}>
                <b>{l.title}</b>
                <span>{l.when}</span>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </section>
  );
}
