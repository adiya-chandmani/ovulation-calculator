"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import styles from "./page.module.css";

type Result = {
  ovulationDate: string;
  fertileWindow: string;
  nextPeriodDate: string;
  cycleDay: string;
};

const formatter = new Intl.DateTimeFormat("en-US", {
  month: "long",
  day: "numeric",
  year: "numeric",
});

function addDays(date: Date, days: number) {
  const value = new Date(date);
  value.setDate(value.getDate() + days);
  return value;
}

function diffDays(start: Date, end: Date) {
  return Math.round((end.getTime() - start.getTime()) / 86400000);
}

function calculateResult(lastPeriod: string, cycleLength: number, periodLength: number): Result | null {
  if (!lastPeriod || Number.isNaN(cycleLength) || Number.isNaN(periodLength)) {
    return null;
  }

  const start = new Date(`${lastPeriod}T00:00:00`);
  if (Number.isNaN(start.getTime())) {
    return null;
  }

  const ovulation = addDays(start, cycleLength - 14);
  const fertileStart = addDays(ovulation, -5);
  const fertileEnd = addDays(ovulation, 1);
  const nextPeriod = addDays(start, cycleLength);
  const today = new Date();
  const cycleDay = diffDays(start, today) + 1;
  const periodEnd = addDays(start, Math.max(periodLength - 1, 0));

  return {
    ovulationDate: formatter.format(ovulation),
    fertileWindow: `${formatter.format(fertileStart)} – ${formatter.format(fertileEnd)}`,
    nextPeriodDate: formatter.format(nextPeriod),
    cycleDay:
      cycleDay > 0
        ? `Day ${cycleDay}${today <= periodEnd ? " (likely still during period)" : ""}`
        : "Your selected date is in the future.",
  };
}

