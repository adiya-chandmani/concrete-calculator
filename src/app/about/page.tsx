import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn what the Concrete Calculator does, who it helps, and how it estimates slab, footing, column, and stair pours.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <div className="page-wrap">
      <div className="container">
        <header className="page-header">
          <span className="eyebrow">About this tool</span>
          <h1>Built to make concrete estimates simple.</h1>
          <p>
            Concrete Calculator is a focused microtool for homeowners, contractors, and DIY builders
            who need a fast estimate before ordering concrete or buying bagged mix.
          </p>
        </header>
        <article className="card content-card">
          <h2>What the calculator covers</h2>
          <p>
            The calculator supports common pour shapes: slabs, footings, columns, and stairs. It
            returns cubic yards, cubic meters, and approximate 60 lb and 80 lb bag counts.
          </p>
          <h2>Who it is for</h2>
          <p>
            If you are planning a patio slab, fence post footing, column form, or small staircase,
            this tool helps you estimate material quantities faster and with fewer mistakes.
          </p>
          <h2>Important note</h2>
          <p>
            This site is for planning purposes only. Real-world pours can vary based on subgrade
            conditions, forms, compaction, and local engineering requirements.
          </p>
        </article>
      </div>
    </div>
  );
}
