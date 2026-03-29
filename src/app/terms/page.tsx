import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "Terms of use for the Concrete Calculator website.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <div className="page-wrap">
      <div className="container">
        <header className="page-header">
          <span className="eyebrow">Terms</span>
          <h1>Terms of use</h1>
          <p>Use this calculator as a convenience tool, not as engineering advice.</p>
        </header>
        <article className="card content-card">
          <p>
            The information on this site is provided on an as-is basis without warranties of any
            kind. Estimates are approximate and should be verified before purchase or construction.
          </p>
          <p>
            You are responsible for checking supplier minimums, local building codes, structural
            requirements, and site conditions before relying on any result.
          </p>
          <p>
            We are not liable for project losses, delays, or material ordering decisions based on
            calculator output.
          </p>
        </article>
      </div>
    </div>
  );
}
