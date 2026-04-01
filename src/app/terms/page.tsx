import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "Terms of use for Ovulation Calculator.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <main style={{ maxWidth: 820, margin: "0 auto", padding: "3rem 1rem", lineHeight: 1.7 }}>
      <h1 style={{ fontSize: "2.4rem", marginBottom: "1rem" }}>Terms of Use</h1>
      <p>
        Ovulation Calculator is provided for general informational and educational purposes only. It
        does not provide medical advice, diagnosis, or treatment.
      </p>
      <p style={{ marginTop: "1rem" }}>
        By using this site, you agree that you are responsible for how you interpret and use the
        estimates shown. The site owner is not liable for decisions made based on calculator output.
      </p>
      <p style={{ marginTop: "1rem" }}>
        Content may be updated, improved, or removed at any time without notice.
      </p>
      <p style={{ marginTop: "2rem" }}>
        <Link href="/">← Back to calculator</Link>
      </p>
    </main>
  );
}
