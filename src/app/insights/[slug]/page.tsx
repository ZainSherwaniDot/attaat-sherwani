import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { advisory } from "@/data/advisory";
import Monogram from "@/components/Monogram";
import shared from "@/components/shared.module.css";
import styles from "./page.module.css";

export function generateStaticParams() {
  return advisory.map(({ slug }) => ({ slug }));
}

function findGuide(slug: string) {
  return advisory.find((item) => item.slug === slug) ?? notFound();
}

export async function generateMetadata({ params }: PageProps<"/insights/[slug]">): Promise<Metadata> {
  const guide = findGuide((await params).slug);
  const title = `${guide.headline} | Attaat Ahmad Sherwani`;
  const description = guide.introduction;
  return { title, description, openGraph: { type: "article", title, description } };
}

export default async function Insight({ params }: PageProps<"/insights/[slug]">) {
  const guide = findGuide((await params).slug);
  return (
    <>
      <header className={`${shared.wrap} ${styles.header}`}>
        <Link href="/" aria-label="Attaat Ahmad Sherwani, home"><Monogram /></Link>
        <Link href="/#advisory">
          <ArrowLeft size={17} aria-hidden="true" /> Back to advisory
        </Link>
      </header>
      <main className={styles.guide}>
        <article>
          <p className={shared.kicker}>{guide.title}</p>
          <h1>{guide.headline}</h1>
          <p className={styles.lead}>{guide.introduction}</p>
          {guide.sections.map(({ title, text }) => (
            <section key={title}>
              <h2>{title}</h2>
              <p>{text}</p>
            </section>
          ))}
        </article>
        <footer>
          <Link className={shared.button} href="/#contact">
            Talk to Attaat <ArrowUpRight size={18} aria-hidden="true" />
          </Link>
          <Link className={shared.textLink} href="/#about">About Attaat Sherwani</Link>
        </footer>
      </main>
    </>
  );
}