export default function Home() {
  const [lastPeriod, setLastPeriod] = useState("");
  const [cycleLength, setCycleLength] = useState(28);
  const [periodLength, setPeriodLength] = useState(5);

  const result = useMemo(
    () => calculateResult(lastPeriod, cycleLength, periodLength),
    [lastPeriod, cycleLength, periodLength],
  );

  return (
    <div className={styles.page}>
      <header className={styles.nav}>
        <Link href="/" className={styles.brand}>
          Ovulation Calculator
        </Link>
        <nav className={styles.navLinks} aria-label="Primary">
          <Link href="/#calculator">Calculator</Link>
          <Link href="/#how-it-works">How it works</Link>
          <Link href="/about">About</Link>
          <Link href="/contact">Contact</Link>
        </nav>
      </header>

      <main>
        <section className={styles.hero}>
          <div className={styles.heroCard}>
            <p className={styles.eyebrow}>Free fertility planning tool</p>
            <h1>Estimate your ovulation and fertile window in seconds.</h1>
            <p className={styles.lead}>
              Use this free ovulation calculator to estimate your likely ovulation day, fertile
              window, and next period date using your last period start date and average cycle
              length. It is fast, private, and built for mobile.
            </p>
            <ul className={styles.bullets}>
              <li>No signup, no data storage, no clutter.</li>
              <li>Helpful for TTC planning and cycle awareness.</li>
              <li>Designed for quick answers and accessible reading.</li>
            </ul>
          </div>

          <section className={styles.calcCard} id="calculator" aria-labelledby="calculator-title">
            <h2 id="calculator-title">Ovulation calculator</h2>
            <p className={styles.subtle}>
              Enter your latest cycle details to estimate when you may ovulate.
            </p>

            <form className={styles.form}>
              <div className={styles.field}>
                <label htmlFor="lastPeriod">First day of your last period</label>
                <input
                  id="lastPeriod"
                  type="date"
                  value={lastPeriod}
                  onChange={(event) => setLastPeriod(event.target.value)}
                />
              </div>

              <div className={styles.field}>
                <label htmlFor="cycleLength">Average cycle length</label>
                <select
                  id="cycleLength"
                  value={cycleLength}
                  onChange={(event) => setCycleLength(Number(event.target.value))}
                >
                  {Array.from({ length: 16 }, (_, index) => index + 21).map((days) => (
                    <option key={days} value={days}>
                      {days} days
                    </option>
                  ))}
                </select>
              </div>

              <div className={styles.field}>
                <label htmlFor="periodLength">Average period length</label>
                <select
                  id="periodLength"
                  value={periodLength}
                  onChange={(event) => setPeriodLength(Number(event.target.value))}
                >
                  {Array.from({ length: 8 }, (_, index) => index + 3).map((days) => (
                    <option key={days} value={days}>
                      {days} days
                    </option>
                  ))}
                </select>
              </div>

              <div className={styles.actions}>
                <button className={styles.primary} type="button">
                  Results update instantly
                </button>
                <button
                  className={styles.secondary}
                  type="button"
                  onClick={() => {
                    setLastPeriod("");
                    setCycleLength(28);
                    setPeriodLength(5);
                  }}
                >
                  Reset
                </button>
              </div>
            </form>

            {result ? (
              <div className={styles.results} aria-live="polite">
                <div className={styles.resultGrid}>
                  <div className={styles.resultItem}>
                    <span>Estimated ovulation date</span>
                    <strong>{result.ovulationDate}</strong>
                  </div>
                  <div className={styles.resultItem}>
                    <span>Estimated fertile window</span>
                    <strong>{result.fertileWindow}</strong>
                  </div>
                  <div className={styles.resultItem}>
                    <span>Estimated next period</span>
                    <strong>{result.nextPeriodDate}</strong>
                  </div>
                  <div className={styles.resultItem}>
                    <span>Current cycle status</span>
                    <strong>{result.cycleDay}</strong>
                  </div>
                </div>
                <aside className={styles.note}>
                  This calculator gives an estimate based on averages. It cannot confirm ovulation or
                  diagnose fertility issues. For irregular cycles, medical advice is better than a web
                  calculator.
                </aside>
              </div>
            ) : (
              <aside className={styles.note}>
                Add your last period date to see estimated fertile days and your next period.
              </aside>
            )}
          </section>
        </section>

        <section className={styles.section} id="how-it-works">
          <h2>How this ovulation calculator works</h2>
          <p>
            A common estimate places ovulation about 14 days before your next period. This tool uses
            your cycle length to back-calculate that date, then highlights the five days before and
            the day after as your likely fertile window.
          </p>
          <div className={styles.cards}>
            <article className={styles.card}>
              <h3>1. Start date</h3>
              <p>
                The first day of your last period is used as the anchor for the current cycle.
              </p>
            </article>
            <article className={styles.card}>
              <h3>2. Cycle length</h3>
              <p>
                Your average cycle length helps estimate the next period and likely ovulation day.
              </p>
            </article>
            <article className={styles.card}>
              <h3>3. Fertile window</h3>
              <p>
                Sperm can survive for several days, so the fertile window begins before ovulation.
              </p>
            </article>
          </div>
        </section>

        <section className={styles.section}>
          <h2>When to use an ovulation calculator</h2>
          <div className={styles.grid}>
            <div className={styles.card}>
              <h3>Trying to conceive</h3>
              <p>
                Estimating fertile days can help you decide when to track symptoms more closely.
              </p>
            </div>
            <div className={styles.card}>
              <h3>Cycle awareness</h3>
              <p>
                It can be useful for understanding roughly where you are in your cycle each month.
              </p>
            </div>
            <div className={styles.card}>
              <h3>Planning questions</h3>
              <p>
                Many people search “when do I ovulate” or “when is my next period” for exactly this.
              </p>
            </div>
          </div>
        </section>

        <section className={styles.faq} aria-labelledby="faq-title">
          <h2 id="faq-title">Ovulation calculator FAQ</h2>
          <div className={styles.faqList}>
            <div>
              <h3>How accurate is an ovulation calculator?</h3>
              <p>
                It is a helpful estimate, but not a guarantee. Ovulation can shift because of stress,
                illness, travel, sleep changes, or naturally irregular cycles.
              </p>
            </div>
            <div>
              <h3>Can I use this with irregular periods?</h3>
              <p>
                You can, but results may be less reliable. If your cycle length varies often, combine
                estimates with symptom tracking or talk to a clinician.
              </p>
            </div>
            <div>
              <h3>Does this tool store my data?</h3>
              <p>
                No. The calculator runs in your browser and does not ask for an account.
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <p>© 2026 Ovulation Calculator</p>
        <div className={styles.footerLinks}>
          <Link href="/about">About</Link>
          <Link href="/privacy">Privacy</Link>
          <Link href="/terms">Terms</Link>
          <Link href="/contact">Contact</Link>
        </div>
      </footer>
    </div>
  );
}
