import Image from "next/image";
import styles from "@/src/styles/ebvPage.module.css";
import MainNav from "@/src/components/MainNav";
import Footer from "@/src/components/Footer";
import Link from "next/link";

export default function LeonAI() {
    return (
        <div className={styles.wholePageWrapper}>
            <div className={styles.nameAndNav}>
                <div className={styles.navName}>Jay Wood</div>
            </div>

            <MainNav
                projects={"/#projects"}
                about={"/#about"}
                contact={"/#contact"}
            />

            <h1 className={styles.mainTitle}>LeonAI</h1>

            {/* Section 1: What it is */}
            <div className={styles.sectionWrapper}>
                <Image
                    src="/OTCEngineMain.png"
                    width={1350}
                    height={750}
                    alt="LeonAI question box and answer"
                    priority
                    quality={90}
                    className={styles.siteScreenshots}
                ></Image>

                <p className={styles.infoParagraph}>
                    <span className={styles.sectionTitle}> What it is </span>
                    <br />
                    Ask a football question in plain English, such as &quot;Who had the most rushing yards in week 10?&quot;, and get an answer drawn from 25 seasons of NFL stats in a Postgres database.
                    <br /><br />
                    The path is: question, then SQL written by a language model, then a safety check, then the query, then a written answer with the rows shown as a table, a week-by-week view, a chart or a career comparison.
                    <br /><br />
                    Built with Next.js, TypeScript and Postgres. I have built it on my own since June 2025.
                    <br />
                    <Link
                        href="https://fantasy-nlp.vercel.app/leon-ai"
                        className={styles.siteLink}
                    >
                        Go to LeonAI &rarr;
                    </Link>
                </p>
            </div>

            <div className={styles.sectionDividerWrapper}>
                <div className={styles.sectionDivider}></div>
            </div>

            {/* Section 2: The SQL guard */}
            <div className={styles.sectionWrapper}>
                <Image
                    src="/OTCEngineTableView.png"
                    width={1350}
                    height={750}
                    alt="LeonAI table view of query results"
                    quality={90}
                    className={styles.siteScreenshots}
                ></Image>
                <p className={styles.infoParagraph}>
                    <span className={styles.sectionTitle}>
                        Letting a model write SQL, safely
                    </span>
                    <br />
                    A model that writes SQL can write anything, so nothing it writes is trusted. Every query is parsed with the real Postgres parser before it runs. The guard allows only the tables, functions and kinds of statement on a list, and rejects the rest.
                    <br /> <br />
                    I chose a parser over a keyword filter because a keyword filter checks what the text looks like, and a parser checks what the query will do. The query then runs in a read-only transaction with a time limit, so even a query that passes the guard cannot change data or run forever.
                </p>
            </div>

            <div className={styles.sectionDividerWrapper}>
                <div className={styles.sectionDivider}></div>
            </div>

            {/* Section 3: Models and prompt */}
            <div className={styles.sectionWrapper}>
                <Image
                    src="/OTCEngineWeeklyView.png"
                    width={1350}
                    height={750}
                    alt="LeonAI week-by-week view"
                    quality={90}
                    className={styles.siteScreenshots}
                ></Image>
                <p className={styles.infoParagraph}>
                    <span className={styles.sectionTitle}>
                        Six models, one answer
                    </span>
                    <br />
                    LeonAI runs on six models across three providers. If one is slow, rate-limited or down, the next one takes the question, and a model that just failed sits out for a while.
                    <br /> <br />
                    The system prompt that teaches the model the tables and the football is over 500 lines, and it grew by testing: run a set of questions, read the SQL that came back, find what the model got wrong, fix the prompt, run it again.
                </p>
            </div>

            <div className={styles.sectionDividerWrapper}>
                <div className={styles.sectionDivider}></div>
            </div>

            {/* Section 4: Evaluation and what is next */}
            <div className={styles.sectionWrapper}>
                <Image
                    src="/OTCEngineChartView.png"
                    width={1350}
                    height={750}
                    alt="LeonAI chart view"
                    quality={90}
                    className={styles.siteScreenshots}
                ></Image>
                <p className={styles.infoParagraph}>
                    <span className={styles.sectionTitle}>How I check it, and what I would do next</span>
                    <br />
                    There is a set of test questions with known-good SQL, and a script that compares models on whether their SQL runs, whether it returns rows, and how fast it is.
                    <br /> <br />
                    That is not yet the same as knowing the answer is right. SQL can run, return rows and still answer a different question. The next step is to grade the answers themselves: compare returned rows to known-correct rows, sort the failures by cause, and keep a held-back set of questions that no prompt change has been tuned on.
                </p>
            </div>

            <div className={styles.sectionDividerWrapper}>
                <div className={styles.sectionDivider}></div>
            </div>

            {/* Section 5: MCP server */}
            <div className={styles.sectionWrapper}>
                <p className={styles.infoParagraph}>
                    <span className={styles.sectionTitle}>A tool for AI agents (MCP server)</span>
                    <br />
                    LeonAI is also available to coding agents as an MCP server. It exposes three tools: one that answers a stats question in plain English, one that runs SQL the agent writes itself, and one that lists the tables it can read.
                    <br /> <br />
                    Because that SQL comes from an agent I do not control, every query is parsed with the real Postgres parser and refused unless it is a single SELECT over five stats tables, then run in a read-only transaction with a time limit, on a database role that can only read those five tables. Three layers, so no single one has to be perfect. Results are capped at 50 rows so a large result cannot flood the agent&apos;s context, and a refused query returns the reason so the agent can correct itself.
                    <br /> <br />
                    The server runs locally over stdio. A hosted version would need sign-in and rate limits, which I have not built.
                </p>
            </div>

            <Footer />
        </div>
    );
}
