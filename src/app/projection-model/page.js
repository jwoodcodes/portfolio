import Image from "next/image";
import styles from "@/src/styles/ebvPage.module.css";
import page from "@/src/styles/projectionPage.module.css";
import MainNav from "@/src/components/MainNav";
import Footer from "@/src/components/Footer";

export const metadata = {
  title: "Can a model beat an expert fantasy projection? | Jay Wood",
  description:
    "A weekly fantasy points model scored against a professional projection set: fixed evaluation, leakage tests, and the ideas that failed next to the one that worked.",
};

const rows = [
  ["Predict zero", "nothing", "8.00", "+86%", "7.06", "+87%", ""],
  ["Trailing 3-game average", "the player's last 3 games", "4.89", "+14%", "4.65", "+23%", ""],
  ["Gradient boosting", "lagged box-score features", "4.70", "+9%", "4.52", "+20%", ""],
  ["Expert projection", "", "4.30", "", "3.77", "", "expert"],
  ["Gradient boosting + expert", "the above, plus the projection as a feature", "4.34", "+1%", "3.89", "+3%", ""],
  ["Least-squares line per position", "the projection only", "4.18", "-2.8%", "3.72", "-1.3%", ""],
  ["Median line per position", "the projection only", "4.17", "-2.9%", "3.71", "-1.6%", "best"],
  ["Median line + betting-market team total", "the projection and one new fact", "4.17", "-2.9%", "3.71", "-1.6%", ""],
];

