import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact information for Ovulation Calculator.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <main style={{ maxWidth: 820, margin: "0 auto", padding: "3rem 1rem", lineHeight: 1.7 }}>
      <h1 style={{ fontSize: "2.4rem", marginBottom: "1rem" }}>Contact</h1>
      <p>
        For site feedback, partnership questions, or correction requests, email:
        <a href="mailto:hello@example.com" style={{ marginLeft: 6, textDecoration: "underline" }}>
          hello@example.com
        </a>
      </p>
      <p style={{ marginTop: "1rem" }}>
        This website is an informational calculator, so medical questions should be directed to a
        qualified healthcare professional rather than email support.
      </p>
      <p style={{ marginTop: "2rem" }}>
        <Link href="/">← Back to calculator</Link>
      </p>
    </main>
  );
}
