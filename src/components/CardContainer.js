import styles from "@/src/styles/cardComponent.module.css";
import ProjectCard from "../components/ProjectCard";

export default function CardContainer() {
  return (
    <div className={styles.cardGridContainer}>
      <ProjectCard
        imgSrc="/OTCEngineMain.png"
        altText="LeonAI"
        title="LeonAI"
        subTitle="Plain-English questions, answered from SQL"
        siteDsc="Ask a football question and get an answer from 25 seasons of stats. A language model writes the SQL, a parser-based guard allows only safe read-only queries, and six models across three providers back each other up. Next.js, TypeScript, Postgres."
        projectPageRef="/leon-ai"
      />
      <ProjectCard
        imgSrc="/originalHome.png"
        altText="Rookie Guide"
        title="Rookie Guide"
        subTitle="Prospect data explorer (client work)"
        siteDsc="Built for FFAstronauts: filter, sort and group college prospects across 20+ categories, with player pages and comparison charts. The client reported about three times the prior year's sales. React, Next.js, AG Grid, MongoDB."
        projectPageRef="/prospectDataVisualizer"
      />
      <ProjectCard
        imgSrc="/DDDarkTradeAnalyzer.png"
        altText="Daily Dynasties"
        title="Daily Dynasties"
        subTitle="Fantasy football tools site"
        siteDsc="A tools site I built and ran for four seasons with active users: a trade analyzer connected to users' Sleeper leagues, player values and sortable data tables. React, Next.js, MongoDB."
        projectPageRef="/dailyDynasties"
      />
    </div>
  );
}