export default function ProjectionModel() {
  return (
    <div className={styles.wholePageWrapper}>
      <div className={styles.nameAndNav}>
        <div className={styles.navName}>Jay Wood</div>
      </div>

      <MainNav projects={"/#projects"} about={"/#about"} contact={"/#contact"} />

      <h1 className={styles.mainTitle}>Can a model beat an expert fantasy projection?</h1>

      <article className={page.article}>
        <p className={page.lede}>
          Given only what is known before kickoff, can a learned model predict a player&apos;s weekly
          fantasy points better than a professional projection? Not from scratch. But a very small
          model on top of the expert can.
        </p>

        <Image
          src="/projectionModelChart.png"
          width={1400}
          height={800}
          alt="Bar chart of average error on the held-out 2025 season: trailing average 4.65, gradient boosting 4.52, gradient boosting plus expert 3.89, expert projection 3.77, per-position correction 3.71"
          priority
          className={page.chart}
        />

        <ul>
          <li>
            Models built on past box scores lost to the expert projection by 9% to 23%.
          </li>
          <li>
            A two-number correction per position, on top of the expert projection, beat it by 2.9%
            and 1.6% on two held-out seasons.
          </li>
          <li>
            The evaluation was fixed before any model existed, and every model was scored on rows it
            had never seen.
          </li>
        </ul>

        <h2 className={page.heading}>Data and task</h2>
        <ul>
          <li>
            <strong>Rows:</strong> 16,185 player-weeks across three regular seasons (2022, 2023 and
            2025), covering QB, RB, WR, TE, K and DST.
          </li>
          <li>
            <strong>Target:</strong> the player&apos;s actual fantasy points that week.
          </li>
          <li>
            <strong>The rule that shaped everything:</strong> a prediction for week N may use only
            what was known before week N kicked off. The expert projection qualifies. That
            week&apos;s box score does not.
          </li>
        </ul>
        <p>
          The expert is a professional projection set. The data is not mine to publish, so this page
          gives the method and the results without code or data.
        </p>

        <h2 className={page.heading}>The evaluation, fixed first</h2>
        <ul>
          <li>
            <strong>Metric:</strong> mean absolute error in fantasy points. Lower is better.
          </li>
          <li>
            <strong>Splits:</strong> walk-forward by season, never random rows. Fold 1 trains on 2022
            and tests on 2023 (6,321 rows). Fold 2 trains on 2022 and 2023 and tests on 2025 (3,590
            rows).
          </li>
          <li>
            <strong>Two reference points:</strong> predicting zero for everyone is the floor, and the
            expert projection is the bar. A first model that lands outside that band points to a bug
            in the test setup, not a discovery.
          </li>
          <li>
            <strong>Leakage checks:</strong> a poison test (change one week&apos;s result and confirm
            that week&apos;s features do not move while later weeks&apos; do), a shuffle test (shuffle
            the rows and confirm the lagged features come out identical), and row-count and
            unmatched-key checks on every table join.
          </li>
        </ul>

        <h2 className={page.heading}>Results</h2>
        <p>
          Average error on the held-out season. &quot;vs expert&quot; is the change relative to the
          expert projection.
        </p>
        <div className={page.tableWrap}>
          <table className={page.table}>
            <thead>
              <tr>
                <th>Model</th>
                <th>What it uses</th>
                <th className={page.num}>2023</th>
                <th className={page.num}>vs expert</th>
                <th className={page.num}>2025</th>
                <th className={page.num}>vs expert</th>
              </tr>
            </thead>
            <tbody>
              {rows.map(([model, uses, a, av, b, bv, kind]) => (
                <tr
                  key={model}
                  className={kind === "best" ? page.rowBest : kind === "expert" ? page.rowExpert : undefined}
                >
                  <td>{model}</td>
                  <td>{uses}</td>
                  <td className={page.num}>{a}</td>
                  <td className={page.num}>{av}</td>
                  <td className={page.num}>{b}</td>
                  <td className={page.num}>{bv}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h2 className={page.heading}>What I learned</h2>
        <ol>
          <li>
            <strong>The expert projection is a strong baseline.</strong> A model with only past box
            scores cannot see injuries, depth-chart changes or matchups. The projection already has
            them. More model on the same inputs did not close the gap.
          </li>
          <li>
            <strong>Use the strong baseline as an input.</strong> Predicting the projection&apos;s
            remaining error, per position, was the only approach that beat it. The winning model has
            two numbers per position: an intercept and a slope.
          </li>
          <li>
            <strong>The loss decides which statistic you predict.</strong> Fantasy points are skewed:
            most weeks are modest and a few are huge. Squared error aims at the mean and absolute
            error aims at the median. Because the metric was absolute error, the median version of
            every model beat its mean version.
          </li>
          <li>
            <strong>A more flexible model did worse.</strong> Gradient boosting with the projection as
            a feature lost to a two-number line. Trees approximate a smooth correction in steps, and
            the extra features added noise.
          </li>
          <li>
            <strong>Check whether a new feature explains the errors before fitting it.</strong> I
            added the betting market&apos;s implied team total. The projection&apos;s errors were flat
            against it for RB, WR and TE: the projection already contains that information.
            Quarterbacks showed a real pattern, which lowered QB error slightly (5.80 to 5.76), but
            quarterbacks are under 10% of the rows, so the overall score did not move.
          </li>
          <li>
            <strong>A pattern on the training rows is a hint, not a result.</strong> The kicker model
            also found a slope on the training rows. On the held-out season it made kicker error worse
            (2.93 to 2.96). Only the held-out comparison decides whether a feature stays.
          </li>
        </ol>

        <h2 className={page.heading}>Limits</h2>
        <ul>
          <li>
            <strong>Small gains.</strong> 1.6% to 2.9% is consistent across two folds, but I have not
            put confidence intervals on it yet.
          </li>
          <li>
            <strong>Two folds.</strong> The 2025 fold covers only the weeks with recorded results and
            has no DST rows.
          </li>
          <li>
            <strong>One number per player.</strong> The model predicts a point estimate. It says
            nothing about a player&apos;s range of outcomes.
          </li>
        </ul>

        <h2 className={page.heading}>What I would do next</h2>
        <ul>
          <li>Bootstrap the held-out rows to put an interval on each comparison.</li>
          <li>
            Add facts the projection may under-weight, tested the same way: by whether its errors
            vary with them.
          </li>
          <li>Predict a floor and a ceiling, not just the median.</li>
        </ul>

        <p>Built in Python with pandas and scikit-learn, in one notebook that runs top to bottom.</p>
      </article>

      <Footer />
    </div>
  );
}
