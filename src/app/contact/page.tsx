import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact the Concrete Calculator website.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <div className="page-wrap">
      <div className="container">
        <header className="page-header">
          <span className="eyebrow">Contact</span>
          <h1>Get in touch</h1>
          <p>
            Questions, fixes, or partnership ideas? Send a short note and include the page or
            feature you are referring to.
          </p>
        </header>
        <article className="card content-card">
          <p>Email: <a href="mailto:hello@example.com">hello@example.com</a></p>
          <p>
            This site currently uses a simple email contact path instead of a stored contact form,
            which keeps the experience lightweight and privacy-friendly.
          </p>
        </article>
      </div>
    </div>
  );
}
