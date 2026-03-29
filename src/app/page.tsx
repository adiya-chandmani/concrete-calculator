"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

type Shape = "slab" | "footing" | "column" | "stairs";
type UnitSystem = "imperial" | "metric";

type Inputs = {
  length: string;
  width: string;
  thickness: string;
  depth: string;
  height: string;
  stepCount: string;
  stepRise: string;
  stepRun: string;
  waste: string;
};

const initialInputs: Inputs = {
  length: "20",
  width: "20",
  thickness: "4",
  depth: "2",
  height: "10",
  stepCount: "6",
  stepRise: "7",
  stepRun: "11",
  waste: "10",
};

function toNumber(value: string) {
  const parsed = Number(value);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : 0;
}

function formatValue(value: number, digits = 2) {
  return new Intl.NumberFormat("en-US", {
    maximumFractionDigits: digits,
    minimumFractionDigits: 0,
  }).format(value);
}

export default function Home() {
  const [shape, setShape] = useState<Shape>("slab");
  const [unitSystem, setUnitSystem] = useState<UnitSystem>("imperial");
  const [inputs, setInputs] = useState<Inputs>(initialInputs);

  const result = useMemo(() => {
    const length = toNumber(inputs.length);
    const width = toNumber(inputs.width);
    const thickness = toNumber(inputs.thickness);
    const depth = toNumber(inputs.depth);
    const height = toNumber(inputs.height);
    const stepCount = toNumber(inputs.stepCount);
    const stepRise = toNumber(inputs.stepRise);
    const stepRun = toNumber(inputs.stepRun);
    const waste = toNumber(inputs.waste) / 100;

    let cubicFeet = 0;
    let cubicMeters = 0;

    if (unitSystem === "imperial") {
      if (shape === "slab") {
        cubicFeet = length * width * (thickness / 12);
      }
      if (shape === "footing") {
        cubicFeet = length * width * depth;
      }
      if (shape === "column") {
        cubicFeet = length * width * height;
      }
      if (shape === "stairs") {
        cubicFeet = stepCount * (stepRise / 12) * (stepRun / 12) * width * 0.5;
      }
      cubicFeet *= 1 + waste;
      cubicMeters = cubicFeet * 0.0283168;
    } else {
      if (shape === "slab") {
        cubicMeters = length * width * (thickness / 100);
      }
      if (shape === "footing") {
        cubicMeters = length * width * depth;
      }
      if (shape === "column") {
        cubicMeters = length * width * height;
      }
      if (shape === "stairs") {
        cubicMeters = stepCount * (stepRise / 100) * (stepRun / 100) * width * 0.5;
      }
      cubicMeters *= 1 + waste;
      cubicFeet = cubicMeters * 35.3147;
    }

    const cubicYards = cubicFeet / 27;
    const eightyPoundBags = cubicFeet / 0.6;
    const sixtyPoundBags = cubicFeet / 0.45;

    return {
      cubicYards,
      cubicMeters,
      eightyPoundBags,
      sixtyPoundBags,
    };
  }, [inputs, shape, unitSystem]);

  const setField = (field: keyof Inputs, value: string) => {
    setInputs((current) => ({ ...current, [field]: value }));
  };

  const isImperial = unitSystem === "imperial";

  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div className="card hero-copy">
            <span className="eyebrow">Free construction microtool</span>
            <h1>Concrete calculator for slabs, footings, columns, and stairs.</h1>
            <p>
              Estimate how much concrete you need before ordering ready-mix. Switch between
              imperial and metric units, add waste, and see cubic yards, cubic meters, and bag
              counts instantly.
            </p>
            <div className="hero-actions">
              <a className="button" href="#calculator">
                Open the calculator
              </a>
              <Link className="button-secondary" href="/about">
                Learn how it works
              </Link>
            </div>
            <div className="stats" aria-label="Key benefits">
              <div className="stat">
                <strong>4 shapes</strong>
                <span>Slab, footing, column, and stairs.</span>
              </div>
              <div className="stat">
                <strong>2 systems</strong>
                <span>Use feet/inches or meters/centimeters.</span>
              </div>
              <div className="stat">
                <strong>Bag estimates</strong>
                <span>Quick planning for 60 lb and 80 lb mixes.</span>
              </div>
            </div>
          </div>

          <div className="card calculator-card" id="calculator">
            <h2>Concrete volume calculator</h2>
            <p className="helper-text">
              Pick a shape, enter your dimensions, and include a waste percentage for spills,
              over-excavation, and uneven forms.
            </p>

            <div className="segmented" role="tablist" aria-label="Select concrete shape">
              {[
                ["slab", "Slab"],
                ["footing", "Footing"],
                ["column", "Column"],
                ["stairs", "Stairs"],
              ].map(([value, label]) => (
                <button
                  key={value}
                  type="button"
                  className={shape === value ? "active" : undefined}
                  onClick={() => setShape(value as Shape)}
                  aria-pressed={shape === value}
                >
                  {label}
                </button>
              ))}
            </div>

            <div className="segmented" role="tablist" aria-label="Select unit system">
              {[
                ["imperial", "Imperial"],
                ["metric", "Metric"],
              ].map(([value, label]) => (
                <button
                  key={value}
                  type="button"
                  className={unitSystem === value ? "active" : undefined}
                  onClick={() => setUnitSystem(value as UnitSystem)}
                  aria-pressed={unitSystem === value}
                >
                  {label}
                </button>
              ))}
            </div>

            <div className="form-grid">
              <div className="field">
                <label htmlFor="length">Length ({isImperial ? "ft" : "m"})</label>
                <input id="length" inputMode="decimal" value={inputs.length} onChange={(event) => setField("length", event.target.value)} />
              </div>

              <div className="field">
                <label htmlFor="width">
                  Width {shape === "stairs" ? `(${isImperial ? "ft" : "m"})` : `(${isImperial ? "ft" : "m"})`}
                </label>
                <input id="width" inputMode="decimal" value={inputs.width} onChange={(event) => setField("width", event.target.value)} />
              </div>

              {shape === "slab" && (
                <div className="field">
                  <label htmlFor="thickness">Thickness ({isImperial ? "in" : "cm"})</label>
                  <input id="thickness" inputMode="decimal" value={inputs.thickness} onChange={(event) => setField("thickness", event.target.value)} />
                </div>
              )}

              {shape === "footing" && (
                <div className="field">
                  <label htmlFor="depth">Depth ({isImperial ? "ft" : "m"})</label>
                  <input id="depth" inputMode="decimal" value={inputs.depth} onChange={(event) => setField("depth", event.target.value)} />
                </div>
              )}

              {shape === "column" && (
                <div className="field">
                  <label htmlFor="height">Height ({isImperial ? "ft" : "m"})</label>
                  <input id="height" inputMode="decimal" value={inputs.height} onChange={(event) => setField("height", event.target.value)} />
                </div>
              )}

              {shape === "stairs" && (
                <>
                  <div className="field">
                    <label htmlFor="stepCount">Number of steps</label>
                    <input id="stepCount" inputMode="numeric" value={inputs.stepCount} onChange={(event) => setField("stepCount", event.target.value)} />
                  </div>
                  <div className="field">
                    <label htmlFor="stepRise">Step rise ({isImperial ? "in" : "cm"})</label>
                    <input id="stepRise" inputMode="decimal" value={inputs.stepRise} onChange={(event) => setField("stepRise", event.target.value)} />
                  </div>
                  <div className="field">
                    <label htmlFor="stepRun">Step run ({isImperial ? "in" : "cm"})</label>
                    <input id="stepRun" inputMode="decimal" value={inputs.stepRun} onChange={(event) => setField("stepRun", event.target.value)} />
                  </div>
                </>
              )}

              <div className="field">
                <label htmlFor="waste">Waste (%)</label>
                <input id="waste" inputMode="decimal" value={inputs.waste} onChange={(event) => setField("waste", event.target.value)} />
              </div>
            </div>

            <div className="results" aria-live="polite">
              <div className="result-box">
                <small>Cubic yards</small>
                <strong>{formatValue(result.cubicYards)}</strong>
              </div>
              <div className="result-box">
                <small>Cubic meters</small>
                <strong>{formatValue(result.cubicMeters)}</strong>
              </div>
              <div className="result-box">
                <small>80 lb bags</small>
                <strong>{formatValue(result.eightyPoundBags, 0)}</strong>
              </div>
            </div>

            <p className="note">
              For hand-mix planning, this estimate is roughly {formatValue(result.sixtyPoundBags, 0)} bags of 60 lb mix. For big pours, confirm with your contractor or ready-mix supplier.
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container section-grid">
          <article className="card section-card">
            <h2 className="section-title">How to use it</h2>
            <ul className="checklist">
              <li>Choose the structure you are pouring.</li>
              <li>Enter inside-form dimensions in the unit system you prefer.</li>
              <li>Add 5% to 10% waste for safer ordering.</li>
            </ul>
          </article>
          <article className="card section-card">
            <h2 className="section-title">What it calculates</h2>
            <p>
              The tool converts your dimensions into total concrete volume and shows both cubic
              yards and cubic meters so you can compare supplier quotes quickly.
            </p>
          </article>
          <article className="card section-card">
            <h2 className="section-title">Why this ranks</h2>
            <p>
              People search for concrete volume estimators year-round. This page targets practical
              intent with fast answers, clean structure, and supporting informational pages.
            </p>
          </article>
        </div>
      </section>
    </>
  );
}
