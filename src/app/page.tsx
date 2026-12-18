import Link from "next/link";
import { ArrowUp, ArrowDown, ArrowRight, Download, Plus } from "lucide-react";
import { advisory } from "@/data/advisory";
import Header from "@/components/Header";
import Monogram from "@/components/Monogram";
import Hero from "@/components/home/Hero/Hero";
import ContactForm from "@/components/ContactForm";
import { career, cvPath, email } from "@/data/data";
import shared from "@/components/shared.module.css";
import styles from "./page.module.css";

const expertise = [
  {
    title: "Distribution & channel sales",
    description: "I’ve built five IT distribution businesses from the ground up. That work included recruiting and supporting more than 250 resellers, dealers and systems integrators across Pakistan.",
  },
  {
    title: "Vendor partnerships",
    description: "I’ve worked with technology vendors to expand product lines, agree on commercial terms and coordinate launches with distributors and local partners.",
  },
  {
    title: "Commercial planning",
    description: "I’ve led pricing, forecasting and credit decisions for nationwide sales operations. I work with sales teams to balance growth targets with margin and credit risk.",
  },
  {
    title: "Enterprise & public sector sales",
    description: "I’ve developed business with corporate and public sector customers through local partners, from identifying key accounts to negotiating commercial terms.",
  },
  {
    title: "Team leadership",
    description: "I’ve managed commercial teams of up to 15 people, bringing regional sales forecasts, partner recruitment and key account plans together in a national sales strategy.",
  },
];

function Roles({ entries }: { entries: typeof career }) {
  return (
    <ol className={styles.roles}>
      {entries.map(({ period, role, company, scope }) => (
        <li key={period}>
          <span>{period}</span>
          <h3>{role}</h3>
          <p>{company}</p>
          <span>{scope}</span>
        </li>
      ))}
    </ol>
  );
}

export default function Home() {
  return (
    <>
      <a className={styles.skip} href="#home">Skip to content</a>
      <Header />
      <main>
        <Hero />

        <section id="about" className={styles.section} aria-labelledby="about-title">
          <div className={shared.wrap}>
            <div className={styles.columns}>
              <div>
                <p className={shared.kicker}>About me</p>
                <h2 id="about-title">From Faisalabad to a <em>national network.</em></h2>
              </div>
              <div className={styles.story}>
                <p>
                  I began my career in 1990 managing a textile sales branch in
                  Faisalabad. In Sargodha, I later led market development for
                  UNICEF-funded public health projects before moving into IT
                  distribution in 2001.
                </p>
                <p>
                  Today, as Director Sales at Unique Systems, I lead nationwide
                  sales in Pakistan. My work spans the full product launch,
                  from negotiating with global technology vendors to recruiting
                  local dealers and systems integrators.
                </p>
                <p>
                  I hold an MBA in Marketing and a B.Sc. in Mathematics and
                  Physics, with additional training in channel and retail sales
                  from Intel.
                </p>
              </div>
            </div>
            <div className={styles.brands}>
              <p>Selected technology brands I’ve worked with</p>
              <ul>
                {["HP", "Dell Technologies", "Lenovo", "Intel", "Microsoft", "Kingston"].map((brand) => (
                  <li key={brand}>{brand}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section id="expertise" className={styles.section} aria-labelledby="expertise-title">
          <div className={`${shared.wrap} ${styles.columns}`}>
            <div>
              <p className={shared.kicker}>Expertise</p>
              <h2 id="expertise-title">Commercial <em>leadership.</em></h2>
              <div className={styles.result}>
                <strong>US$560,000+</strong>
                <p>Quarterly business I built from zero by developing a network of channel partners.</p>
              </div>
            </div>
            <div className={styles.skills}>
              {expertise.map(({ title, description }, index) => (
                <details key={title} open={index === 0}>
                  <summary>
                    {title}
                    <Plus size={22} strokeWidth={1.5} aria-hidden="true" />
                  </summary>
                  <p>{description}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section id="experience" className={styles.section} aria-labelledby="career-title">
          <div className={shared.wrap}>
            <div className={styles.headingRow}>
              <div>
                <p className={shared.kicker}>Experience</p>
                <h2 id="career-title">My professional <em>journey.</em></h2>
              </div>
              <a className={shared.textLink} href={cvPath} download>
                <Download size={17} aria-hidden="true" /> Download CV
              </a>
            </div>
            <Roles entries={career.slice(0, 4)} />
            <details className={styles.earlier}>
              <summary>
                <span className={styles.show}>Show</span>
                <span className={styles.hide}>Hide</span>
                {" "}earlier roles (1990–2011)
                <Plus size={19} aria-hidden="true" />
              </summary>
              <Roles entries={career.slice(4)} />
            </details>
          </div>
        </section>

        <section id="advisory" className={styles.section} aria-labelledby="advisory-title">
          <div className={shared.wrap}>
            <div className={styles.headingRow}>
              <div>
                <p className={shared.kicker}>Advisory</p>
                <h2 id="advisory-title">Growing in <em>Pakistan.</em></h2>
              </div>
              <a className={shared.textLink} href="#contact">
                Discuss a project <ArrowDown size={17} aria-hidden="true" />
              </a>
            </div>
            <div className={styles.services}>
              {advisory.map(({ Icon, title, description, link, slug }) => (
                <article key={title}>
                  <Icon size={36} strokeWidth={1.4} aria-hidden="true" />
                  <h3>{title}</h3>
                  <p>{description}</p>
                  <Link href={`/insights/${slug}`} className={shared.textLink}>
                    {link} <ArrowRight size={17} aria-hidden="true" />
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className={`${styles.section} ${styles.contact}`} aria-labelledby="contact-title">
          <div className={`${shared.wrap} ${styles.columns}`}>
            <div>
              <p className={shared.kicker}>Get in touch</p>
              <h2 id="contact-title">Let’s <em>talk.</em></h2>
              <p className={styles.invitation}>
                I welcome conversations about commercial director and country
                manager roles, advisory projects and partnerships in Pakistan’s
                technology sector.
              </p>
              <a href={`mailto:${email}`} className={shared.textLink}>{email}</a>
            </div>
            <ContactForm />
          </div>
        </section>
      </main>
      <footer className={styles.footer}>
        <div className={shared.wrap}>
          <Monogram />
          <small>© {new Date().getFullYear()} Attaat Ahmad Sherwani</small>
          <a href="#home">Back to top <ArrowUp size={16} aria-hidden="true" /></a>
        </div>
      </footer>
    </>
  );
}
