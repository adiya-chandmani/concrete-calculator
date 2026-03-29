import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy policy for the Concrete Calculator website.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <div className="page-wrap">
      <div className="container">
        <header className="page-header">
          <span className="eyebrow">Privacy</span>
          <h1>Privacy policy</h1>
          <p>We keep this site intentionally simple and privacy-light.</p>
        </header>
        <article className="card content-card">
          <p>
            Concrete Calculator does not require account creation and does not store the dimensions
            you enter into the calculator.
          </p>
          <p>
            Basic analytics or hosting logs may be collected by the hosting platform to operate the
            site, monitor uptime, and understand aggregate traffic.
          </p>
          <p>
            If you contact us by email, we will use your message only to respond to your inquiry.
          </p>
          <p>
            This policy may be updated if features change, such as ads, analytics, or embedded third-
            party services.
          </p>
        </article>
      </div>
    </div>
  );
}
