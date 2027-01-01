"use client";

import Reveal from "@/components/Reveal";
import { useLang } from "@/context/LangContext";

export default function Trust() {
  const { c, ui } = useLang();

  return (
    <section className="trust">
      <div className="wrap trust__grid">
        <Reveal className="circle">
          <b>100%</b>
          <span>{ui.trustCircle}</span>
        </Reveal>

        <Reveal className="trustcard" delay={120}>
          <div className="trustcard__no">#01</div>
          <div>
            <h3>{ui.trustTitle}</h3>
            <p>{ui.trustBody}</p>
          </div>
        </Reveal>
      </div>

      <div className="wrap trust__row">
        {c.FEATURES.map((f, i) => (
          <Reveal as="article" className="feature" delay={i * 110} key={f.no}>
            <div className="feature__no">{f.no}</div>
            <h3>{f.title}</h3>
            <p>{f.body}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
