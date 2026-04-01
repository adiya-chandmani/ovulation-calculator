import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy policy for Ovulation Calculator.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <main style={{ maxWidth: 820, margin: "0 auto", padding: "3rem 1rem", lineHeight: 1.7 }}>
      <h1 style={{ fontSize: "2.4rem", marginBottom: "1rem" }}>Privacy Policy</h1>
      <p>
        Ovulation Calculator is designed to be privacy-friendly. We do not require account creation,
        and the calculator inputs are intended to stay in your browser session.
      </p>
      <p style={{ marginTop: "1rem" }}>
        Like most websites, hosting providers may collect standard technical logs such as IP address,
        browser type, approximate location, and request timestamps for security and analytics.
      </p>
      <p style={{ marginTop: "1rem" }}>
        If analytics or advertising tools are added in the future, this policy should be updated to
        reflect those services and any consent requirements.
      </p>
      <p style={{ marginTop: "2rem" }}>
        <Link href="/">← Back to calculator</Link>
      </p>
    </main>
  );
}
