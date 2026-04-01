import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn what this ovulation calculator does, how estimates are generated, and when to seek professional medical advice.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <main style={{ maxWidth: 820, margin: "0 auto", padding: "3rem 1rem", lineHeight: 1.7 }}>
      <h1 style={{ fontSize: "2.4rem", marginBottom: "1rem" }}>About Ovulation Calculator</h1>
      <p>
        Ovulation Calculator is a lightweight educational tool built to help people estimate fertile
        days, likely ovulation, and the next expected period date using common cycle timing rules.
      </p>
      <p style={{ marginTop: "1rem" }}>
        The tool is designed to be fast, accessible, and simple to use on both desktop and mobile.
        It is not medical software and should not replace guidance from a licensed healthcare
        professional.
      </p>
      <p style={{ marginTop: "1rem" }}>
        If your cycles are irregular, you are tracking fertility for medical reasons, or you have
        concerns about reproductive health, seek clinical advice instead of relying only on a web
        estimate.
      </p>
      <p style={{ marginTop: "2rem" }}>
        <Link href="/">← Back to calculator</Link>
      </p>
    </main>
  );
}
