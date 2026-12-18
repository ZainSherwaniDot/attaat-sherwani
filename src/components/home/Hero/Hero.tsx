import Image from "next/image";
import { ArrowDown, Award, Building2, Download, Globe2, UsersRound } from "lucide-react";
import { cvPath } from "@/data/data";
import shared from "@/components/shared.module.css";
import styles from "./Hero.module.css";

const highlights = [
  { Icon: Award, value: "37", label: "Years of Leadership" },
  { Icon: Globe2, value: "27", label: "Years in IT Distribution" },
  { Icon: Building2, value: "5", label: "Businesses Built" },
  { Icon: UsersRound, value: "250", suffix: "+", label: "Channel Partners" },
];

export default function Hero() {
  return (
    <section id="home" aria-labelledby="name">
      <div className={styles.hero}>
        <div className={`${shared.wrap} ${styles.interior}`}>
          <div className={styles.intro}>
            <p className={shared.kicker}>Commercial Leader &amp; Advisor</p>
            <h1 id="name">
              Attaat Ahmad <em>Sherwani</em>
            </h1>
            <p className={styles.summary}>
              I build IT distribution businesses, lead sales teams, and help
              global technology brands grow across Pakistan.
            </p>
            <div className={styles.actions}>
              <a className={shared.button} href="#experience">
                Explore My Journey <ArrowDown size={19} aria-hidden="true" />
              </a>
              <a className={`${shared.button} ${shared.outline}`} href={cvPath} download>
                <Download size={18} aria-hidden="true" /> Download CV
              </a>
            </div>
          </div>
          <div className={styles.portrait}>
            <div className={styles.orbit} aria-hidden="true" />
            <Image
              className={styles.photo}
              src="/Baba.jpg"
              alt="Attaat Ahmad Sherwani"
              width={6278}
              height={8370}
              sizes="(max-width: 760px) 95vw, (max-width: 1450px) 46vw, 640px"
              loading="eager"
              fetchPriority="high"
            />
          </div>
        </div>
      </div>
      <div className={styles.band}>
        <dl className={`${styles.stats} ${shared.wrap}`} aria-label="Career highlights">
          {highlights.map(({ Icon, value, suffix, label }) => (
            <div className={styles.metric} key={label}>
              <dt>
                <Icon strokeWidth={1.35} aria-hidden="true" />
                {label}
              </dt>
              <dd>{value}{suffix && <span>{suffix}</span>}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
