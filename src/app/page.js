import Image from "next/image";
import styles from "./page.module.css";
import MainNav from "../components/MainNav";
import CardContainer from "../components/CardContainer";
import Footer from "../components/Footer";
import Link from "next/link";

export default function Home() {
  return (
    <main className={styles.main}>
      <MainNav projects={"#projects"} about={"#about"} contact={"#contact"} />

      {/* Hero Section */}
      <section className={styles.heroSection}>
        <div className={styles.heroBackground}>
          <Image
            src="/nightSkyOverLake.jpg"
            alt="Night sky over lake"
            fill
            priority
            quality={90}
            className={styles.heroImage}
            sizes="100vw"
          />
          <div className={styles.heroOverlay}></div>
        </div>

        <div className={styles.heroContent}>
          <h2 className={styles.heroSubtitle}>AI Software Engineer</h2>
          <h1 className={styles.heroTitle}>Jay Wood</h1>
          <p className={styles.heroDescription}>
            I build AI products end to end, and I measure whether the AI part is right.
            Currently building subscriber tools and leading AI assistant evaluation at Fantasy Points.
          </p>
          <Link href="#projects" className={styles.heroCta}>
            View My Work
          </Link>
        </div>
      </section>

      {/* Current work */}
      <section className={styles.section} id="now">
        <h2 className={styles.sectionHeader}>What I Do Now</h2>
        <div className={styles.aboutContent}>
          <strong>Full Stack Developer at Fantasy Points</strong>, since February 2026.
          <br /><br />
          I lead evaluation of the company&apos;s AI assistant: what a good answer is, a question set
          built from real usage, a held-back set kept unseen, and a measured baseline before anything
          is changed.
          <br /><br />
          I also build the paid tools subscribers use to run their leagues: playoff and title odds,
          trade tools, live scoring, league imports from seven providers, and a daily fantasy lineup
          optimizer with a contest simulation engine. Vue, Nuxt, TypeScript, Cloudflare Workers.
        </div>
      </section>

      {/* Projects Section */}
      <section className={styles.section} id="projects">
        <h2 className={styles.sectionHeader}>Projects</h2>
        <CardContainer />
      </section>

      {/* About Section */}
      <section className={styles.section} id="about">
        <h2 className={styles.sectionHeader}>About Me</h2>
        <div className={styles.aboutContent}>
          I build the tools I wish existed.
          <br /><br />
          I started by building fantasy football tools for myself, then for paying users, then for
          clients. Along the way the work moved toward data, models and AI: prediction models scored
          on data they have not seen, a plain-English question interface over a stats database, and
          now evaluating an AI assistant used by real subscribers.
          <br /><br />
          I am most useful where a product needs both halves: someone who can ship the interface and
          the services, and who will not call the model good until there is a number that says so.
          <br /><br />
          <strong>Skills:</strong> TypeScript, JavaScript, Python, SQL. LLM applications, prompt
          engineering, structured output, tool calling, text-to-SQL, LLM evaluation, AI coding agents.
          PyTorch, scikit-learn, pandas. Vue, Nuxt, React, Next.js, Node.js. Postgres, MongoDB,
          Cloudflare Workers, Vercel, Firebase, Docker.
          <br /><br />
          <a href="/Jay-Wood-Resume.pdf" className={styles.contactEmail} style={{ fontSize: "1.25rem" }}>
            Resume (PDF)
          </a>
        </div>
      </section>

      {/* Contact Section */}
      <section className={styles.section} id="contact">
        <h2 className={styles.sectionHeader}>Contact</h2>
        <div className={styles.contactContainer}>
          <p className={styles.contactText}>I&apos;d love to hear from you. Let&apos;s build something great together.</p>
          <a href="mailto:jwoodcodes@gmail.com" className={styles.contactEmail}>
            jwoodcodes@gmail.com
          </a>
        </div>
      </section>

      <Footer />
    </main>
  );
}
